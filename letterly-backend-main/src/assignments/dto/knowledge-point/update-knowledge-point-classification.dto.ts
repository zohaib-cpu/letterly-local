import { PartialType } from '@nestjs/swagger';
import { CreateKnowledgePointClassificationDto } from './create-knowledge-point-classification.dto';

export class UpdateKnowledgePointClassificationDto extends PartialType(
  CreateKnowledgePointClassificationDto,
) {}
