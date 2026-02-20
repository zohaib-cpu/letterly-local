import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { InjectRepository } from '@nestjs/typeorm';
import { plainToInstance } from 'class-transformer';
import { USER_LINK_STATUS } from 'src/user/constants/user-link-status.constant';
import { USER_LINK_TYPE } from 'src/user/constants/user-link-type.constant';
import { DataSource, QueryRunner, Repository } from 'typeorm';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { AssignmentStatusService } from '../../assignments/services/assignment/assignment-status.service';
import { AssignmentService } from '../../assignments/services/assignment/assignment.service';
import { ClassTopic } from '../../classes/entities/class-topic.entity';
import { Classes } from '../../classes/entities/classes.entity';
import { ClassTopicService } from '../../classes/services/class-topic.service';
import { ClassService } from '../../classes/services/classes.service';
import { PageMetaDto } from '../../common/dto/page-meta.dto';
import { PageDto } from '../../common/dto/page.dto';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { SimpleUserDto } from '../../user/dto/simple-user.dto';
import { UserLink } from '../../user/entities/user-link.entity';
import { CoachResolverService } from '../../user/services/coach-resolver/coach-resolver.service';
import { UserService } from '../../user/services/user/user.service';
import { COURSE_CLASS_SELECTOR } from '../constants/course-class-selector.constant';
import { EnrollToAssignmentDto } from '../dto/enroll-to-assignment.dto';
import { EnrollToClassTopicDto } from '../dto/enroll-to-class-topic.dto';
import { EnrollToClassDto } from '../dto/enroll-to-class.dto';
import { EnrollToCourseDto } from '../dto/enroll-to-course.dto';
import { EnrollmentSearchDto } from '../dto/enrollment-search.dto';
import { EnrollmentDto } from '../dto/enrollment.dto';
import { CoursesService } from './courses.service';
@Injectable()
export class EnrollmentService {
  private readonly logger = new Logger(EnrollmentService.name);

  constructor(
    private readonly userService: UserService,
    private readonly courseService: CoursesService,
    private readonly classService: ClassService,
    private readonly classTopicService: ClassTopicService,
    private readonly assignmentService: AssignmentService,
    private readonly assignmentStatusService: AssignmentStatusService,
    private readonly connection: DataSource,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    @InjectRepository(UserLink)
    private readonly userLinkRepository: Repository<UserLink>,
    private readonly coachResolverService: CoachResolverService,
  ) {}

  async findAllForStudent(
    organization: OrganizationDto,
    studentId: string,
    pageOptionsDto: EnrollmentSearchDto,
  ) {
    const userClasses = await this.userLinkRepository
      .createQueryBuilder('userLink')
      .leftJoinAndSelect('userLink.userLinkStatus', 'userLinkStatus')
      .leftJoinAndSelect('class', 'class', 'class.id = userLink.toId')
      .leftJoinAndSelect(
        'class_course',
        'classCourse',
        'classCourse.classId = userLink.toId AND classCourse.organizationId = :organizationId',
        { organizationId: organization.id },
      )
      .leftJoinAndSelect('classCourse.course', 'course')
      .leftJoinAndSelect('course.program', 'program')
      .where('userLink.fromId = :studentId', { studentId })
      .andWhere('userLink.userLinkTypeId = :userLinkTypeId', {
        userLinkTypeId: USER_LINK_TYPE.STUDENT_CLASS,
      })
      .andWhere('userLink.userLinkStatusId = :userLinkStatusId', {
        userLinkStatusId: USER_LINK_STATUS.ACTIVE,
      });

    if (pageOptionsDto.search) {
      userClasses.andWhere(
        "(class.className ILIKE :search OR COALESCE(course.courseName, '') ILIKE :search OR COALESCE(program.programName, '') ILIKE :search)",
        {
          search: `%${pageOptionsDto.search}%`,
        },
      );
    }

    userClasses.skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    const itemCount = await userClasses.getCount();
    const { entities: userLinks, raw } = await userClasses.getRawAndEntities();

    // Map raw data to EnrollmentDto structure
    const enrollments = await Promise.all(
      userLinks.map(async (userLink) => {
        const rawData = raw.find((r) => r.userLink_id === userLink.id);
        const classId = rawData?.class_id;

        // Use coach resolver service to get coach information
        const coaches = await this.coachResolverService.getClassCoaches(
          organization,
          classId,
          Number(studentId),
        );

        return {
          course: {
            id: rawData?.course_id,
            courseName: rawData?.course_courseName,
            program: {
              id: rawData?.program_id,
              programName: rawData?.program_programName,
            },
          },
          class: {
            id: classId,
            className: rawData?.class_className,
            description: rawData?.class_description,
            startAt: rawData?.class_startAt,
            endAt: rawData?.class_endAt,
            active: rawData?.class_active,
          },
          coaches,
          userLinkStatus: userLink.userLinkStatus,
        };
      }),
    );

    const pageMetaDto = new PageMetaDto({
      itemCount,
      pageOptionsDto,
    });

    return new PageDto(
      EnrollmentDto,
      plainToInstance(EnrollmentDto, enrollments, {
        excludeExtraneousValues: true,
      }),
      pageMetaDto,
    );
  }

  async enrollStudentToCourse(
    enrollStudentDto: EnrollToCourseDto,
    organization: OrganizationDto,
    forceEnrollment: boolean = false,
  ) {
    // Get query runner
    const queryRunner = this.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const studentExists = await this.userService.userExists(
        enrollStudentDto.studentId,
      );
      const course = await this.courseService.findOne(
        organization,
        enrollStudentDto.courseId,
        true,
      );

      if (!studentExists) {
        throw new NotFoundException(
          `Student with ID "${enrollStudentDto.studentId}" not found`,
        );
      }

      if (!course) {
        throw new NotFoundException(
          `Course with ID "${enrollStudentDto.courseId}" not found or is not active`,
        );
      }

      for await (const classCourse of course.classCourses) {
        const shouldEnroll = this.shouldEnrollToClass(
          course.classSelector,
          classCourse?.class?.id,
          enrollStudentDto.classIds,
          forceEnrollment,
        );

        if (classCourse?.class && classCourse?.class?.id && shouldEnroll) {
          this.logger.log(
            `Enrolling student to class: ${classCourse?.class?.id || 'N/A [deleted?]'}`,
          );

          await this.enrollStudentToClass(
            [
              {
                studentId: enrollStudentDto.studentId,
                classId: classCourse.class.id,
                organizationId: organization.id,
              },
            ],
            queryRunner,
          );
        }

        if (
          shouldEnroll &&
          classCourse?.class &&
          classCourse?.class?.classTopics &&
          classCourse?.class?.classTopics?.length > 0
        ) {
          for await (const classTopic of classCourse.class.classTopics) {
            if (classTopic?.id) {
              await this.enrollStudentToClassTopic(
                [
                  {
                    studentId: enrollStudentDto.studentId,
                    classTopicId: classTopic.id,
                    organizationId: organization.id,
                  },
                ],
                queryRunner,
              );

              const assignments = await this.assignmentRepository.find({
                where: {
                  classTopic: { id: classTopic.id },
                },
              });

              if (assignments && assignments.length > 0) {
                for await (const assignment of assignments) {
                  if (assignment?.id) {
                    await this.enrollStudentToAssignment(
                      [
                        {
                          studentId: enrollStudentDto.studentId,
                          assignmentId: assignment.id,
                          organizationId: organization.id,
                        },
                      ],
                      queryRunner,
                    );
                  }
                }
              }
            }
          }
        }
      }
      await queryRunner.commitTransaction();
      return course;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async enrollStudentToSingleClass(
    enrollStudentDto: EnrollToClassDto,
    organization: OrganizationDto,
  ) {
    // Get query runner
    const queryRunner = this.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const studentExists = await this.userService.userExists(
        enrollStudentDto.studentId,
      );
      const classInstance = await this.classService.findOne(
        organization,
        enrollStudentDto.classId,
        true,
      );

      if (!studentExists) {
        throw new NotFoundException(
          `Student with ID "${enrollStudentDto.studentId}" not found`,
        );
      }

      if (!classInstance) {
        throw new NotFoundException(
          `Class with ID "${enrollStudentDto.classId}" not found`,
        );
      }

      if (classInstance.classTopics.length > 0) {
        for await (const classTopic of classInstance.classTopics) {
          await this.enrollStudentToClassTopic(
            [
              {
                studentId: enrollStudentDto.studentId,
                classTopicId: classTopic.id,
                organizationId: organization.id,
              },
            ],
            queryRunner,
          );

          const assignments = await this.assignmentRepository.find({
            where: {
              classTopic: { id: classTopic.id },
            },
          });

          if (assignments.length > 0) {
            for await (const assignment of assignments) {
              await this.enrollStudentToAssignment(
                [
                  {
                    studentId: enrollStudentDto.studentId,
                    assignmentId: assignment.id,
                    organizationId: organization.id,
                  },
                ],
                queryRunner,
              );
            }
          }
        }
      }

      await this.enrollStudentToClass(
        [
          {
            studentId: enrollStudentDto.studentId,
            classId: enrollStudentDto.classId,
            organizationId: organization.id,
          },
        ],
        queryRunner,
      );

      await queryRunner.commitTransaction();
      return true;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async enrollStudentToClass(
    enrollments: Array<{
      studentId: number;
      classId: number;
      organizationId: number;
    }>,
    queryRunner: QueryRunner,
  ) {
    const insertMap = await Promise.all(
      enrollments.map(async ({ studentId, classId, organizationId }) => {
        const studentExists = await this.userService.userExists(studentId);
        const classExists = await this.classService.classExists(classId);

        if (studentExists && classExists) {
          return {
            studentId,
            classId,
            organizationId,
          };
        }
      }),
    );

    return await this.classService.enrollUserToClass(insertMap, queryRunner);
  }

  async enrollStudentToSingleClassTopic(
    enrollStudentDto: EnrollToClassTopicDto,
    organization: OrganizationDto,
  ) {
    const queryRunner = this.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const studentExists = await this.userService.userExists(
        enrollStudentDto.studentId,
      );
      const classTopicExists = await this.classTopicService.classTopicExists(
        enrollStudentDto.classTopicId,
      );

      if (!studentExists) {
        throw new NotFoundException(
          `Student with ID "${enrollStudentDto.studentId}" not found`,
        );
      }

      if (!classTopicExists) {
        throw new NotFoundException(
          `Class topic with ID "${enrollStudentDto.classTopicId}" not found`,
        );
      }

      await this.enrollStudentToClassTopic(
        [
          {
            studentId: enrollStudentDto.studentId,
            classTopicId: enrollStudentDto.classTopicId,
            organizationId: organization.id,
          },
        ],
        queryRunner,
      );

      const assignments = await this.assignmentRepository.find({
        where: {
          classTopic: { id: enrollStudentDto.classTopicId },
        },
      });

      if (assignments.length > 0) {
        for await (const assignment of assignments) {
          await this.enrollStudentToAssignment(
            [
              {
                studentId: enrollStudentDto.studentId,
                assignmentId: assignment.id,
                organizationId: organization.id,
              },
            ],
            queryRunner,
          );
        }
      }

      await queryRunner.commitTransaction();
      return true;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async enrollStudentToClassTopic(
    enrollments: Array<{
      studentId: number;
      classTopicId: number;
      organizationId: number;
    }>,
    queryRunner?: QueryRunner,
  ) {
    const insertMap = await Promise.all(
      enrollments.map(async ({ studentId, classTopicId, organizationId }) => {
        const studentExists = await this.userService.userExists(studentId);
        const classTopicExists =
          await this.classTopicService.classTopicExists(classTopicId);

        if (studentExists && classTopicExists) {
          return {
            studentId,
            classTopicId,
            organizationId,
          };
        }
      }),
    );

    return await this.classTopicService.enrollUserToClassTopic(
      insertMap,
      queryRunner,
    );
  }

  async enrollStudentToSingleAssignment(
    enrollStudentDto: EnrollToAssignmentDto,
    organization: OrganizationDto,
  ) {
    const queryRunner = this.connection.createQueryRunner('master');
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const studentExists = await this.userService.userExists(
        enrollStudentDto.studentId,
      );
      const assignmentExists = await this.assignmentService.assignmentExists(
        enrollStudentDto.assignmentId,
      );

      if (!studentExists) {
        throw new NotFoundException(
          `Student with ID "${enrollStudentDto.studentId}" not found`,
        );
      }

      if (!assignmentExists) {
        throw new NotFoundException(
          `Assignment with ID "${enrollStudentDto.assignmentId}" not found`,
        );
      }

      await this.enrollStudentToAssignment(
        [
          {
            studentId: enrollStudentDto.studentId,
            assignmentId: enrollStudentDto.assignmentId,
            organizationId: organization.id,
          },
        ],
        queryRunner,
      );

      await queryRunner.commitTransaction();
      return true;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async enrollStudentToAssignment(
    enrollments: Array<{
      studentId: number;
      assignmentId: number;
      organizationId: number;
    }>,
    queryRunner: QueryRunner,
  ) {
    const insertMap = await Promise.all(
      enrollments.map(async ({ studentId, assignmentId, organizationId }) => {
        const studentExists = await this.userService.userExists(studentId);
        const assignmentExists =
          await this.assignmentService.assignmentExists(assignmentId);

        if (studentExists && assignmentExists) {
          return {
            studentId,
            assignmentId,
            organizationId,
          };
        }
      }),
    );

    return await this.assignmentStatusService.enrollUserToAssignment(
      insertMap,
      queryRunner,
    );
  }

  async suspendStudentFromClassTopic(
    enrollStudentDto: EnrollToClassTopicDto,
    organization: OrganizationDto,
  ) {
    return await this.classTopicService.suspendUserFromClassTopic(
      organization,
      enrollStudentDto.studentId,
      enrollStudentDto.classTopicId,
    );
  }

  async suspendStudentFromClass(
    enrollStudentDto: EnrollToClassDto,
    organization: OrganizationDto,
  ) {
    return await this.classService.suspendUserFromClass(
      organization,
      enrollStudentDto.studentId,
      enrollStudentDto.classId,
    );
  }

  async suspendStudentFromCourse(
    enrollStudentDto: EnrollToCourseDto,
    organization: OrganizationDto,
  ) {
    const course = await this.courseService.findOne(
      organization,
      enrollStudentDto.courseId,
      true,
    );

    if (!course) {
      throw new NotFoundException(
        `Course with ID "${enrollStudentDto.courseId}" not found or is not active`,
      );
    }

    return await this.userLinkRepository.manager.transaction(async () => {
      // Suspend student from all classes in the course
      for await (const classCourse of course.classCourses) {
        if (classCourse?.class && classCourse?.class?.id) {
          await this.suspendStudentFromClass(
            {
              studentId: enrollStudentDto.studentId,
              classId: classCourse.class.id,
            },
            organization,
          );
        }
      }

      return true;
    });
  }

  private shouldEnrollToClass(
    classSelector: COURSE_CLASS_SELECTOR,
    classId: number,
    expectedClasses: number[],
    forceEnrollment: boolean = false,
  ): boolean {
    if (forceEnrollment) {
      return true;
    }

    if (!classId) {
      return false;
    }

    if (
      classSelector === COURSE_CLASS_SELECTOR.SELECT_ONE ||
      classSelector === COURSE_CLASS_SELECTOR.SELECT_ONE_BY_DATE
    ) {
      return (
        expectedClasses.length === 1 &&
        Number(expectedClasses[0]) === Number(classId)
      );
    }

    if (classSelector === COURSE_CLASS_SELECTOR.SELECT_MORE_THAN_ONE) {
      return (
        expectedClasses.length >= 1 && expectedClasses.includes(Number(classId))
      );
    }

    if (classSelector === COURSE_CLASS_SELECTOR.SELECT_ALL) {
      return true;
    }

    if (classSelector === COURSE_CLASS_SELECTOR.SELECT_NONE) {
      return false;
    }

    return false;
  }

  @OnEvent('assignment.created')
  async handleAssignmentCreated(payload: {
    assignment: Assignment;
    organization: OrganizationDto;
    students: SimpleUserDto[];
  }) {
    if (payload.students && payload.students.length > 0) {
      for (const student of payload.students) {
        try {
          const status = await this.enrollStudentToSingleAssignment(
            {
              studentId: student.id,
              assignmentId: payload.assignment.id,
            },
            payload.organization,
          );

          if (!status) {
            this.logger.error(
              `Failed to enroll student to assignment ${payload.assignment.id} for student ${student.id}`,
            );
          }
        } catch (err) {
          this.logger.error(
            `Failed to enroll student to assignment ${payload.assignment.id} for student ${student.id}, error: ${err}`,
          );
        }
      }
    }

    return true;
  }

  @OnEvent('class.created')
  async handleClassCreated(payload: {
    class: Classes;
    organization: OrganizationDto;
    students: SimpleUserDto[];
  }) {
    if (payload.students && payload.students.length > 0) {
      for (const student of payload.students) {
        try {
          if (payload.class.active) {
            const status = await this.enrollStudentToSingleClass(
              {
                studentId: student.id,
                classId: payload.class.id,
              },
              payload.organization,
            );

            if (!status) {
              this.logger.error(
                `Failed to enroll student to class ${payload.class.id} for student ${student.id}`,
              );
            }
          }
        } catch (err) {
          this.logger.error(
            `Failed to enroll student to class ${payload.class.id} for student ${student.id}, error: ${err}`,
          );
        }
      }
    }

    return true;
  }

  @OnEvent('classTopic.created')
  async handleClassTopicCreated(payload: {
    classTopic: ClassTopic;
    organization: OrganizationDto;
    students: SimpleUserDto[];
  }) {
    if (payload.students && payload.students.length > 0) {
      for (const student of payload.students) {
        try {
          if (payload.classTopic.active) {
            const status = await this.enrollStudentToSingleClassTopic(
              {
                studentId: student.id,
                classTopicId: payload.classTopic.id,
              },
              payload.organization,
            );

            if (!status) {
              this.logger.error(
                `Failed to enroll student to class topic ${payload.classTopic.id} for student ${student.id}`,
              );
            }
          }
        } catch (err) {
          this.logger.error(
            `Failed to enroll student to class topic ${payload.classTopic.id} for student ${student.id}, error: ${err}`,
          );
        }
      }
    }

    return true;
  }
}
