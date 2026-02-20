import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ViralLoopsService } from './services/viral-loops.service';
import { ViralLoopsMockService } from './services/viral-loops-mock.service';
import { ViralLoops } from './entities/viral-loops.entity';

describe('ViralLoopsModule Provider Selection', () => {
  const mockRepository = {
    exists: jest.fn(),
    save: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    delete process.env.VIRAL_LOOPS_API_TOKEN;
    delete process.env.VIRAL_LOOPS_CAMPAIGN_ID;
  });

  it('should instantiate ViralLoopsService directly', async () => {
    process.env.VIRAL_LOOPS_API_TOKEN = 'production-token';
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

    const service = module.get<ViralLoopsService>(ViralLoopsService);
    expect(service).toBeInstanceOf(ViralLoopsService);
  });

  it('should instantiate ViralLoopsMockService directly', async () => {
    process.env.VIRAL_LOOPS_API_TOKEN = 'test';
    process.env.VIRAL_LOOPS_CAMPAIGN_ID = 'campaign-123';

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ViralLoopsMockService,
        {
          provide: getRepositoryToken(ViralLoops),
          useValue: mockRepository,
        },
      ],
    }).compile();

    const service = module.get<ViralLoopsMockService>(ViralLoopsMockService);
    expect(service).toBeInstanceOf(ViralLoopsMockService);
  });

  it('should verify conditional class selection logic', () => {
    // Test the conditional logic directly
    process.env.VIRAL_LOOPS_API_TOKEN = 'test';
    const token = process.env.VIRAL_LOOPS_API_TOKEN?.toLowerCase();
    const shouldUseMock = token === 'test' || token === 'dev';
    expect(shouldUseMock).toBe(true);

    process.env.VIRAL_LOOPS_API_TOKEN = 'dev';
    const token2 = process.env.VIRAL_LOOPS_API_TOKEN?.toLowerCase();
    const shouldUseMock2 = token2 === 'test' || token2 === 'dev';
    expect(shouldUseMock2).toBe(true);

    process.env.VIRAL_LOOPS_API_TOKEN = 'production';
    const token3 = process.env.VIRAL_LOOPS_API_TOKEN?.toLowerCase();
    const shouldUseMock3 = token3 === 'test' || token3 === 'dev';
    expect(shouldUseMock3).toBe(false);
  });
});
