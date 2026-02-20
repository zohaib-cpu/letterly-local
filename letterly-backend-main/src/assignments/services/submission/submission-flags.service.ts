import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Submission } from '../../entities/submission.entity';
import { StatusDto } from '../../../common/dto/status.dto';

@Injectable()
export class SubmissionFlagsService {
  constructor(
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
  ) {}

  async setPlagiarismFlag(
    submissionId: number,
    isPlagiarism: boolean,
  ): Promise<StatusDto> {
    const submission = await this.submissionRepository.findOne({
      where: { id: submissionId },
    });

    if (!submission) {
      throw new NotFoundException(
        `Submission with ID "${submissionId}" not found`,
      );
    }

    this.canUpdate(submission);

    submission.plagiarized = isPlagiarism;
    submission.plagiarizedDate = isPlagiarism ? new Date() : null;

    await this.submissionRepository.save(submission);

    return { status: true };
  }

  async setReadyToBePublishedFlag(
    submissionId: number,
    isReadyToBePublished: boolean,
  ): Promise<StatusDto> {
    const submission = await this.submissionRepository.findOne({
      where: { id: submissionId },
      relations: ['submissionType', 'submissionType.submissionTypeUsageType'],
    });

    if (!submission) {
      throw new NotFoundException(
        `Submission with ID "${submissionId}" not found`,
      );
    }

    this.canUpdate(submission, true);

    submission.readyToBePublished = isReadyToBePublished;
    submission.readyToBePublishedAt = isReadyToBePublished ? new Date() : null;

    await this.submissionRepository.save(submission);

    return { status: true };
  }

  async setPublishingDeniedFlag(
    submissionId: number,
    isPublishingDenied: boolean,
  ): Promise<StatusDto> {
    const submission = await this.submissionRepository.findOne({
      where: { id: submissionId },
      relations: ['submissionType', 'submissionType.submissionTypeUsageType'],
    });

    if (!submission) {
      throw new NotFoundException(
        `Submission with ID "${submissionId}" not found`,
      );
    }

    this.canUpdate(submission, true);

    submission.publishingDenied = isPublishingDenied;
    submission.publishingDeniedAt = new Date();

    await this.submissionRepository.save(submission);

    return { status: true };
  }

  canUpdate(submission: Submission, shouldBeClosed: boolean = false) {
    if (shouldBeClosed && !submission.closed) {
      throw new BadRequestException(
        'This operation cannot be performed as the submission is not closed.',
      );
    }

    if (!shouldBeClosed && submission.closed) {
      throw new BadRequestException(
        'This operation cannot be performed as the submission is closed.',
      );
    }

    return true;
  }
}
