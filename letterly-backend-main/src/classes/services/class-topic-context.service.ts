import { Injectable, Scope } from '@nestjs/common';
import { ClassTopicDto } from '../dto/class-topic/class-topic.dto';

@Injectable({ scope: Scope.REQUEST })
export class ClassTopicContext {
  private classTopic: ClassTopicDto;

  async setClassTopic(classTopic: ClassTopicDto) {
    this.classTopic = classTopic;

    return this.getClassTopic();
  }

  getClassTopic(): ClassTopicDto {
    return this.classTopic;
  }

  getID(): ClassTopicDto['id'] {
    return this.classTopic.id;
  }
}
