import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VideoComment } from '../../entities/video-comment.entity';
import { CreateVideoCommentDto } from '../../dto/video-comment/create-video-comment.dto';
import { UpdateVideoCommentDto } from '../../dto/video-comment/update-video-comment.dto';
import { VideoCommentDto } from '../../dto/video-comment/video-comment.dto';

@Injectable()
export class VideoCommentService {
  private readonly logger = new Logger(VideoCommentService.name);

  constructor(
    @InjectRepository(VideoComment)
    private readonly videoCommentRepository: Repository<VideoComment>,
  ) {}

  async create(
    dto: CreateVideoCommentDto,
    authorId: number,
  ): Promise<VideoCommentDto> {
    const videoComment = this.videoCommentRepository.create({
      ...dto,
      authorId,
    });

    const savedComment = await this.videoCommentRepository.save(videoComment);
    return this.mapToDto(savedComment);
  }

  async findBySubmissionVideoId(
    submissionVideoId: number,
  ): Promise<VideoCommentDto[]> {
    try {
      const comments = await this.videoCommentRepository
        .createQueryBuilder('comment')
        .leftJoinAndSelect('comment.author', 'author')
        .leftJoinAndSelect(
          'comment.knowledgePoint',
          'knowledgePoint',
          'knowledgePoint.deletedAt IS NULL',
        )
        .where('comment.submissionVideoId = :submissionVideoId', {
          submissionVideoId,
        })
        .orderBy('comment.timestamp', 'ASC')
        .addOrderBy('comment.createdAt', 'ASC')
        .getMany();

      return comments.map((comment) => this.mapToDto(comment));
    } catch (error) {
      this.logger.error(
        `Error fetching video comments for submissionVideoId ${submissionVideoId}:`,
        error.stack,
      );
      throw error;
    }
  }

  async findById(id: number): Promise<VideoCommentDto> {
    const comment = await this.videoCommentRepository.findOne({
      where: { id },
      relations: ['author', 'knowledgePoint'],
    });

    if (!comment) {
      throw new NotFoundException(`Video comment with ID ${id} not found`);
    }

    return this.mapToDto(comment);
  }

  async update(
    id: number,
    dto: UpdateVideoCommentDto,
    userId: number,
  ): Promise<VideoCommentDto> {
    const comment = await this.videoCommentRepository.findOne({
      where: { id },
    });

    if (!comment) {
      throw new NotFoundException(`Video comment with ID ${id} not found`);
    }

    // Check if user is the author of the comment
    if (comment.authorId !== userId) {
      throw new ForbiddenException('You can only update your own comments');
    }

    // Update the comment
    Object.assign(comment, dto);
    const updatedComment = await this.videoCommentRepository.save(comment);

    // Fetch with relations for response
    const commentWithRelations = await this.videoCommentRepository.findOne({
      where: { id },
      relations: ['author', 'knowledgePoint'],
    });

    return this.mapToDto(commentWithRelations);
  }

  async delete(id: number, userId: number): Promise<void> {
    const comment = await this.videoCommentRepository.findOne({
      where: { id },
    });

    if (!comment) {
      throw new NotFoundException(`Video comment with ID ${id} not found`);
    }

    // Check if user is the author of the comment
    if (comment.authorId !== userId) {
      throw new ForbiddenException('You can only delete your own comments');
    }

    await this.videoCommentRepository.remove(comment);
  }

  async deleteBySubmissionVideoId(submissionVideoId: number): Promise<void> {
    await this.videoCommentRepository.delete({ submissionVideoId });
  }

  private mapToDto(comment: VideoComment): VideoCommentDto {
    try {
      return {
        id: comment.id,
        submissionVideoId: comment.submissionVideoId,
        authorId: comment.authorId,
        author: comment.author
          ? {
              id: comment.author.id,
              firstName: comment.author.firstName,
              lastName: comment.author.lastName,
              fullUserName: comment.author.fullUserName,
            }
          : undefined,
        knowledgePointId: comment.knowledgePointId,
        knowledgePoint: comment.knowledgePoint
          ? {
              id: comment.knowledgePoint.id,
              name: comment.knowledgePoint.knowledgePointName,
              code: comment.knowledgePoint.code,
            }
          : undefined,
        parentCommentId: comment.parentCommentId,
        isStudentComment: comment.isStudentComment,
        timestamp: comment.timestamp,
        comment: comment.comment,
        muxReplyAssetId: comment.muxReplyAssetId,
        muxReplyPlaybackId: comment.muxReplyPlaybackId,
        isAIGenerated: comment.isAIGenerated,
        createdAt: comment.createdAt,
        updatedAt: comment.updatedAt,
      };
    } catch (error) {
      this.logger.error(
        `Error mapping video comment to DTO (commentId: ${comment.id}):`,
        error.stack,
      );
      throw error;
    }
  }
}
