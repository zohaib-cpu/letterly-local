import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CoachAndAdmins } from '../../auth/decorators/shared-user-type.decorator';
import { JwtGuard } from '../../auth/guards/jwt.guard';
import {
  ClassTopic,
  UseClassTopic,
} from '../../classes/decorators/class-topic.decorator';
import { Classes, UseClass } from '../../classes/decorators/classes.decorator';
import { ClassTopicDto } from '../../classes/dto/class-topic/class-topic.dto';
import { ClassDto } from '../../classes/dto/class/classes.dto';
import {
  Organization,
  UseOrganization,
} from '../../organizations/decorators/organization.decorator';
import { OrganizationDto } from '../../organizations/dto/organization/organization.dto';
import { UseUser } from '../../user/decorators/user.decorator';
import { StudentAssignmentStatusMatrixRequestDto } from '../dto/submission/student-assignment-status-matrix-request.dto';
import { StudentAssignmentStatusMatrixResponseDto } from '../dto/submission/student-assignment-status-matrix-response.dto';
import { SubmissionService } from '../services/submission/submission.service';

@UseInterceptors(ClassSerializerInterceptor)
@ApiTags('Class Topic Submissions')
@Controller('classes/:classId/class-topics/:classTopicId/submissions')
@UseGuards(JwtGuard)
@UseClassTopic()
@UseClass()
@UseOrganization()
@ApiBearerAuth()
@UseUser()
@CoachAndAdmins()
export class ClassTopicSubmissionController {
  constructor(private readonly submissionService: SubmissionService) {}

  @Post('status-matrix')
  @ApiOperation({
    summary: 'Get assignment status matrix for multiple students',
    description:
      'Returns the current status of assignments for each specified student in a class topic',
  })
  @ApiResponse({
    status: 200,
    description: 'Student assignment status matrix retrieved successfully',
    type: StudentAssignmentStatusMatrixResponseDto,
  })
  @ApiBody({ type: StudentAssignmentStatusMatrixRequestDto })
  async getStudentAssignmentStatusMatrix(
    @Organization() organization: OrganizationDto,
    @Classes() classes: ClassDto,
    @ClassTopic() classTopic: ClassTopicDto,
    @Body() requestDto: StudentAssignmentStatusMatrixRequestDto,
  ): Promise<StudentAssignmentStatusMatrixResponseDto> {
    return await this.submissionService.getStudentAssignmentStatusMatrix(
      organization,
      classes.id,
      classTopic.id,
      requestDto,
    );
  }
}
