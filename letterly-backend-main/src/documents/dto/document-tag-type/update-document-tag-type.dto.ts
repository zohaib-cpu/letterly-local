import { PartialType } from '@nestjs/swagger';
import { CreateDocumentTagTypeDto } from './create-document-tag-type.dto';

export class UpdateDocumentTagTypeDto extends PartialType(
  CreateDocumentTagTypeDto,
) {}
