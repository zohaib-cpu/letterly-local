import { PartialType } from '@nestjs/swagger';
import { CreateUserGuardianDto } from './create-user-guardian.dto';

export class UpdateUserGuardianDto extends PartialType(CreateUserGuardianDto) {}
