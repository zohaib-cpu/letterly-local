import { TypeOrmModule } from '@nestjs/typeorm';
import { Module } from '@nestjs/common';
import { PasswordPolicy } from './password-policy.entity';
import { PasswordPolicyService } from './password-policy.service';
import { PasswordPolicyController } from './password-policy.controller';
import { PasswordPolicyConstraint } from './password-policy.validator';

@Module({
  imports: [TypeOrmModule.forFeature([PasswordPolicy])],
  exports: [PasswordPolicyService, PasswordPolicyConstraint],
  providers: [PasswordPolicyService, PasswordPolicyConstraint],
  controllers: [PasswordPolicyController],
})
export class PasswordPolicyModule {}
