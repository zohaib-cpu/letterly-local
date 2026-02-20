import { Injectable, Scope } from '@nestjs/common';
import { ClassDto } from '../dto/class/classes.dto';

@Injectable({ scope: Scope.REQUEST })
export class ClassContext {
  // It needs to be "classes" as "class" is a reserved word in TypeScript
  private classes: ClassDto;

  async setClasses(classes: ClassDto) {
    this.classes = classes;

    return this.getClasses();
  }

  getClasses(): ClassDto {
    return this.classes;
  }

  getID(): ClassDto['id'] {
    return this.classes.id;
  }
}
