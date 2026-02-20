import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { OpenAIService } from './open-ai.service';
import { PromptHistory } from '../entities/prompt-history.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Prompt } from '../entities/prompt.entity';

@Injectable()
export class AIService {
  constructor(
    @InjectRepository(PromptHistory)
    private readonly promptHistoryRepository: Repository<PromptHistory>,
    @InjectRepository(Prompt)
    private readonly promptRepository: Repository<Prompt>,
    private readonly openAiService: OpenAIService,
  ) {}

  async getInstance(organizationId: number) {
    return await this.openAiService.getInstance(organizationId);
  }

  async getPrompt(promptId: number = undefined) {
    const prompt = await this.promptRepository.findOne({
      where: { id: promptId },
      relations: ['promptType'],
      order: { order: 'ASC' },
    });

    if (!prompt) {
      throw new InternalServerErrorException(
        'Unable to retrieve prompt. Please ensure prompts are configured in the system.',
      );
    }

    return prompt;
  }

  async processMessage(
    userMessage: string,
    knowledgePoints: string = null,
    kpCount: number = null,
    submissionId: number = null,
    organizationId: number = null,
  ): Promise<JSON> {
    const prompt = await this.getPrompt();

    let systemOutput = this.preparePrompt(
      prompt.prompt,
      '{{KP}}',
      knowledgePoints,
    );

    systemOutput = this.preparePrompt(
      systemOutput,
      '{{KP_COUNT}}',
      kpCount >= 15 ? 15 : kpCount,
    );

    const promptHistory = await this.savePromptHistory(
      prompt,
      systemOutput,
      userMessage,
      JSON.stringify({}),
      submissionId,
    );

    const response = await this.openAiService.sendRequest(
      systemOutput,
      userMessage,
      organizationId,
    );

    await this.updatePromptHistory(promptHistory, JSON.stringify(response));

    return response;
  }

  preparePrompt(
    system: string,
    find: string,
    replacement: string | number,
  ): string {
    return system.replaceAll(find, replacement.toString());
  }

  async savePromptHistory(
    prompt: Prompt,
    system: string,
    message: string,
    response: string,
    submissionId: number = null,
  ) {
    const promptHistory = new PromptHistory();

    promptHistory.prompt = prompt;
    promptHistory.system = system;
    promptHistory.message = message;
    promptHistory.response = response;
    promptHistory.submissionId = submissionId || null;

    return await this.promptHistoryRepository.save(promptHistory);
  }

  async updatePromptHistory(promptHistory: PromptHistory, response: string) {
    promptHistory.response = response;

    return await this.promptHistoryRepository.save(promptHistory);
  }
}
