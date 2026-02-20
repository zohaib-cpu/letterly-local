import { IsString, IsOptional, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { COLOR_REGEX } from '../../../common/constants/rules.constant';

export class OrganizationColorsDto {
  constructor() {
    this.body = '#f4f2f880';
    this.primary = '#c900a1';
    this.secondary = '#4a3aff';
    this.gray500 = '#6b7280';
    this.gradientMainStart = '#ed39cb';
    this.gradientMainEnd = '#007bff';
  }

  @ApiProperty({
    description: 'Body color',
    default: '#f4f2f880',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Matches(COLOR_REGEX, {
    message: (args) =>
      `${args.property} must be a valid HEX color (e.g. #ff0000 or #f00)`,
  })
  @Expose()
  body?: string = '#f4f2f880';

  @ApiProperty({
    description: 'Primary color',
    default: '#c900a1',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Matches(COLOR_REGEX, {
    message: (args) =>
      `${args.property} must be a valid HEX color (e.g. #ff0000 or #f00)`,
  })
  @Expose()
  primary?: string = '#c900a1';

  @ApiProperty({
    description: 'Secondary color',
    default: '#4a3aff',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Matches(COLOR_REGEX, {
    message: (args) =>
      `${args.property} must be a valid HEX color (e.g. #ff0000 or #f00)`,
  })
  @Expose()
  secondary?: string = '#4a3aff';

  @ApiProperty({
    description: 'Gray 500 color',
    default: '#6b7280',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Matches(COLOR_REGEX, {
    message: (args) =>
      `${args.property} must be a valid HEX color (e.g. #ff0000 or #f00)`,
  })
  @Expose()
  gray500?: string = '#6b7280';

  @ApiProperty({
    description: 'Gradient main start color',
    default: '#ed39cb',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Matches(COLOR_REGEX, {
    message: (args) =>
      `${args.property} must be a valid HEX color (e.g. #ff0000 or #f00)`,
  })
  @Expose()
  gradientMainStart?: string = '#ed39cb';

  @ApiProperty({
    description: 'Gradient main end color',
    default: '#007bff',
    required: false,
  })
  @IsString()
  @IsOptional()
  @Matches(COLOR_REGEX, {
    message: (args) =>
      `${args.property} must be a valid HEX color (e.g. #ff0000 or #f00)`,
  })
  @Expose()
  gradientMainEnd?: string = '#007bff';
}
