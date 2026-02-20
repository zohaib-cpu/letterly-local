import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { Exists } from '../../../common/validators/exists.validator';
import { User } from '../../entities/user.entity';
import { Attribute } from '../../entities/attribute.entity';

export class CreateUserAttributeDto {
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

  @ApiProperty({
    description:
      'The value of the user attribute sent as a string<br><br><b>boolean</b> ("1", "0", "true", "false")<br><b>integer</b> ("1", "2", "3")<br><b>float</b> ("1.1", "2.2")<br><b>string</b> ("John", "Doe")',
  })
  @IsString()
  @IsNotEmpty()
  value: string;
}
