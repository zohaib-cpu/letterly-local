import { Injectable, Logger } from '@nestjs/common';
import { QueryRunner, Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { AssignmentOverallStatusType } from '../../entities/assignment-overall-status-type.entity';
import { LanguageContext } from '../../../languages/services/language-context.service';
import { EnumDto } from '../../../common/dto/enum.dto';
import { AssignmentDto } from '../../dto/assignment/assignment.dto';
import { UpdateAssignmentStatusDto } from '../../dto/assignment/update-assignment-status.dto';
import { AssignmentStatus } from '../../entities/assignment-status.entity';
import { Assignment } from '../../entities/assignment.entity';
import { User } from '../../../user/entities/user.entity';
import { SUBMISSION_STATUS_TYPE } from '../../constants/submission-status-type.constant';
import { SubmissionStatusType } from '../../entities/submission-status-type.entity';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../constants/assignment-overall-status-type.constant';
import { OrganizationDto } from '../../../organizations/dto/organization/organization.dto';

@Injectable()
export class AssignmentStatusService {
  private readonly logger = new Logger(AssignmentStatusService.name);

  constructor(
    private readonly languageContext: LanguageContext,
    @InjectRepository(AssignmentOverallStatusType)
    private readonly assignmentOverallStatusTypeRepository: Repository<AssignmentOverallStatusType>,
    @InjectRepository(AssignmentStatus)
    private readonly assignmentStatusRepository: Repository<AssignmentStatus>,
  ) {}

  async findAll(): Promise<EnumDto[]> {
    const data = await this.assignmentOverallStatusTypeRepository.find({
      where: { language: { id: this.languageContext.getID() } },
    });

    return data.map((item) => ({
      id: item.id,
      name: item.assignmentOverallStatus,
      display: item.displayText,
    }));
  }

  async updateStatus(
    queryRunner: QueryRunner,
    assignment: AssignmentDto,
    updateAssignmentStatusDto: UpdateAssignmentStatusDto,
  ): Promise<UpdateResult> {
    if (assignment.assignmentStatus) {
      return await queryRunner.manager.update(
        AssignmentStatus,
        assignment.assignmentStatus.id,
        {
          assignmentOverallStatusType: {
            id: updateAssignmentStatusDto.assignmentOverallStatusType,
          },
        },
      );
    }
  }

  async updateSubmissionStatus(
    queryRunner: QueryRunner,
    assignment: AssignmentDto,
    updateAssignmentStatusDto: UpdateAssignmentStatusDto,
  ): Promise<UpdateResult> {
    if (assignment.assignmentStatus) {
      return await queryRunner.manager.update(
        AssignmentStatus,
        assignment.assignmentStatus.id,
        {
          submissionStatusType: {
            id: updateAssignmentStatusDto.submissionStatusType,
          },
        },
      );
    }
  }

  async findIdsLinkedToAssignmentIds(
    assignmentIds: number[],
    studentId: number,
  ): Promise<number[]> {
    const queryBuilder = this.assignmentStatusRepository
      .createQueryBuilder('as')
      .select('as.id', 'id')
      .where('as.assignmentId IN (:...assignmentIds)', {
        assignmentIds: assignmentIds.length ? assignmentIds : [null],
      })
      .andWhere('as.userId = :studentId', { studentId });

    const assignmentStatusIds = await queryBuilder.getRawMany();

    if (assignmentStatusIds.length === 0) {
      return [];
    }

    return assignmentStatusIds.map((row) => Number(row.id));
  }

  async enrollUserToAssignment(
    enrollments: Array<{
      studentId: number;
      assignmentId: number;
      organizationId: number;
    }>,
    queryRunner: QueryRunner,
  ): Promise<boolean> {
    try {
      const assignmentStatuses = await Promise.all(
        enrollments.map(async ({ studentId, assignmentId }) => {
          if (
            !(await queryRunner.manager.exists(AssignmentStatus, {
              where: {
                assignment: { id: assignmentId },
                user: { id: studentId },
              },
            }))
          ) {
            const assignmentStatus = new AssignmentStatus();
            assignmentStatus.assignment = { id: assignmentId } as Assignment;
            assignmentStatus.user = { id: studentId } as User;
            assignmentStatus.submissionStatusType = {
              id: SUBMISSION_STATUS_TYPE.NOT_STARTED,
            } as SubmissionStatusType;
            assignmentStatus.assignmentOverallStatusType = {
              id: ASSIGNMENT_OVERALL_STATUS_TYPE.NOT_STARTED,
            } as AssignmentOverallStatusType;

            return assignmentStatus;
          } else {
            this.logger.log(
              `Assignment status already exists for student ${studentId} and assignment ${assignmentId}`,
            );
          }
        }),
      );

      if (
        assignmentStatuses.length > 0 &&
        assignmentStatuses[0] !== undefined
      ) {
        await queryRunner.manager.save(AssignmentStatus, assignmentStatuses);
      }

      return true;
    } catch (error) {
      throw error;
    }
  }

  async suspendUserFromAssignment(
    organization: OrganizationDto,
    studentId: number,
    assignmentId: number,
  ): Promise<boolean> {
    // remove not change status
    if (
      !(await this.assignmentStatusRepository.exists({
        where: {
          assignment: { id: assignmentId },
          user: { id: studentId },
        },
      }))
    ) {
      return true;
    }

    await this.assignmentStatusRepository.delete({
      assignment: { id: assignmentId },
      user: { id: studentId },
    });

    return true;
  }
}
