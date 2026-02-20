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
import { OrganizationCategory } from '../entities/organization-category.entity';

@ValidatorConstraint({ async: true })
@Injectable()
export class OrganizationTypeExists implements ValidatorConstraintInterface {
  constructor(
    @InjectRepository(OrganizationCategory)
    private readonly organizationTypeRepository: Repository<OrganizationCategory>,
  ) {}

  async validate(id: number, args: ValidationArguments) {
    if (!Number.isInteger(id)) {
      return false;
    }

    const type = await this.organizationTypeRepository.findOne({
      where: {
        id: +id,
      },
    });
    return !!type;
  }

  defaultMessage(args: ValidationArguments) {
    return 'organization type with id $value does not exist.';
  }
}

export function IsOrganizationTypeExist(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: OrganizationTypeExists,
    });
  };
}
