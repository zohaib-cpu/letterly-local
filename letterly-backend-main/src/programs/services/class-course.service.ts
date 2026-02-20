import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { QueryRunner, Repository } from 'typeorm';
import { ClassCourse } from '../entities/class-course.entity';
import { Course } from '../entities/course.entity';
import { Classes } from '../../classes/entities/classes.entity';
import { Organization } from '../../organizations/entities/organization.entity';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { plainToInstance } from 'class-transformer';
import { SimpleClassCourseDto } from '../dto/simple-class-course.dto';

@Injectable()
export class ClassCourseService {
  private readonly logger = new Logger(ClassCourseService.name);

  constructor(
    @InjectRepository(ClassCourse)
    private readonly classCourseRepository: Repository<ClassCourse>,
    @InjectRepository(Course)
    private readonly coursesRepository: Repository<Course>,
  ) {}

  async findOneByClassId(classId: number): Promise<ClassCourse> {
    return await this.classCourseRepository.findOne({
      where: {
        class: { id: classId },
      },
      relations: ['class', 'course'],
    });
  }

  async findAllByCourseId(courseId: number): Promise<ClassCourse[]> {
    return await this.classCourseRepository.find({
      where: {
        course: { id: courseId },
      },
      relations: ['class', 'course'],
    });
  }

  async existsByClassIdAndCourseId(
    classId: number,
    courseId: number,
  ): Promise<boolean> {
    return await this.classCourseRepository.exists({
      where: {
        class: { id: classId },
        course: { id: courseId },
      },
    });
  }

  async assignCoursesToClass(
    organizationId: number,
    classId: number,
    courseIds: number[],
  ): Promise<ClassCourse[]> {
    if (courseIds !== undefined) {
      await this.classCourseRepository.delete({
        class: { id: classId },
        organization: { id: organizationId },
      });

      if (courseIds !== null) {
        const classCourses = await Promise.all(
          courseIds.map(async (courseId) => {
            if (
              !(await this.coursesRepository.exists({
                where: { id: courseId, organization: { id: organizationId } },
              }))
            ) {
              return;
            }

            const classCourse = new ClassCourse();

            classCourse.class = { id: classId } as Classes;
            classCourse.organization = { id: organizationId } as Organization;
            classCourse.course = { id: courseId } as Course;

            return classCourse;
          }),
        );

        return await this.classCourseRepository.save(classCourses);
      } else {
        return [];
      }
    } else {
      return [];
    }
  }

  async assignClassesToCourse(
    organizationId: number,
    courseId: number,
    classIds: number[],
    queryRunner?: QueryRunner,
  ): Promise<ClassCourse[]> {
    const shouldManageTransaction = !queryRunner;

    if (shouldManageTransaction) {
      queryRunner =
        this.classCourseRepository.manager.connection.createQueryRunner(
          'master',
        );
      await queryRunner.connect();
      await queryRunner.startTransaction();
    }

    try {
      if (classIds !== undefined) {
        await queryRunner.manager.getRepository(ClassCourse).delete({
          course: { id: courseId },
          organization: { id: organizationId },
        });

        if (classIds !== null) {
          const classCourses = await Promise.all(
            classIds.map(async (classId) => {
              const classCourse = new ClassCourse();

              classCourse.class = { id: classId } as Classes;
              classCourse.organization = { id: organizationId } as Organization;
              classCourse.course = { id: courseId } as Course;

              return classCourse;
            }),
          );

          const savedClassCourses = await queryRunner.manager
            .getRepository(ClassCourse)
            .save(classCourses);

          if (shouldManageTransaction) {
            await queryRunner.commitTransaction();
          }

          return savedClassCourses;
        } else {
          return [];
        }
      } else {
        return [];
      }
    } catch (err) {
      if (shouldManageTransaction) {
        await queryRunner.rollbackTransaction();
      }
      throw err;
    } finally {
      if (shouldManageTransaction) {
        await queryRunner.release();
      }
    }
  }

  async handleClassCreated(payload: {
    classId: number;
    organizationId: number;
  }) {
    const course = await this.coursesRepository.findOne({
      where: {
        active: true,
        organization: { id: payload.organizationId },
      },
    });

    if (!course) {
      this.logger.error(
        `Active course not found for organization ${payload.organizationId}`,
      );
      return;
    }

    return await this.classCourseRepository.save({
      class: { id: payload.classId },
      organization: { id: payload.organizationId },
      course: { id: course.id },
    });
  }

  async findAllForClass(
    organization: OrganizationDto,
    classId: number,
  ): Promise<SimpleClassCourseDto[]> {
    return plainToInstance(
      SimpleClassCourseDto,
      await this.classCourseRepository.find({
        where: {
          class: { id: classId },
          organization: { id: organization.id },
        },
        relations: ['course', 'course.program', 'class'],
        select: {
          course: {
            id: true,
            courseName: true,
            subscription: true,
            program: {
              id: true,
              programName: true,
              subscription: true,
            },
          },
          class: {
            id: true,
            className: true,
          },
        },
      }),
    );
  }

  async deleteAllForClass(classId: number): Promise<number> {
    const result = await this.classCourseRepository.delete({
      class: { id: classId },
    });

    return result.affected || 0;
  }
}
