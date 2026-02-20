import { PartialType } from '@nestjs/swagger';
import { UpdateSubmissionDto } from './update-submission.dto';

export class SubmitSubmissionDto extends PartialType(UpdateSubmissionDto) {}
