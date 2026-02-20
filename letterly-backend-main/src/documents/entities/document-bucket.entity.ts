import {
  Column,
  Entity,
  Index,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { DB_TABLES } from '../../config/db-tables';

@Entity({
  name: DB_TABLES.DOCUMENT_BUCKET,
})
@Index('org_bucket_name_UNIQUE', ['organization', 'bucketName'], {
  unique: true,
})
export class DocumentBucket {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @OneToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'varchar', length: 255 })
  bucketName: string;

  @Column({ type: 'varchar', length: 255 })
  bucketId: string;
}
