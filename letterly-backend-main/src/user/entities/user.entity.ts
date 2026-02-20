import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  VirtualColumn,
} from 'typeorm';
import { Organization } from '../../organizations/entities/organization.entity';
import { UserType } from './user-type.entity';
import { City } from '../../common/entities/city.entity';
import { Country } from '../../common/entities/country.entity';
import { StateProvince } from '../../common/entities/state-province.entity';
import { PostalCode } from '../../common/entities/postal-code.entity';
import { UserEmail } from './user-email.entity';
import { UserPhone } from './user-phone.entity';
import { differenceInYears } from 'date-fns';
import { GroupNumber } from './group-number.entity';
import { UserLinkStatus } from './user-link-status.entity';
import { Document } from '../../documents/entities/document.entity';
import { DB_TABLES } from '../../config/db-tables';
import { Household } from './household.entity';
import { RegistrationType } from './registration-type.entity';
import { TimeZone } from '../../common/entities/timezone.entity';
import { UserNote } from './user-note.entity';
import { UserEducationalBackground } from './user-educational-backgrund.entity';

@Entity({
  name: DB_TABLES.USER,
})
@Index(
  'cognito_username_cognito_id_org_UNIQUE',
  ['cognitoUsername', 'cognitoId', 'organization'],
  {
    unique: true,
  },
)
@Index('global_token_UNIQUE', ['globalToken'], {
  unique: true,
  where: `"globalToken" IS NOT NULL`,
})
export class User {
  @PrimaryGeneratedColumn({ type: 'bigint' })
  id: number;

  @Column({
    type: 'bigint',
    unique: true,
    default: () => `generate_unique_id('user', 'platformId')`,
  })
  platformId: number;

  @Column()
  cognitoUsername: string;

  @Column()
  cognitoId: string;

  @ManyToOne(() => Organization)
  @JoinColumn()
  organization: Organization;

  @ManyToOne(() => UserType)
  @JoinColumn()
  userType: UserType;

  @Column()
  firstName: string;

  @Column({ nullable: true })
  middleName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  suffix: string;

  @Column({
    type: 'text',
    generatedType: 'STORED',
    asExpression: `
        COALESCE("firstName", '') || ' ' || 
        COALESCE(NULLIF("middleName", '') || ' ', '') || 
        COALESCE("lastName", '')
    `,
  })
  fullUserName: string;

  @Column({ nullable: true })
  address1: string;

  @Column({ nullable: true })
  address2: string;

  @ManyToOne(() => City, { nullable: true })
  @JoinColumn()
  city: City;

  @ManyToOne(() => Country, { nullable: true })
  @JoinColumn()
  country: Country;

  @ManyToOne(() => StateProvince, { nullable: true })
  @JoinColumn()
  stateProvince: StateProvince;

  @ManyToOne(() => PostalCode, { nullable: true })
  @JoinColumn()
  postalCode: PostalCode;

  @Column({ default: true })
  sameAsBillingAddress: boolean;

  @Column({ nullable: true })
  billingAddress1: string;

  @Column({ nullable: true })
  billingAddress2: string;

  @ManyToOne(() => City, { nullable: true })
  @JoinColumn()
  billingCity: City;

  @ManyToOne(() => Country, { nullable: true })
  @JoinColumn()
  billingCountry: Country;

  @ManyToOne(() => StateProvince, { nullable: true })
  @JoinColumn()
  billingStateProvince: StateProvince;

  @ManyToOne(() => PostalCode, { nullable: true })
  @JoinColumn()
  billingPostalCode: PostalCode;

  @OneToOne(() => UserEmail, {
    cascade: true,
    eager: true,
  })
  @JoinColumn({ name: 'userEmailId' })
  userEmail: UserEmail;

  @OneToOne(() => UserPhone, { nullable: true, cascade: true, eager: true })
  @JoinColumn({ name: 'userPhoneId' })
  userPhone: UserPhone;

  @Column({ default: null, nullable: true })
  emailPendingVerification: boolean;

  @Column({ default: null, nullable: true })
  phonePendingVerification: boolean;

  @Column({ nullable: true, type: 'date' })
  dateOfBirth: Date;

  @Column({ nullable: true })
  age: number;

  @ManyToOne(() => GroupNumber, { nullable: true })
  @JoinColumn()
  groupNumber: GroupNumber;

  @Column({ nullable: true })
  globalToken: string;

  @Column({ nullable: true, type: 'timestamptz' })
  termsAcceptedAt: Date;

  @Column({ nullable: true, type: 'timestamptz' })
  smsAcceptedAt: Date;

  @Column({ nullable: true })
  bioDescription: string;

  @ManyToOne(() => Document, { nullable: true })
  @JoinColumn()
  bioPicture: Document;

  @Column({ nullable: true })
  tutoringClassAssigned: boolean;

  @Column({ default: true })
  active: boolean;

  @ManyToOne(() => UserLinkStatus, { nullable: true })
  @JoinColumn()
  userLinkStatus: UserLinkStatus;

  @ManyToOne(() => User, { nullable: true, eager: false })
  @JoinColumn()
  primaryContactUser: User;

  @ManyToOne(() => Household, { nullable: true })
  @JoinColumn()
  household: Household;

  @ManyToOne(() => RegistrationType, { nullable: true })
  @JoinColumn()
  registrationType?: RegistrationType;

  @Column({ default: true })
  isFirstLogin: boolean;

  @Column({ nullable: true })
  registrationCode?: string;

  @Column({ nullable: true })
  parentGuardianEmail?: string;

  @Column({ nullable: true, type: 'timestamp' })
  parentGuardianEmailSentAt?: Date;

  @Column({ default: false })
  copyAddressFromParent: boolean;

  @VirtualColumn({
    type: 'boolean',
    query: (alias) =>
      `CASE WHEN ${alias}."cognitoUsername" LIKE 'Google_%' OR ${alias}."cognitoUsername" LIKE 'Facebook_%' OR ${alias}."cognitoUsername" LIKE 'Apple_%' THEN true ELSE false END`,
  })
  get isSSO(): boolean {
    return (
      this.cognitoUsername?.startsWith('Google_') ||
      this.cognitoUsername?.startsWith('Facebook_') ||
      this.cognitoUsername?.startsWith('Apple_')
    );
  }

  set isSSO(value: boolean) {
    // This is a virtual property, the setter is only here to satisfy TypeORM
    // The actual value is derived from cognitoUsername
  }

  @OneToMany(() => UserNote, (note) => note.user)
  notes: UserNote[];

  @OneToMany(() => UserEducationalBackground, (background) => background.user)
  userEducationalBackground: UserEducationalBackground[];

  @ManyToOne(() => TimeZone, { nullable: true })
  @JoinColumn()
  timeZone: TimeZone;

  @Column({ nullable: true })
  googleUserId?: string;

  // It must be email, based on the viral loops api
  @Column({ nullable: true })
  viralLoopsReferrer?: string;

  @Column({ nullable: true })
  viralLoopsReferralCode?: string;

  @Column({ nullable: true, default: null })
  viralLoopsInvited?: boolean;

  @Column({ nullable: true, default: false })
  viralLoopsPurchaser?: boolean;

  @Column({ nullable: false, default: false })
  isPasswordExpired?: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @BeforeInsert()
  @BeforeUpdate()
  calculateAge() {
    if (this.dateOfBirth !== undefined && this.dateOfBirth !== null) {
      this.age = differenceInYears(new Date(), new Date(this.dateOfBirth));
    }
  }
}
