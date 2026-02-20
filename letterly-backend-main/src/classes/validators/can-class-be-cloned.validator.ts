import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
  registerDecorator,
} from 'class-validator';
import { Repository } from 'typeorm';
import { Classes } from '../entities/classes.entity';

@ValidatorConstraint({ async: true })
@Injectable()
export class WhetherClassCanBeCloned implements ValidatorConstraintInterface {
  constructor(
    @InjectRepository(Classes)
    private readonly classRepository: Repository<Classes>,
  ) {}

  async validate(id: number, _args: ValidationArguments) {
    if (!Number.isInteger(id)) {
      return false;
    }

    const type = await this.classRepository.findOne({
      where: {
        id: +id,
        isTemplate: true,
      },
    });

    return !!type;
  }

  defaultMessage(_args: ValidationArguments) {
    return 'class with id $value does not exist or is not a template.';
  }
}

export function CanClassBeCloned(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: WhetherClassCanBeCloned,
    });
  };
}
