import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  BadRequestException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { OrganizationContext } from '../../organizations/services/organization-context.service';
import { ClassTopicContext } from '../services/class-topic-context.service';
import { ClassTopicService } from '../services/class-topic.service';
import { ClassContext } from '../services/class-context.service';
import { USER_TYPE } from '../../user/constants/user-type.constant';

@Injectable()
export class ClassTopicInterceptor implements NestInterceptor {
  constructor(
    private classTopicContext: ClassTopicContext,
    private classTopicService: ClassTopicService,
    private organizationContext: OrganizationContext,
    private classContext: ClassContext, // Add this line
  ) {}

  async intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Promise<Observable<any>> {
    const request = context.switchToHttp().getRequest();
    const classTopic = this.classTopicContext.getClassTopic();
    const organization = this.organizationContext.getOrganization();
    const classInstance = this.classContext.getClasses();

    if (classTopic) {
      request['classTopic'] = classTopic;

      return next.handle().pipe();
    }

    const classTopicId = ClassTopicInterceptor.getRawClassTopic(request);

    if (classTopicId && classTopic === undefined) {
      const classTopic = await this.classTopicService.findOne(
        organization,
        classInstance,
        classTopicId,
      );

      if (!classTopic) {
        throw new BadRequestException(
          'Class Topic must exists in the database',
        );
      }

      if (
        request.user &&
        (Number(request.user.userType) === USER_TYPE.STUDENT ||
          Number(request.user.userType) === USER_TYPE.PARENT ||
          Number(request.user.userType) === USER_TYPE.GUARDIAN)
      ) {
        if (!classTopic.active) {
          throw new BadRequestException(
            'This lesson is not currently active. Please contact your administrator for more information.',
          );
        }

        if (classTopic.closed) {
          throw new BadRequestException(
            'This lesson has been closed and is no longer accepting students. Please contact your administrator if you need assistance.',
          );
        }
      }

      request['classTopic'] = classTopic;

      this.classTopicContext.setClassTopic(classTopic);

      request['classTopic'] = classTopic;
    }

    return next.handle().pipe();
  }

  static getRawClassTopic(request: any) {
    if ('classTopicId' in request.params) {
      const rawClassTopic = request.params.classTopicId;

      if (
        !rawClassTopic ||
        rawClassTopic === '{classTopicId}' ||
        rawClassTopic === 'classTopics'
      ) {
        throw new BadRequestException('Class Topic parameter is required');
      }

      if (isNaN(rawClassTopic)) {
        throw new BadRequestException('Class Topic must be a valid number');
      }

      return +rawClassTopic;
    }

    return undefined;
  }
}
