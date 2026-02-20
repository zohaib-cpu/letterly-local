import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Param,
  Patch,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import { UseOrganization } from '../../organizations/decorators/organization.decorator';
import { UseClass } from '../../classes/decorators/classes.decorator';
import { UseClassTopic } from '../../classes/decorators/class-topic.decorator';
import { UseAssignment } from '../decorators/assignment.decorator';
import { UseUser } from '../../user/decorators/user.decorator';
import { SubmissionFlagsService } from '../services/submission/submission-flags.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { UserType } from '../../auth/decorators/user-type.decorator';
import { RolesGuard } from '../../auth/guards/roles.guard';
import {
  UpdateSubmissionPlagiarismDto,
  UpdateSubmissionPublishingDeniedDto,
  UpdateSubmissionToBePublishedDto,
} from '../dto/submission/submission-flag.dto';
import { StatusDto } from '../../common/dto/status.dto';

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
export class SubmissionFlagController {
  constructor(
    private readonly submissionFlagsService: SubmissionFlagsService,
  ) {}

  @Patch(':id/ready-to-be-published')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({
    summary: 'Set the ready to be published flag for a submission',
  })
  @ApiResponse({
    status: 200,
    description: 'The ready to be published flag for the submission',
    type: StatusDto,
  })
  async setReadyToBePublishedFlag(
    @Param('id') id: number,
    @Body() body: UpdateSubmissionToBePublishedDto,
  ) {
    return await this.submissionFlagsService.setReadyToBePublishedFlag(
      id,
      body.isReadyToBePublished,
    );
  }

  @Patch(':id/plagiarism')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.COACH])
  @ApiOperation({ summary: 'Set the plagiarism flag for a submission' })
  @ApiResponse({
    status: 200,
    description: 'The plagiarism flag for the submission',
    type: StatusDto,
  })
  async setPlagiarismFlag(
    @Param('id') id: number,
    @Body() body: UpdateSubmissionPlagiarismDto,
  ) {
    return await this.submissionFlagsService.setPlagiarismFlag(
      id,
      body.isPlagiarism,
    );
  }

  @Patch(':id/publishing-denied')
  @UseGuards(RolesGuard)
  @UserType([USER_TYPE.STUDENT])
  @ApiOperation({ summary: 'Set the publishing denied flag for a submission' })
  @ApiResponse({
    status: 200,
    description: 'The publishing denied flag for the submission',
    type: StatusDto,
  })
  async setPublishingDeniedFlag(
    @Param('id') id: number,
    @Body() body: UpdateSubmissionPublishingDeniedDto,
  ) {
    return await this.submissionFlagsService.setPublishingDeniedFlag(
      id,
      body.isPublishingDenied,
    );
  }
}
