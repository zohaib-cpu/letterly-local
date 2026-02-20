import { ApiProperty } from '@nestjs/swagger';
import { Expose, Type } from 'class-transformer';

class CountsObject {
  @ApiProperty()
  @Expose()
  organizations: number;

  @ApiProperty()
  @Expose()
  classes: number;

  @ApiProperty()
  @Expose()
  lessons: number;

  @ApiProperty()
  @Expose()
  assignments: number;

  @ApiProperty()
  @Expose()
  students: number;

  @ApiProperty()
  @Expose()
  coaches: number;

  @ApiProperty()
  @Expose()
  courses: number;

  @ApiProperty()
  @Expose()
  programs: number;

  @ApiProperty()
  @Expose()
  households: number;
}

class LinkItem {
  @ApiProperty()
  @Expose()
  label: string;

  @ApiProperty()
  @Expose()
  link: string;
}

export class AdministratorDashboardDto {
  @Expose()
  @Type(() => CountsObject)
  @ApiProperty({ type: CountsObject })
  public counts: CountsObject;

  @Expose()
  @Type(() => LinkItem)
  @ApiProperty({ type: [LinkItem] })
  public links: LinkItem[];
}
