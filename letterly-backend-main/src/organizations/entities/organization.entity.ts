import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  Generated,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  JoinColumn,
  ManyToOne,
  OneToOne,
  OneToMany,
  BeforeInsert,
} from 'typeorm';
import { OrganizationCategory } from './organization-category.entity';
import { Document } from '../../documents/entities/document.entity';
import { Configuration } from './configuration.entity';
import { Classes } from '../../classes/entities/classes.entity';
import { RubricName } from '../../assignments/entities/rubric-name.entity';
import { DocumentBucket } from '../../documents/entities/document-bucket.entity';
import { Language } from '../../languages/entities/language.entity';
import { DB_TABLES } from '../../config/db-tables';
import { DocumentVideo } from '../../documents/entities/document-video.entity';
import { PaymentProcessor } from '../../payments/entities/payment-processor.entity';
import { encrypt } from '../../util/encryption.util';

@Entity({
  name: DB_TABLES.ORGANIZATION,
})
export class Organization {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    unique: true,
  })
  organizationName: string;

  @Column({
    unique: true,
  })
  organizationShortName: string;

  @ManyToOne(() => OrganizationCategory)
  @JoinColumn({ name: 'organizationCategoryId' })
  organizationCategory: OrganizationCategory;

  @Column({
    default: true,
  })
  meetingPortal: boolean;

  @Column()
  pointOfContactName: string;

  @Column()
  pointOfContactPhoneNumber: string;

  @Column()
  pointOfContactEmailAddress: string;

  @ManyToOne(() => Document, { nullable: true })
  @JoinColumn()
  logo?: Document;

  @ManyToOne(() => Document, { nullable: true })
  @JoinColumn()
  favicon?: Document;

  @ManyToOne(() => Document, { nullable: true })
  @JoinColumn()
  banner?: Document;

  @OneToOne(
    () => Configuration,
    (configuration) => configuration.organization,
    { eager: true, onDelete: 'CASCADE' },
  )
  configuration: Configuration;

  @Column({
    nullable: true,
    type: 'jsonb',
  })
  colors: Record<string, string>;

  @Column({
    nullable: true,
  })
  notes: string;

  @Column({
    nullable: true,
    type: 'text',
  })
  css: string;

  @Column({
    nullable: true,
    type: 'text',
  })
  robotsTxt: string;

  @Column({
    default: true,
  })
  active: boolean;

  @Column({
    default: false,
  })
  isTemplate: boolean;

  @ManyToOne(() => Language)
  @JoinColumn()
  language: Language;

  @OneToMany(() => Classes, (classEntity) => classEntity.organization)
  classes: Classes[];

  @ManyToOne(() => RubricName)
  @JoinColumn()
  rubricName: RubricName;

  @Column({
    default: true,
  })
  allowPurchase: boolean;

  @OneToOne(
    () => PaymentProcessor,
    (paymentProcessor) => paymentProcessor.organization,
    {
      cascade: true,
    },
  )
  paymentProcessor: PaymentProcessor;

  @Column({
    nullable: false,
    default: 10737418240,
    type: 'bigint',
  })
  videoMaxFileSize: number;

  @Column({
    nullable: false,
    default: 200000000,
    type: 'bigint',
  })
  documentMaxFileSize: number;

  @Column({
    nullable: true,
  })
  openAiKey: string;

  @Column({
    default: false,
  })
  wordpressApiEnabled: boolean;

  @Column({
    nullable: true,
  })
  wordpressApiKey: string;

  @Column({
    nullable: true,
  })
  wordpressApiUrl: string;

  @Column({
    nullable: true,
  })
  wordpressInApiKey: string;

  @Column({
    nullable: true,
  })
  frontendUrl: string;

  @Column({
    nullable: true,
    type: 'varchar',
    length: 255,
  })
  stripeSubscriptionProductId: string;

  @Column()
  @Generated('increment')
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @OneToOne(
    () => DocumentBucket,
    (documentBucket) => documentBucket.organization,
    { eager: true, onDelete: 'CASCADE' },
  )
  documentBucket: DocumentBucket;

  @OneToOne(
    () => DocumentVideo,
    (documentVideo) => documentVideo.organization,
    { eager: true, onDelete: 'CASCADE' },
  )
  documentVideo: DocumentVideo;

  @BeforeInsert()
  encryptSensitiveData() {
    if (this.openAiKey) {
      this.openAiKey = encrypt(this.openAiKey || '-not-set-');
    }

    if (this.wordpressApiKey) {
      this.wordpressApiKey = encrypt(this.wordpressApiKey || '-not-set-');
    }

    if (this.wordpressInApiKey) {
      this.wordpressInApiKey = encrypt(this.wordpressInApiKey || '-not-set-');
    }
  }
}
