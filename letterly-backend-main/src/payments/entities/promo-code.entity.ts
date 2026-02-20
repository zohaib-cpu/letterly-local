import { Course } from 'src/programs/entities/course.entity';
import {
  Check,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { Organization } from '../../organizations/entities/organization.entity';

@Entity({
  name: DB_TABLES.PROMO_CODE,
})
@Check(
  `("discountValue" IS NOT NULL AND "discountPercentage" IS NULL) OR ("discountValue" IS NULL AND "discountPercentage" IS NOT NULL)`,
)
@Index('promoCode_organization_UNIQUE', ['promoCode', 'organization'], {
  unique: true,
  where: '"courseId" IS NULL',
})
@Index(
  'promoCode_organization_course_UNIQUE',
  ['promoCode', 'organization', 'course'],
  {
    unique: true,
    where: '"courseId" IS NOT NULL',
  },
)
export class PromoCode {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @Column()
  promoCode: string;

  @ManyToOne(() => Course)
  @JoinColumn()
  course: Course;

  @Column({ type: 'float', nullable: true })
  discountValue: number;

  @Column({ type: 'integer', nullable: true })
  discountPercentage: number;

  @Column({ type: 'boolean', default: true })
  active: boolean;

  @Column({ type: 'timestamptz' })
  validStartDate: Date;

  @Column({ type: 'timestamptz', nullable: true })
  validEndDate: Date | null;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;
}
