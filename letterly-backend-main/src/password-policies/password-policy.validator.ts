import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';
import { DataSource } from 'typeorm';
import { Injectable } from '@nestjs/common';
import { InjectDataSource } from '@nestjs/typeorm';
import { PasswordPolicyService } from './password-policy.service';

@Injectable()
@ValidatorConstraint({ async: true })
export class PasswordPolicyConstraint implements ValidatorConstraintInterface {
  constructor(
    @InjectDataSource() private readonly dataSource: DataSource,
    private readonly passwordPolicyService: PasswordPolicyService,
  ) {}

  async validate(password: any, args: ValidationArguments) {
    const [userTypeId] = args.constraints;

    return await this.passwordPolicyService.validatePassword(
      password,
      userTypeId,
    );
  }

  defaultMessage() {
    return `password does not meet the policy requirements`;
  }
}

export function PasswordPolicy(
  property: string | number,
  validationOptions?: ValidationOptions,
) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      name: 'passwordPolicy',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [property],
      validator: PasswordPolicyConstraint,
    });
  };
}
