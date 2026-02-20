import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  JoinColumn,
  Index,
  ManyToOne,
} from 'typeorm';
import { UserType } from '../../user/entities/user-type.entity';
import { DocumentType } from './document-type.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.FILE_EXTENSION,
})
@Index('user_type_file_extension_UNIQUE', ['userType', 'fileExtension'], {
  unique: true,
})
export class FileExtension {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({ type: 'varchar', length: 255 })
  code: string;

  @ManyToOne(() => UserType)
  @JoinColumn()
  userType: UserType;

  @ManyToOne(() => DocumentType)
  @JoinColumn()
  documentType: DocumentType;

  @Column()
  fileExtension: string;
}
