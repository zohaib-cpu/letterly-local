import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
  ValidationOptions,
  registerDecorator,
} from 'class-validator';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Organization } from '../entities/organization.entity';

@ValidatorConstraint({ async: true })
@Injectable()
export class OrganizationExists implements ValidatorConstraintInterface {
  constructor(
    @InjectRepository(Organization)
    private readonly organizationRepository: Repository<Organization>,
  ) {}

  async validate(id: number, args: ValidationArguments) {
    if (!Number.isInteger(id)) {
      return false;
    }

    const type = await this.organizationRepository.findOne({
      where: {
        id: +id,
      },
    });
    return !!type;
  }

  defaultMessage(args: ValidationArguments) {
    return 'organization with id $value does not exist.';
  }
}

export function IsOrganizationExist(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: OrganizationExists,
    });
  };
}
