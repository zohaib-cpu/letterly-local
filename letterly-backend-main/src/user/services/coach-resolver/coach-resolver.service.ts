import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserLink } from '../../../user/entities/user-link.entity';
import { Assignment } from '../../../assignments/entities/assignment.entity';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';
import { CoachesDto } from '../../../user/dto/coach/coaches.dto';
import { CoachDto } from '../../../user/dto/coach.dto';
import { USER_LINK_TYPE } from '../../../user/constants/user-link-type.constant';
import { USER_LINK_STATUS } from '../../../user/constants/user-link-status.constant';

@Injectable()
export class CoachResolverService {
  constructor(
    @InjectRepository(UserLink)
    private readonly userLinkRepository: Repository<UserLink>,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
  ) {}

  /**
   * Gets the class coaches for a student
   */
  async getClassCoaches(
    organization: OrganizationDto,
    classId: number,
    studentId: number,
  ): Promise<CoachesDto> {
    const result = await this.userLinkRepository
      .createQueryBuilder('userLink')
      .leftJoinAndSelect('class', 'class', 'class.id = :classId', { classId })
      .leftJoinAndSelect('class.coach', 'classCoach')
      .leftJoinAndSelect(
        'user_class_coach',
        'userClassCoach',
        'userClassCoach.classId = :classId AND userClassCoach.organizationId = :organizationId AND userClassCoach.userId = :studentId',
        { organizationId: organization.id, studentId, classId },
      )
      .leftJoinAndSelect('userClassCoach.coach', 'studentClassCoach')
      .leftJoinAndSelect(
        'user_link',
        'userCoachLink',
        'userCoachLink.fromId = :studentId AND userCoachLink.userLinkTypeId = :userCoachLinkType AND userCoachLink.userLinkStatusId = :userLinkStatusId',
        {
          studentId,
          userCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          userLinkStatusId: USER_LINK_STATUS.ACTIVE,
        },
      )
      .leftJoinAndSelect(
        'user',
        'userCoach',
        'userCoach.id = userCoachLink.toId',
      )
      .where('class.id = :classId', { classId })
      .getRawOne();

    return {
      studentClassCoach: this.parseCoachWithLabelFromResult(
        result,
        'studentClassCoach',
      ),
      classCoach: this.parseCoachWithLabelFromResult(result, 'classCoach'),
      userCoach: this.parseCoachWithLabelFromResult(result, 'userCoach'),
    };
  }

  /**
   * Gets all coaches for an assignment in priority order
   */
  async getAssignmentCoaches(
    organization: OrganizationDto,
    assignmentId: number,
    studentId: number,
  ): Promise<CoachesDto> {
    // Find the assignment with relations to class and classTopic
    const assignment = await this.assignmentRepository.findOne({
      where: { id: assignmentId },
      relations: ['classTopic', 'classTopic.class'],
    });

    if (!assignment) {
      return null;
    }

    const classId = assignment.classTopic?.class?.id;
    const classTopicId = assignment.classTopic?.id;

    if (!classId) {
      return null;
    }

    // Query to get all possible coaches
    const result = await this.userLinkRepository
      .createQueryBuilder('userLink')
      .leftJoinAndSelect('class', 'class', 'class.id = :classId', { classId })
      .leftJoin('class_topic', 'classTopic', 'classTopic.id = :classTopicId', {
        classTopicId,
      })
      .leftJoin('class.coach', 'classCoach')
      .addSelect([
        'classCoach.id',
        'classCoach.firstName',
        'classCoach.lastName',
        'classCoach.fullUserName',
        'classCoach.suffix',
      ])
      .leftJoin('classTopic.coach', 'lessonCoach')
      .addSelect([
        'lessonCoach.id',
        'lessonCoach.firstName',
        'lessonCoach.lastName',
        'lessonCoach.fullUserName',
        'lessonCoach.suffix',
      ])
      .leftJoin(
        'user_class_coach',
        'userClassCoach',
        'userClassCoach.classId = :classId AND userClassCoach.organizationId = :organizationId AND userClassCoach.userId = :studentId',
        { organizationId: organization.id, studentId, classId },
      )
      .leftJoin('userClassCoach.coach', 'studentClassCoach')
      .addSelect([
        'studentClassCoach.id',
        'studentClassCoach.firstName',
        'studentClassCoach.lastName',
        'studentClassCoach.fullUserName',
        'studentClassCoach.suffix',
      ])
      .leftJoin(
        'user_link',
        'userCoachLink',
        'userCoachLink.fromId = :studentId AND userCoachLink.userLinkTypeId = :userCoachLinkType AND userCoachLink.userLinkStatusId = :userLinkStatusId',
        {
          studentId,
          userCoachLinkType: USER_LINK_TYPE.STUDENT_COACH,
          userLinkStatusId: USER_LINK_STATUS.ACTIVE,
        },
      )
      .leftJoin('user', 'userCoach', 'userCoach.id = userCoachLink.toId')
      .addSelect([
        'userCoach.id',
        'userCoach.firstName',
        'userCoach.lastName',
        'userCoach.fullUserName',
        'userCoach.suffix',
      ])
      .where('class.id = :classId', { classId })
      .getRawOne();

    const coaches = {
      studentClassCoach: this.parseCoachWithLabelFromResult(
        result,
        'studentClassCoach',
      ),
      lessonCoach: this.parseCoachWithLabelFromResult(result, 'lessonCoach'),
      classCoach: this.parseCoachWithLabelFromResult(result, 'classCoach'),
      userCoach: this.parseCoachWithLabelFromResult(result, 'userCoach'),
    };

    // Mark the effective coach based on priority order
    if (coaches.studentClassCoach?.value) {
      coaches.studentClassCoach.isEffective = true;
    } else if (coaches.classCoach?.value) {
      coaches.classCoach.isEffective = true;
    } else if (coaches.lessonCoach?.value) {
      coaches.lessonCoach.isEffective = true;
    } else if (coaches.userCoach?.value) {
      coaches.userCoach.isEffective = true;
    }

    return coaches;
  }

  /**
   * Gets the effective coach for an assignment (highest priority available coach)
   */
  async getEffectiveCoach(
    organization: OrganizationDto,
    assignmentId: number,
    studentId: number,
  ): Promise<CoachDto> {
    const coaches = await this.getAssignmentCoaches(
      organization,
      assignmentId,
      studentId,
    );

    // Priority order: studentClassCoach > lessonCoach > classCoach > userCoach
    if (coaches.studentClassCoach?.value) {
      return coaches.studentClassCoach.value;
    }

    if (coaches.classCoach?.value) {
      return coaches.classCoach.value;
    }

    if (coaches.lessonCoach?.value) {
      return coaches.lessonCoach.value;
    }

    if (coaches.userCoach?.value) {
      return coaches.userCoach.value;
    }

    return null;
  }

  /**
   * Get label for a coach type
   */
  private getCoachLabel(coachType: string): string {
    const labels = {
      studentClassCoach: 'Student Class Coach',
      classCoach: 'Class Coach',
      userCoach: 'Student Coach',
      lessonCoach: 'Lesson Coach',
    };

    return labels[coachType] || coachType;
  }

  /**
   * Parse coach info from result with a label
   */
  private parseCoachWithLabelFromResult(result: any, sourceKey: string): any {
    const key = sourceKey;
    const coach = this.parseCoachFromResult(result, key);

    // Always return an object with a label, even if the coach value is null
    return {
      label: this.getCoachLabel(sourceKey),
      value: coach,
    };
  }

  private parseCoachFromResult(result: any, key: string): CoachDto {
    return result?.[`${key}_id`]
      ? {
          id: result[`${key}_id`],
          firstName: result[`${key}_firstName`],
          lastName: result[`${key}_lastName`],
          fullUserName: result[`${key}_fullUserName`],
          suffix: result[`${key}_suffix`] || '',
        }
      : null;
  }
}
