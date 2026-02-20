import {
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { ChatCompletionMessageParam } from 'openai/resources';
import { InjectDataSource } from '@nestjs/typeorm';
import { DataSource } from 'typeorm';
import { DB_TABLES } from '../../config/db-tables';
import { decrypt } from '../../util/encryption.util';
@Injectable()
export class OpenAIService {
  private readonly logger = new Logger('OpenAIService');

  constructor(
    private readonly configService: ConfigService,
    @InjectDataSource() private dataSource: DataSource,
  ) {}

  onModuleInit() {
    this.logger.log('OpenAI initialized');
  }

  async getInstance(
    organizationId: number,
  ): Promise<{ instance: OpenAI; config: { apiKey: string } }> {
    let openAiKey = this.configService.get<string>('OPENAI_API_KEY');

    const getSettings = await this.dataSource.query(
      `SELECT "id", "openAiKey" FROM "${DB_TABLES.ORGANIZATION}" WHERE "id" = '${Number(organizationId)}' LIMIT 1;`,
    );

    if (getSettings && getSettings.length > 0 && getSettings[0].openAiKey) {
      const temporaryKey = decrypt(getSettings[0].openAiKey);

      if (temporaryKey && temporaryKey !== '-not-set-') {
        openAiKey = temporaryKey;
      }
    }

    const openAi = new OpenAI({
      apiKey: openAiKey,
    });

    return {
      instance: openAi,
      config: {
        apiKey: openAiKey,
      },
    };
  }

  async test(system: string, message: string) {
    return await this.sendRequest(system, message, 1);
  }

  systemMessage(systemMessage: string): ChatCompletionMessageParam {
    return {
      role: 'system',
      content: systemMessage,
    };
  }

  userMessage(userMessage: string): ChatCompletionMessageParam {
    return {
      role: 'user',
      content: userMessage,
    };
  }

  prepareRequest(system: string, message: string) {
    return [this.systemMessage(system), this.userMessage(message)];
  }

  async sendRequest(
    system: string,
    message: string,
    organizationId: number,
    model: string = this.configService.get<string>('OPENAI_MODEL'),
  ): Promise<JSON> {
    const { instance } = await this.getInstance(organizationId);

    const data = await instance.chat.completions.create({
      model,
      messages: this.prepareRequest(system, message),
      stream: false,
    });

    return this.parseResponse(data);
  }

  parseResponse(response: any): JSON {
    if (!response.choices || !response.choices[0].message) {
      throw new InternalServerErrorException(
        'Unexpected response structure from OpenAI',
      );
    }

    const content = this.cleanJson(response.choices[0].message.content);

    try {
      JSON.parse(content);
    } catch (err) {
      this.logger.error('--------------------------------');
      this.logger.error(`Pure AI response:`);
      this.logger.error(response.choices[0].message.content);
      this.logger.error(`Clean AI response:`);
      this.logger.error(content);
      this.logger.error('--------------------------------');

      this.logger.error(err);

      throw new InternalServerErrorException(
        'Invalid JSON response received from OpenAI',
      );
    }

    return JSON.parse(content);
  }

  cleanJson(str: string) {
    return str.replace(/^```(?:json)?|```$/g, '').trim();
  }
}
