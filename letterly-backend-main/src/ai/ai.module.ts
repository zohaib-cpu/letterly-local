import { forwardRef, Module } from '@nestjs/common';
import { AIService } from './services/ai.service';
import { OpenAIService } from './services/open-ai.service';
import { Prompt } from './entities/prompt.entity';
import { PromptType } from './entities/prompt-type.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromptHistory } from './entities/prompt-history.entity';
import { AssignmentsModule } from '../assignments/assignment.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Prompt, PromptType, PromptHistory]),
    forwardRef(() => AssignmentsModule),
  ],
  providers: [AIService, OpenAIService],
  exports: [AIService, OpenAIService],
  controllers: [],
})
export class AIModule {}
