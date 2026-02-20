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
export class ExistsConstraint implements ValidatorConstraintInterface {
  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  async validate(value: any, args: ValidationArguments) {
    const [entityClass] = args.constraints;

    const repository = this.dataSource.getRepository(entityClass);
    const entity = await repository.exists({ where: { id: value } });
    return !!entity;
  }

  defaultMessage(args: ValidationArguments) {
    return `${args.property} does not exist.`;
  }
}

export function Exists(
  entity: Constructor<any>,
  validationOptions?: ValidationOptions,
) {
  return (object: any, propertyName: string) => {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [entity],
      validator: ExistsConstraint,
    });
  };
}
