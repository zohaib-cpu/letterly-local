import { PartialType } from '@nestjs/swagger';
import { CreateKnowledgePointOwnerDto } from './create-knowledge-point-owner.dto';

export class UpdateKnowledgePointOwnerDto extends PartialType(
  CreateKnowledgePointOwnerDto,
) {}
