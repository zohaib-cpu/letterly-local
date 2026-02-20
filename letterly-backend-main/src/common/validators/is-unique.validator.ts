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

type Constructor<T> = new (...args: any[]) => T;

@Injectable()
@ValidatorConstraint({ async: true })
export class UniqueConstraint implements ValidatorConstraintInterface {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async validate(value: any, args: ValidationArguments) {
    const [entityClass] = args.constraints;
    const property = args.property;

    const repository = this.dataSource.getRepository(entityClass);
    const entity = await repository.findOne({ where: { [property]: value } });
    return !entity;
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} must be unique.`;
  }
}

export function IsUnique(
  entity: Constructor<any>,
  validationOptions?: ValidationOptions,
) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [entity],
      validator: UniqueConstraint,
    });
  };
}
