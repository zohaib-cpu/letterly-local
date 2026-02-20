import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { StudentClassStatus } from '../entities/student-class-status.entity';
import { StudentLessonStatus } from '../entities/student-lesson-status.entity';
import { ClassTopic } from '../entities/class-topic.entity';
import { OnEvent } from '@nestjs/event-emitter';
import { EventLessonProgressUpdatedDto } from '../dto/student-lesson-status/event-lesson-progress-updated.dto';
import { Logger } from '@nestjs/common';
import { STUDENT_PROGRESS } from '../constants/student-progress.constant';

@Injectable()
export class StudentClassStatusService {
  private readonly logger = new Logger(StudentClassStatusService.name);

  constructor(
    @InjectRepository(StudentClassStatus)
    private readonly studentClassStatusRepository: Repository<StudentClassStatus>,
    @InjectRepository(StudentLessonStatus)
    private readonly studentLessonStatusRepository: Repository<StudentLessonStatus>,
    @InjectRepository(ClassTopic)
    private readonly classTopicRepository: Repository<ClassTopic>,
  ) {}

  @OnEvent('lesson.progress.updated')
  async handleLessonProgressUpdated(payload: EventLessonProgressUpdatedDto) {
    const { classId, studentId, organizationId } = payload;

    // Get all class topics for this class
    const lessonsIdsWithinClass = await this.classTopicRepository
      .createQueryBuilder('classTopic')
      .select(['classTopic.id'])
      .where('classTopic.organizationId = :organization', {
        organization: organizationId,
      })
      .andWhere('classTopic.classId = :classId', {
        classId: classId,
      })
      .andWhere('classTopic.active = :active', {
        active: true,
      })
      .andWhere('classTopic.closed = :closed', {
        closed: false,
      })
      .getMany()
      .then((classTopics) => classTopics.map((a) => Number(a.id)));

    if (lessonsIdsWithinClass.length === 0) {
      throw new NotFoundException(
        `No lessons found for class with ID "${classId}"`,
      );
    }

    const lessonsProgressWithinClass =
      await this.studentLessonStatusRepository.find({
        where: {
          classTopic: { id: In(lessonsIdsWithinClass) },
          user: { id: studentId },
        },
        relations: ['studentProgress'],
      });

    // Check if all lesson are completed
    const allClassTopicsCompleted = lessonsProgressWithinClass.every(
      (lessonProgress) =>
        Number(lessonProgress.studentProgress.id) ===
        STUDENT_PROGRESS.COMPLETED,
    );

    const studentProgressId = allClassTopicsCompleted
      ? STUDENT_PROGRESS.COMPLETED
      : STUDENT_PROGRESS.IN_PROGRESS;

    const studentClassStatus = await this.studentClassStatusRepository.findOne({
      where: {
        user: { id: studentId },
        class: { id: classId },
      },
    });

    if (studentClassStatus) {
      // Update existing record
      await this.studentClassStatusRepository.update(studentClassStatus.id, {
        classClosed: false,
        averageGrade: 0,
        studentProgress: { id: studentProgressId },
      });
    } else {
      // Create new record
      const studentClassStatusEntity = this.studentClassStatusRepository.create(
        {
          user: { id: studentId },
          class: { id: classId },
          organization: { id: organizationId },
          classClosed: false,
          averageGrade: 0,
          studentProgress: { id: studentProgressId },
        },
      );

      await this.studentClassStatusRepository.save(studentClassStatusEntity);
    }
  }
}
