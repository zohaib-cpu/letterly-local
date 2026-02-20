import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { StudentLessonStatus } from '../entities/student-lesson-status.entity';
import { OnEvent } from '@nestjs/event-emitter';
import { EventSubmissionSubmittedDto } from '../../events/dto/event-submission-submitted.dto';
import { Submission } from '../../assignments/entities/submission.entity';
import { Logger } from '@nestjs/common';
import { STUDENT_PROGRESS } from '../constants/student-progress.constant';
import { Assignment } from '../../assignments/entities/assignment.entity';
import { ASSIGNMENT_OVERALL_STATUS_TYPE } from '../../assignments/constants/assignment-overall-status-type.constant';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class StudentLessonStatusService {
  private readonly logger = new Logger(StudentLessonStatusService.name);

  constructor(
    @InjectRepository(StudentLessonStatus)
    private readonly studentLessonStatusRepository: Repository<StudentLessonStatus>,
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
    @InjectRepository(Assignment)
    private readonly assignmentRepository: Repository<Assignment>,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  @OnEvent('submission.submitted')
  async handleSubmissionSubmitted(payload: EventSubmissionSubmittedDto) {
    const { organizationId, submissionId } = payload;

    const submission = await this.submissionRepository.findOne({
      where: {
        id: submissionId,
        organization: { id: organizationId },
      },
      relations: [
        'assignment',
        'student',
        'assignment.assignmentStatus',
        'assignment.classTopic',
        'assignment.classTopic.class',
        'assignment.assignmentStatus.assignmentOverallStatusType',
      ],
    });

    if (!submission) {
      throw new NotFoundException(
        `Submission with ID "${submissionId}" not found`,
      );
    }

    // Get all assignments for this class topic
    const assignmentsQueryBuilder =
      this.assignmentRepository.createQueryBuilder('assignment');

    // Add class and classTopic to the query
    assignmentsQueryBuilder
      .innerJoinAndSelect('assignment.classTopic', 'classTopic')
      .innerJoin('classTopic.class', 'class', 'class.id = classTopic.classId')
      .innerJoin('classTopic.topic', 'topic', 'topic.id = classTopic.topicId');

    assignmentsQueryBuilder.innerJoinAndSelect(
      'assignment.assignmentStatus',
      'assignmentStatus',
      'assignmentStatus.assignmentId = assignment.id AND assignmentStatus.userId = :userId',
      { userId: submission.student.id },
    );

    // Add assignmentOverallStatusType
    assignmentsQueryBuilder.innerJoinAndSelect(
      'assignmentStatus.assignmentOverallStatusType',
      'assignmentOverallStatusType',
    );

    assignmentsQueryBuilder.andWhere('classTopic.id = :classTopicId', {
      classTopicId: submission.assignment.classTopic.id,
    });

    const assignmentsWithinClassTopic = await assignmentsQueryBuilder.getMany();

    // Check if all assignments are completed
    const allAssignmentsCompleted = assignmentsWithinClassTopic.every(
      (assignment) => {
        // Check if assignmentStatus and assignmentOverallStatusType exist
        if (
          !assignment.assignmentStatus ||
          !assignment.assignmentStatus.assignmentOverallStatusType
        ) {
          return false; // If either is missing, consider assignment not completed
        }

        return [
          ASSIGNMENT_OVERALL_STATUS_TYPE.PUBLISHED,
          ASSIGNMENT_OVERALL_STATUS_TYPE.TO_BE_PUBLISHED,
          ASSIGNMENT_OVERALL_STATUS_TYPE.COMPLETED,
          ASSIGNMENT_OVERALL_STATUS_TYPE.PLAGIARIZED,
        ].includes(
          Number(assignment.assignmentStatus.assignmentOverallStatusType.id),
        );
      },
    );

    const studentProgressId = allAssignmentsCompleted
      ? STUDENT_PROGRESS.COMPLETED
      : STUDENT_PROGRESS.IN_PROGRESS;

    const studentLessonStatus =
      await this.studentLessonStatusRepository.findOne({
        where: {
          user: { id: submission.student.id },
          classTopic: { id: submission.assignment.classTopic.id },
        },
      });

    if (studentLessonStatus) {
      // Update existing record
      await this.studentLessonStatusRepository.update(studentLessonStatus.id, {
        lessonClosed: false,
        averageGrade: 0,
        studentProgress: { id: studentProgressId },
      });
    } else {
      // Create new record
      const studentLessonStatusEntity =
        this.studentLessonStatusRepository.create({
          user: { id: submission.student.id },
          classTopic: { id: submission.assignment.classTopic.id },
          organization: { id: organizationId },
          lessonClosed: false,
          averageGrade: 0,
          studentProgress: { id: studentProgressId },
        });

      await this.studentLessonStatusRepository.save(studentLessonStatusEntity);
    }

    // Send event to update class progress
    this.eventEmitter.emit('lesson.progress.updated', {
      classId: submission.assignment.classTopic.class.id,
      studentId: submission.student.id,
      organizationId: organizationId,
    });
  }
}
