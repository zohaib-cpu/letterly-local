import {
  BadRequestException,
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { OrganizationContext } from '../../organizations/services/organization-context.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';
import { ClassContext } from '../services/class-context.service';
import { ClassService } from '../services/classes.service';

@Injectable()
export class ClassInterceptor implements NestInterceptor {
  constructor(
    private classContext: ClassContext,
    private classService: ClassService,
    private organizationContext: OrganizationContext,
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const classes = this.classContext.getClasses();
    const organization = this.organizationContext.getOrganization();

    if (classes) {
      request['class'] = classes;

      return next.handle().pipe();
    }

    const classId = ClassInterceptor.getRawClass(request);

    if (classId && classes === undefined) {
      const classes = await this.classService.findOne(organization, classId);

      if (!classes) {
        throw new BadRequestException('Class must exists in the database');
      }

      if (
        request.user &&
        (Number(request.user.userType) === USER_TYPE.STUDENT ||
          Number(request.user.userType) === USER_TYPE.PARENT ||
          Number(request.user.userType) === USER_TYPE.GUARDIAN)
      ) {
        if (!classes.active) {
          throw new BadRequestException(
            'This class is not currently active. Please contact your administrator for more information.',
          );
        }

        if (classes.closed) {
          throw new BadRequestException(
            'This class has been closed and is no longer accepting students. Please contact your administrator if you need assistance.',
          );
        }
      }

      request['class'] = classes;

      this.classContext.setClasses(classes);

      request['class'] = classes;
    }

    return next.handle().pipe();
  }

  static getRawClass(request: any) {
    if ('classId' in request.params) {
      const rawClass = request.params.classId;

      if (!rawClass || rawClass === '{classId}' || rawClass === 'classes') {
        throw new BadRequestException('Class ID parameter is required');
      }

      if (isNaN(rawClass)) {
        throw new BadRequestException('Class must be a valid number');
      }

      return +rawClass;
    }

    return undefined;
  }
}
