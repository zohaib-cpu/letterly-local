import { ArrayMinSize, IsArray, IsOptional, IsString } from 'class-validator';

export class RunQueryDto {
  @IsString()
  query: string;

  @IsOptional()
  @IsArray()
  @ArrayMinSize(0)
  params?: any[];
}
