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
  name: DB_TABLES.DOCUMENT_VIDEO,
})
@Index('org_signing_key_id_UNIQUE', ['organization', 'signingKeyId'], {
  unique: true,
})
export class DocumentVideo {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @OneToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column({ type: 'varchar', length: 255 })
  signingKeyId: string;

  @Column({ type: 'text' })
  signingKeySecret: string;
}
