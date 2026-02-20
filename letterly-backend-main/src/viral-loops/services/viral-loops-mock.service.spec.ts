import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { BadRequestException } from '@nestjs/common';
import { ViralLoopsMockService } from './viral-loops-mock.service';
import { ViralLoops } from '../entities/viral-loops.entity';

describe('ViralLoopsMockService', () => {
  let service: ViralLoopsMockService;

  const mockRepository = {
    exists: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ViralLoopsMockService,
        {
          provide: getRepositoryToken(ViralLoops),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ViralLoopsMockService>(ViralLoopsMockService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('onModuleInit', () => {
    it('should log initialization message', async () => {
      const logSpy = jest.spyOn(service['logger'], 'warn');
      await service.onModuleInit();
      expect(logSpy).toHaveBeenCalledWith(
        'ViralLoops Mock Service initialized - API calls will be mocked',
      );
    });
  });

  describe('getCampaignParticipant', () => {
    it('should return mock data for valid email', async () => {
      const email = 'test@example.com';
      const firstName = 'John';
      const lastName = 'Doe';
      const logSpy = jest.spyOn(service['logger'], 'log');

      const result = await service.getCampaignParticipant(
        email,
        firstName,
        lastName,
      );

      expect(logSpy).toHaveBeenCalledWith(
        `Mock: getCampaignParticipant called for ${email}`,
      );
      expect(result).toEqual({
        referralCode: expect.stringContaining('mock-test-'),
        email: email,
        firstName: firstName,
        lastName: lastName,
      });
      expect(result.referralCode).toMatch(/^mock-test-\d+$/);
    });

    it('should return mock data without optional parameters', async () => {
      const email = 'test@example.com';
      const result = await service.getCampaignParticipant(email);

      expect(result).toEqual({
        referralCode: expect.stringContaining('mock-test-'),
        email: email,
        firstName: undefined,
        lastName: undefined,
      });
    });

    it('should throw BadRequestException for empty email', async () => {
      await expect(service.getCampaignParticipant('')).rejects.toThrow(
        BadRequestException,
      );
      await expect(service.getCampaignParticipant('')).rejects.toThrow(
        'Email is required',
      );
    });

    it('should generate unique referral codes for different calls', async () => {
      const email = 'test@example.com';
      const result1 = await service.getCampaignParticipant(email);

      // Add small delay to ensure different timestamps
      await new Promise((resolve) => setTimeout(resolve, 10));

      const result2 = await service.getCampaignParticipant(email);

      expect(result1.referralCode).not.toEqual(result2.referralCode);
    });
  });

  describe('getParticipantReferrer', () => {
    it('should return null referrer data for valid email', async () => {
      const email = 'test@example.com';
      const logSpy = jest.spyOn(service['logger'], 'log');

      const result = await service.getParticipantReferrer(email);

      expect(logSpy).toHaveBeenCalledWith(
        `Mock: getParticipantReferrer called for ${email}`,
      );
      expect(result).toEqual({
        referrerEmail: null,
        referralCode: null,
      });
    });

    it('should throw BadRequestException for empty email', async () => {
      await expect(service.getParticipantReferrer('')).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('createCampaignParticipant', () => {
    it('should return mock data for valid email with names', async () => {
      const email = 'test@example.com';
      const firstName = 'Jane';
      const lastName = 'Smith';
      const logSpy = jest.spyOn(service['logger'], 'log');

      const result = await service.createCampaignParticipant(
        email,
        firstName,
        lastName,
      );

      expect(logSpy).toHaveBeenCalledWith(
        `Mock: createCampaignParticipant called for ${email}`,
      );
      expect(result).toEqual({
        referralCode: expect.stringContaining('mock-test-'),
        email: email,
        firstName: firstName,
        lastName: lastName,
      });
    });

    it('should return mock data without optional parameters', async () => {
      const email = 'test@example.com';
      const result = await service.createCampaignParticipant(email);

      expect(result.email).toBe(email);
      expect(result.firstName).toBeUndefined();
      expect(result.lastName).toBeUndefined();
      expect(result.referralCode).toMatch(/^mock-test-\d+$/);
    });

    it('should throw BadRequestException for empty email', async () => {
      await expect(service.createCampaignParticipant('')).rejects.toThrow(
        BadRequestException,
      );
    });
  });

  describe('isViralLoopsPurchaser', () => {
    it('should always return false', async () => {
      const email = 'test@example.com';
      const logSpy = jest.spyOn(service['logger'], 'log');

      const result = await service.isViralLoopsPurchaser(email);

      expect(logSpy).toHaveBeenCalledWith(
        `Mock: isViralLoopsPurchaser called for ${email}`,
      );
      expect(result).toBe(false);
      expect(mockRepository.exists).not.toHaveBeenCalled();
    });
  });

  describe('addSuccessfulReferral', () => {
    it('should log and do nothing', async () => {
      const email = 'test@example.com';
      const logSpy = jest.spyOn(service['logger'], 'log');

      await service.addSuccessfulReferral(email);

      expect(logSpy).toHaveBeenCalledWith(
        `Mock: addSuccessfulReferral called for ${email}`,
      );
    });
  });

  describe('handleWebhook', () => {
    it('should log and do nothing for valid request', async () => {
      const mockRequest = {
        body: { type: 'participation', user: { email: 'test@example.com' } },
      } as any;
      const logSpy = jest.spyOn(service['logger'], 'log');

      await service.handleWebhook(mockRequest);

      expect(logSpy).toHaveBeenCalledWith('Mock: handleWebhook called');
      expect(mockRepository.save).not.toHaveBeenCalled();
    });

    it('should throw BadRequestException for empty body', async () => {
      const mockRequest = { body: null } as any;

      await expect(service.handleWebhook(mockRequest)).rejects.toThrow(
        BadRequestException,
      );
      await expect(service.handleWebhook(mockRequest)).rejects.toThrow(
        'Request body is required',
      );
    });

    it('should throw BadRequestException for undefined body', async () => {
      const mockRequest = {} as any;

      await expect(service.handleWebhook(mockRequest)).rejects.toThrow(
        BadRequestException,
      );
    });
  });
});
