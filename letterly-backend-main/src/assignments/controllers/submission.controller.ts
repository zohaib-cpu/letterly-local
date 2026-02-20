import {
  BadRequestException,
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Logger,
  NotFoundException,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiParam,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CoachAndAdmins } from '../../auth/decorators/shared-user-type.decorator';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UserReq } from '../../auth/types/user-req.type';
import {
  ClassTopic,
  UseClassTopic,
} from '../../classes/decorators/class-topic.decorator';
import { Classes, UseClass } from '../../classes/decorators/classes.decorator';
import { ClassTopicDto } from '../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import { UploadAssetDocumentDto } from '../../common/dto/upload-asset-document.dto';
import { DocumentDto } from '../../documents/dto/document/document.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UseUser, User } from '../../user/decorators/user.decorator';
import { UserDto } from '../../user/dto/user.dto';
import { Assignment, UseAssignment } from '../decorators/assignment.decorator';
import { AssignmentDto } from '../dto/assignment/assignment.dto';

import { SubmissionDto } from '../dto/submission/submission.dto';
import { SubmitSubmissionDto } from '../dto/submission/submit-submission.dto';
import { UpdateSubmissionDto } from '../dto/submission/update-submission.dto';
import { SubmissionAIService } from '../services/submission/submission-ai.service';
import { SubmissionService } from '../services/submission/submission.service';
import { SubmissionVideoService } from '../services/submission-video/submission-video.service';
import { VideoValidationService } from '../services/video-validation/video-validation.service';
import { VideoCommentService } from '../services/video-comment/video-comment.service';
import { MuxService } from '../../mux/mux.service';
import { CreateSubmissionVideoDto } from '../dto/submission-video/create-submission-video.dto';
import { SubmissionVideoDto } from '../dto/submission-video/submission-video.dto';
import { UploadVideoDto } from '../dto/submission-video/upload-video.dto';
import { CreateVideoCommentDto } from '../dto/video-comment/create-video-comment.dto';
import { UpdateVideoCommentDto } from '../dto/video-comment/update-video-comment.dto';
import { VideoCommentDto } from '../dto/video-comment/video-comment.dto';
import { AssignmentService } from '../services/assignment/assignment.service';
import { UserContext } from '../../user/services/user/user-context.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Submissions')
@Controller(
  'classes/:classId/class-topics/:classTopicId/assignments/:assignmentId/submissions',
)
@UseGuards(JwtGuard)
@UseAssignment()
@UseClassTopic()
@UseClass()
@UseOrganization()
@ApiBearerAuth()
@UseUser()
export class SubmissionController {
  private readonly logger = new Logger(SubmissionController.name);

  constructor(
    private readonly submissionService: SubmissionService,
    private readonly submissionAIService: SubmissionAIService,
    private readonly submissionVideoService: SubmissionVideoService,
    private readonly videoValidationService: VideoValidationService,
    private readonly videoCommentService: VideoCommentService,
    private readonly muxService: MuxService,
    private readonly assignmentService: AssignmentService,
    private readonly userContext: UserContext,
  ) {}

  private parseSubmissionDto(
    submissionDto: UpdateSubmissionDto | SubmitSubmissionDto,
  ) {
    const propertiesToParse = [
      'autosaveContent',
      'feedbackGrades',
      'knowledgePoints',
    ];

    for (const property of propertiesToParse) {
      const value = submissionDto[property];

      if (value && typeof value === 'string') {
        try {
          submissionDto[property] = JSON.parse(value);
        } catch (e) {
          console.error(`Failed to parse ${property}:`, e);
        }
      }
    }
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a single submission' })
  @ApiResponse({
    status: 200,
    description: 'The found submission',
    type: SubmissionDto,
  })
  @ApiParam({ name: 'id', type: 'number', description: 'Submission ID' })
  async findOne(
    @Organization() organization: OrganizationDto,
    @Assignment() assignment: AssignmentDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @User() user: UserDto,
    @Param('id') id: number,
  ): Promise<SubmissionDto> {
    return this.submissionService.findOne(organization, id);
  }

  @Get()
  @CoachAndAdmins()
  @ApiOperation({ summary: 'Get all submissions for an assignment' })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: [SubmissionDto],
  })
  async findAllByAssignment(
    @Organization() organization: OrganizationDto,
    @Assignment() assignment: AssignmentDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @User() user: UserDto,
    @Query('studentId') studentId?: number,
  ): Promise<SubmissionDto[]> {
    return this.submissionService.findAllByAssignment(
      organization,
      assignment,
      studentId,
      classInstance,
      classTopic,
    );
  }

  @Get('without-feedback')
  @ApiOperation({ summary: 'Get all submissions without feedback' })
  @ApiResponse({
    status: 200,
    description: 'The found records',
    type: [SubmissionDto],
  })
  async findSubmissionsWithoutFeedback(): Promise<SubmissionDto[]> {
    return this.submissionService.findSubmissionsWithoutFeedback();
  }

  @Post('create')
  @ApiOperation({ summary: 'Create a new submission' })
  @ApiResponse({
    status: 201,
    description: 'The submission has been successfully created.',
    type: SubmissionDto,
  })
  create(
    @Organization() organization: OrganizationDto,
    @Assignment() assignment: AssignmentDto,
    @Classes() classInstance: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Query('studentId') studentId?: number,
    // @Body() createSubmissionDto: CreateSubmissionDto,
  ): Promise<SubmissionDto> {
    return this.submissionService.create(
      organization,
      assignment,
      classInstance,
      classTopic,
      studentId,
    );
  }

  @Patch('update')
  @ApiOperation({ summary: 'Update a submission' })
  @ApiResponse({
    status: 200,
    description: 'The submission has been successfully updated.',
    type: SubmissionDto,
  })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FilesInterceptor('files'))
  update(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Assignment() assignment: AssignmentDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Body() updateSubmissionDto: UpdateSubmissionDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<SubmissionDto> {
    this.parseSubmissionDto(updateSubmissionDto);

    return this.submissionService.update(
      organization,
      user,
      assignment,
      updateSubmissionDto,
      classTopic,
      files || [],
    );
  }

  @Post('submit')
  @ApiOperation({ summary: 'Submit a submission' })
  @ApiResponse({
    status: 200,
    description: 'The submission has been successfully submitted.',
    type: SubmissionDto,
  })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(FilesInterceptor('files'))
  submit(
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Assignment() assignment: AssignmentDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Body() submitSubmissionDto: SubmitSubmissionDto,
    @UploadedFiles() files?: Express.Multer.File[],
  ): Promise<SubmissionDto> {
    this.parseSubmissionDto(submitSubmissionDto);

    return this.submissionService.submit(
      organization,
      user,
      assignment,
      submitSubmissionDto,
      classTopic,
      files || [],
    );
  }

  @Post(':id/reprocess')
  @ApiOperation({ summary: 'Reprocess a submission' })
  @ApiResponse({
    status: 200,
    description: 'The submission has been successfully reprocessed.',
    type: SubmissionDto,
  })
  @ApiParam({ name: 'id', type: 'number', description: 'Submission ID' })
  async reprocess(
    @Organization() organization: OrganizationDto,
    @User() user: UserReq,
    @Assignment() assignment: AssignmentDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Param('id') id: number,
  ): Promise<any> {
    return this.submissionAIService.reprocess(
      organization,
      user,
      assignment,
      classTopic,
      id,
    );
  }

  @Post(':id/upload-file')
  @ApiOperation({ summary: 'Upload file to submission' })
  @UseInterceptors(FileInterceptor('file'))
  @ApiConsumes('multipart/form-data')
  @ApiResponse({
    status: 200,
    description: 'Upload file to assignment',
    type: DocumentDto,
  })
  @ApiBody({ type: UploadAssetDocumentDto })
  async uploadFile(
    @User() user: UserReq,
    @Organization() organization: OrganizationDto,
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadSubmissionDocumentDto: UploadAssetDocumentDto,
  ): Promise<DocumentDto> {
    const submission = await this.submissionService.findOne(organization, id);

    return await this.submissionService.uploadSubmissionDocument(
      organization,
      submission,
      file,
      uploadSubmissionDocumentDto,
    );
  }

  @Post(':id/video')
  @ApiOperation({ summary: 'Upload video for a submission' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    description: 'Video file and metadata',
    type: UploadVideoDto,
  })
  @ApiResponse({
    status: 201,
    description: 'Video uploaded successfully',
    type: SubmissionVideoDto,
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadVideo(
    @Param('id', ParseIntPipe) id: number,
    @Organization() organization: OrganizationDto,
    @Assignment() assignment: AssignmentDto,
    @UploadedFile() file: Express.Multer.File,
    @Body() uploadData: UploadVideoDto,
  ): Promise<SubmissionVideoDto> {
    const submission = await this.submissionService.findOne(organization, id);

    // Parse metadata if provided
    let videoMetadata: Record<string, any> = {};
    if (uploadData.metadata) {
      try {
        videoMetadata = JSON.parse(uploadData.metadata);
      } catch (error) {
        throw new BadRequestException('Invalid metadata format');
      }
    }

    // Validate video (using assignment DTO for basic validation)
    this.videoValidationService.validateVideoOrThrow(
      uploadData.duration || 0,
      file.size,
      videoMetadata,
      assignment as any, // Type assertion for validation
    );

    // Upload to Mux
    const muxUpload = await this.muxService.uploadAsset(
      file,
      `submission-${id}`,
    );

    // Get the asset details to get playback_id
    const muxAsset = await this.muxService.getAsset(muxUpload.asset_id);

    // Create submission video record
    const createVideoDto: CreateSubmissionVideoDto = {
      muxAssetId: muxUpload.asset_id,
      muxPlaybackId: muxAsset.playback_ids?.[0]?.id || muxUpload.asset_id,
      fileName: uploadData.fileName || file.originalname,
      fileSize: file.size,
      duration: uploadData.duration || 0,
      videoMetadata,
    };

    return await this.submissionVideoService.create(id, createVideoDto);
  }

  @Get(':id/video')
  @ApiOperation({ summary: 'Get video for a submission' })
  @ApiResponse({
    status: 200,
    description: 'Video found',
    type: SubmissionVideoDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Video not found',
  })
  async getVideo(
    @Param('id', ParseIntPipe) id: number,
    @Organization() organization: OrganizationDto,
  ): Promise<SubmissionVideoDto> {
    await this.submissionService.findOne(organization, id);
    const video = await this.submissionVideoService.findBySubmissionId(id);

    if (!video) {
      throw new NotFoundException('No video found for this submission');
    }

    return video;
  }

  @Post(':id/video/commit')
  @ApiOperation({ summary: 'Commit video submission' })
  @ApiResponse({
    status: 200,
    description: 'Video submission committed successfully',
    type: SubmissionDto,
  })
  async commitVideoSubmission(
    @Param('id', ParseIntPipe) id: number,
    @Organization() organization: OrganizationDto,
    @Assignment() assignment: AssignmentDto,
  ): Promise<SubmissionDto> {
    const submission = await this.submissionService.findOne(organization, id);
    const video = await this.submissionVideoService.findBySubmissionId(id);

    if (!video) {
      throw new BadRequestException('No video found for this submission');
    }

    // Validate video against assignment requirements
    this.videoValidationService.validateVideoOrThrow(
      video.duration || 0,
      video.fileSize || 0,
      video.videoMetadata || {},
      assignment as any, // Type assertion for validation
    );

    // Update submission status to submitted
    const user = { id: this.userContext.getID() } as UserDto;
    const updateData = { submissionAt: new Date() } as UpdateSubmissionDto;

    return await this.submissionService.update(
      organization,
      user,
      assignment,
      updateData,
    );
  }

  @Post(':id/video/delete')
  @ApiOperation({ summary: 'Delete video from submission' })
  @ApiResponse({
    status: 200,
    description: 'Video deleted successfully',
  })
  async deleteVideo(
    @Param('id', ParseIntPipe) id: number,
    @Organization() organization: OrganizationDto,
  ): Promise<{ message: string }> {
    await this.submissionService.findOne(organization, id);
    const video = await this.submissionVideoService.findBySubmissionId(id);

    if (video) {
      // Delete from Mux first
      await this.muxService.removeAsset(video.muxAssetId);
      // Then delete from database
      await this.submissionVideoService.deleteBySubmissionId(id);
    }

    return { message: 'Video deleted successfully' };
  }

  // Video Comment Endpoints
  @Get(':id/video/comments')
  @ApiOperation({ summary: 'Get all comments for a video submission' })
  @ApiResponse({
    status: 200,
    description: 'List of video comments',
    type: [VideoCommentDto],
  })
  async getVideoComments(
    @Param('id', ParseIntPipe) id: number,
    @Organization() organization: OrganizationDto,
    @Query('studentId') studentId?: number,
  ): Promise<VideoCommentDto[]> {
    try {
      await this.submissionService.findOne(organization, id);
      const video = await this.submissionVideoService.findBySubmissionId(id);

      if (!video) {
        throw new BadRequestException('No video found for this submission');
      }

      return this.videoCommentService.findBySubmissionVideoId(video.id);
    } catch (error) {
      this.logger.error(
        `Error getting video comments for submission ${id}:`,
        error.stack,
      );
      throw error;
    }
  }

  @Post(':id/video/comments')
  @CoachAndAdmins()
  @ApiOperation({ summary: 'Add a comment to a video submission' })
  @ApiResponse({
    status: 201,
    description: 'Comment added successfully',
    type: VideoCommentDto,
  })
  async addVideoComment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateVideoCommentDto,
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query('studentId') studentId?: number,
  ): Promise<VideoCommentDto> {
    await this.submissionService.findOne(organization, id);
    const video = await this.submissionVideoService.findBySubmissionId(id);

    if (!video) {
      throw new BadRequestException('No video found for this submission');
    }

    // Set the submissionVideoId from the found video
    dto.submissionVideoId = video.id;

    return this.videoCommentService.create(dto, user.id);
  }

  @Patch(':id/video/comments/:commentId')
  @CoachAndAdmins()
  @ApiOperation({ summary: 'Update a video comment' })
  @ApiResponse({
    status: 200,
    description: 'Comment updated successfully',
    type: VideoCommentDto,
  })
  async updateVideoComment(
    @Param('commentId', ParseIntPipe) commentId: number,
    @Body() dto: UpdateVideoCommentDto,
    @User() user: UserDto,
    @Query('studentId') studentId?: number,
  ): Promise<VideoCommentDto> {
    return this.videoCommentService.update(commentId, dto, user.id);
  }

  @Post(':id/video/comments/:commentId/delete')
  @CoachAndAdmins()
  @ApiOperation({ summary: 'Delete a video comment' })
  @ApiResponse({
    status: 200,
    description: 'Comment deleted successfully',
  })
  async deleteVideoComment(
    @Param('commentId', ParseIntPipe) commentId: number,
    @User() user: UserDto,
    @Query('studentId') studentId?: number,
  ): Promise<{ message: string }> {
    await this.videoCommentService.delete(commentId, user.id);
    return { message: 'Comment deleted successfully' };
  }

  // Student video comment endpoints
  @Post(':id/video/comments/student')
  @UserType([USER_TYPE.STUDENT])
  @ApiOperation({ summary: 'Add a student comment to a video submission' })
  @ApiResponse({
    status: 201,
    description: 'Student comment added successfully',
    type: VideoCommentDto,
  })
  async addStudentVideoComment(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateVideoCommentDto,
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query('studentId') _studentId?: number,
  ): Promise<VideoCommentDto> {
    await this.submissionService.findOne(organization, id);

    // If this is a reply to an existing comment, get the submissionVideoId from the parent comment
    if (dto.parentCommentId) {
      const parentComment = await this.videoCommentService.findById(
        dto.parentCommentId,
      );
      if (!parentComment) {
        throw new BadRequestException('Parent comment not found');
      }
      dto.submissionVideoId = parentComment.submissionVideoId;
    } else {
      // If this is a new top-level comment, we need to find the video for this submission
      const video = await this.submissionVideoService.findBySubmissionId(id);
      if (!video) {
        throw new BadRequestException('No video found for this submission');
      }
      dto.submissionVideoId = video.id;
    }

    // Force isStudentComment to true for student comments
    dto.isStudentComment = true;

    return this.videoCommentService.create(dto, user.id);
  }

  @Patch(':id/video/comments/:commentId/student')
  @UserType([USER_TYPE.STUDENT])
  @ApiOperation({ summary: 'Update a student comment on a video submission' })
  @ApiResponse({
    status: 200,
    description: 'Student comment updated successfully',
    type: VideoCommentDto,
  })
  async updateStudentVideoComment(
    @Param('id', ParseIntPipe) id: number,
    @Param('commentId', ParseIntPipe) commentId: number,
    @Body() dto: UpdateVideoCommentDto,
    @Organization() organization: OrganizationDto,
    @User() user: UserDto,
    @Query('studentId') studentId?: number,
  ): Promise<VideoCommentDto> {
    await this.submissionService.findOne(organization, id);

    // Ensure isStudentComment remains true for student updates
    dto.isStudentComment = true;

    return this.videoCommentService.update(commentId, dto, user.id);
  }

  @Post(':id/video/comments/:commentId/student/delete')
  @UserType([USER_TYPE.STUDENT])
  @ApiOperation({ summary: 'Delete a student comment from a video submission' })
  @ApiResponse({
    status: 201,
    description: 'Student comment deleted successfully',
  })
  async deleteStudentVideoComment(
    @Param('id', ParseIntPipe) id: number,
    @Param('commentId', ParseIntPipe) commentId: number,
    @User() user: UserDto,
    @Query('studentId') studentId?: number,
  ): Promise<{ message: string }> {
    await this.videoCommentService.delete(commentId, user.id);
    return { message: 'Student comment deleted successfully' };
  }
}
