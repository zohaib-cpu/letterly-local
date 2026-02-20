import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsNotEmpty } from 'class-validator';
import { Exists } from '../../../common/validators/exists.validator';
import { Attribute } from '../../entities/attribute.entity';
import { User } from '../../entities/user.entity';

export class DeleteUserAttributeDto {
  @ApiProperty({ type: 'number' })
  @IsNumber()
  @Exists(Attribute, { message: 'Provided attribute not found' })
  @IsNotEmpty()
  attributeId: number;

  @ApiProperty({ type: 'number' })
  @IsNumber()
  @Exists(User, { message: 'Provided user not found' })
  @IsNotEmpty()
  userId: number;
}
