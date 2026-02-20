import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import {
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import { ViralLoopsService } from './viral-loops.service';
import { ViralLoops } from '../entities/viral-loops.entity';

describe('ViralLoopsService', () => {
  let service: ViralLoopsService;

  const mockRepository = {
    exists: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    // Set environment variables for testing
    process.env.VIRAL_LOOPS_API_TOKEN = 'real-token';
    process.env.VIRAL_LOOPS_CAMPAIGN_ID = 'campaign-123';

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ViralLoopsService,
        {
          provide: getRepositoryToken(ViralLoops),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ViralLoopsService>(ViralLoopsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
    delete process.env.VIRAL_LOOPS_API_TOKEN;
    delete process.env.VIRAL_LOOPS_CAMPAIGN_ID;
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('onModuleInit', () => {
    it('should initialize successfully with valid environment variables', async () => {
      const logSpy = jest.spyOn(service['logger'], 'log');
      await service.onModuleInit();
      expect(logSpy).toHaveBeenCalledWith('ViralLoopsService initialized');
    });

    it('should throw error if VIRAL_LOOPS_API_TOKEN is not set', async () => {
      delete process.env.VIRAL_LOOPS_API_TOKEN;
      await expect(service.onModuleInit()).rejects.toThrow(
        InternalServerErrorException,
      );
    });

    it('should throw error if VIRAL_LOOPS_CAMPAIGN_ID is not set', async () => {
      delete process.env.VIRAL_LOOPS_CAMPAIGN_ID;
      await expect(service.onModuleInit()).rejects.toThrow(
        InternalServerErrorException,
      );
    });
  });

  describe('input validation', () => {
    it('should throw BadRequestException for empty email in getCampaignParticipant', async () => {
      await expect(service.getCampaignParticipant('')).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException for empty email in getParticipantReferrer', async () => {
      await expect(service.getParticipantReferrer('')).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should throw BadRequestException for empty email in createCampaignParticipant', async () => {
      await expect(service.createCampaignParticipant('')).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('isViralLoopsPurchaser', () => {
    it('should return repository result', async () => {
      const email = 'test@example.com';
      mockRepository.exists.mockResolvedValue(true);

      const result = await service.isViralLoopsPurchaser(email);

      expect(mockRepository.exists).toHaveBeenCalledWith({
        where: { purchaser: email },
      });
      expect(result).toBe(true);
    });

    it('should return false when no record exists', async () => {
      const email = 'test@example.com';
      mockRepository.exists.mockResolvedValue(false);

      const result = await service.isViralLoopsPurchaser(email);
      expect(result).toBe(false);
    });
  });

  describe('handleWebhook', () => {
    it('should save participation webhook data', async () => {
      const mockRequest = {
        body: {
          type: 'participation',
          referrer: {
            email: 'referrer@example.com',
            referralCode: 'ref123',
          },
          user: {
            email: 'user@example.com',
          },
        },
      } as any;

      mockRepository.save.mockResolvedValue({});

      await service.handleWebhook(mockRequest);

      expect(mockRepository.save).toHaveBeenCalledWith({
        referrer: 'referrer@example.com',
        referralCode: 'ref123',
        purchaser: 'user@example.com',
      });
    });

    it('should throw BadRequestException for empty body', async () => {
      const mockRequest = { body: null } as any;

      await expect(service.handleWebhook(mockRequest)).rejects.toThrow(
        BadRequestException,
      );
    });

    it('should ignore non-participation webhooks', async () => {
      const mockRequest = {
        body: {
          type: 'other',
        },
      } as any;

      await service.handleWebhook(mockRequest);

      expect(mockRepository.save).not.toHaveBeenCalled();
    });

    it('should handle missing referrer data gracefully', async () => {
      const mockRequest = {
        body: {
          type: 'participation',
          referrer: {},
          user: {},
        },
      } as any;

      mockRepository.save.mockResolvedValue({});

      await service.handleWebhook(mockRequest);

      expect(mockRepository.save).toHaveBeenCalledWith({
        referrer: '- unknown -',
        referralCode: '- unknown -',
        purchaser: '- unknown -',
      });
    });
  });
});
