import {
  Injectable,
  Logger,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SubmissionVideo } from '../../entities/submission-video.entity';
import { Submission } from '../../entities/submission.entity';
import { CreateSubmissionVideoDto } from '../../dto/submission-video/create-submission-video.dto';
import { SubmissionVideoDto } from '../../dto/submission-video/submission-video.dto';
import { plainToClass } from 'class-transformer';

@Injectable()
export class SubmissionVideoService {
  private readonly logger = new Logger(SubmissionVideoService.name);

  constructor(
    @InjectRepository(SubmissionVideo)
    private readonly submissionVideoRepository: Repository<SubmissionVideo>,
    @InjectRepository(Submission)
    private readonly submissionRepository: Repository<Submission>,
  ) {}

  async create(
    submissionId: number,
    createSubmissionVideoDto: CreateSubmissionVideoDto,
  ): Promise<SubmissionVideoDto> {
    // Verify submission exists
    const submission = await this.submissionRepository.findOne({
      where: { id: submissionId },
    });

    if (!submission) {
      throw new NotFoundException(
        `Submission with ID ${submissionId} not found`,
      );
    }

    // Check if video already exists for this submission
    const existingVideo = await this.submissionVideoRepository.findOne({
      where: { submissionId },
    });

    if (existingVideo) {
      throw new BadRequestException('Video already exists for this submission');
    }

    // Create new submission video
    const submissionVideo = this.submissionVideoRepository.create({
      submissionId,
      ...createSubmissionVideoDto,
    });

    const savedVideo =
      await this.submissionVideoRepository.save(submissionVideo);

    this.logger.log(`Created submission video for submission ${submissionId}`);

    return plainToClass(SubmissionVideoDto, savedVideo, {
      excludeExtraneousValues: true,
    });
  }

  async findBySubmissionId(
    submissionId: number,
  ): Promise<SubmissionVideoDto | null> {
    const submissionVideo = await this.submissionVideoRepository.findOne({
      where: { submissionId },
    });

    if (!submissionVideo) {
      return null;
    }

    return plainToClass(SubmissionVideoDto, submissionVideo, {
      excludeExtraneousValues: true,
    });
  }

  async deleteBySubmissionId(submissionId: number): Promise<void> {
    const result = await this.submissionVideoRepository.delete({
      submissionId,
    });

    if (result.affected === 0) {
      throw new NotFoundException(
        `No video found for submission ${submissionId}`,
      );
    }

    this.logger.log(`Deleted video for submission ${submissionId}`);
  }

  async update(
    submissionId: number,
    updateData: Partial<CreateSubmissionVideoDto>,
  ): Promise<SubmissionVideoDto> {
    const submissionVideo = await this.submissionVideoRepository.findOne({
      where: { submissionId },
    });

    if (!submissionVideo) {
      throw new NotFoundException(
        `No video found for submission ${submissionId}`,
      );
    }

    Object.assign(submissionVideo, updateData);
    const updatedVideo =
      await this.submissionVideoRepository.save(submissionVideo);

    this.logger.log(`Updated video for submission ${submissionId}`);

    return plainToClass(SubmissionVideoDto, updatedVideo, {
      excludeExtraneousValues: true,
    });
  }
}
