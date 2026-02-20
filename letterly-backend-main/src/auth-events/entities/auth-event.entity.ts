import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { ApiProperty } from '@nestjs/swagger';
@Entity({
  name: DB_TABLES.AUTH_EVENT,
})
export class AuthEvent {
  @ApiProperty({
    description: 'The event ID',
    example: 1,
  })
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ApiProperty({
    description: 'The event name',
    example: 'login',
  })
  @Column({ type: 'text' })
  event: string;

  @ApiProperty({
    description: 'The organization name',
    example: 'organization',
  })
  @Column({ type: 'text', nullable: true })
  organization: string;

  @ApiProperty({
    description: 'The user name',
    example: 'user',
  })
  @Column({ type: 'text', nullable: true })
  user: string;

  @ApiProperty({
    description: 'The event data [can be null or json]',
    example: { key: 'value' },
    required: false,
  })
  @Column({ type: 'jsonb', nullable: true })
  data: Record<string, string> | null;

  @ApiProperty({
    description: 'The event creation date',
    example: '2021-01-01T00:00:00.000Z',
  })
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
