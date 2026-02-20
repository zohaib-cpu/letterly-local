import { PartialType } from '@nestjs/swagger';
import { CreateUserNoteDto } from './create-user-note.dto';

export class UpdateUserNoteDto extends PartialType(CreateUserNoteDto) {}
