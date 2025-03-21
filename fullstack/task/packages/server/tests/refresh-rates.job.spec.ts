import { Test, TestingModule } from '@nestjs/testing';
import { RefreshRates } from '../src/entity-modules/rates/jobs/RefreshRates';
import { RatesRepository } from '../src/entity-modules/rates/repositories';
import { ExchangeRateService } from '../src/services/exchange-rate/services/echange-rate.service';
import { Rate } from '../src/entities';
import { RawExchangeRate } from '../src/services/exchange-rate/interfaces';

describe('RefreshRates', () => {
  // Test fixtures
  const mockRawRates: RawExchangeRate[] = [
    {
      zeme: 'USA',
      mena: 'USD',
      kod: 'USD',
      mnozstvi: '1',
      kurz: '22.5',
    },
    {
      zeme: 'Euro',
      mena: 'EUR',
      kod: 'EUR',
      mnozstvi: '1',
      kurz: '25.0',
    },
  ];

  const expectedRates = [
    {
      country: 'USA',
      currency: 'USD',
      code: 'USD',
      amount: 1,
      rate: 22.5,
      updatedAtUtc: expect.any(Date),
    },
    {
      country: 'Euro',
      currency: 'EUR',
      code: 'EUR',
      amount: 1,
      rate: 25.0,
      updatedAtUtc: expect.any(Date),
    },
  ];

  // Test components
  let refreshRatesJob: RefreshRates;
  let mockRatesRepository: jest.Mocked<RatesRepository>;
  let mockExchangeRateService: jest.Mocked<ExchangeRateService>;
  let module: TestingModule;

  // Setup functions
  function setupMocks() {
    mockRatesRepository = {
      upsert: jest.fn().mockResolvedValue([]),
    } as unknown as jest.Mocked<RatesRepository>;

    mockExchangeRateService = {
      updateExchangeRatesFromApi: jest.fn().mockResolvedValue(mockRawRates),
    } as unknown as jest.Mocked<ExchangeRateService>;
  }

  async function setupTestModule() {
    module = await Test.createTestingModule({
      providers: [
        RefreshRates,
        { provide: RatesRepository, useValue: mockRatesRepository },
        { provide: ExchangeRateService, useValue: mockExchangeRateService },
      ],
    }).compile();

    refreshRatesJob = module.get<RefreshRates>(RefreshRates);
  }

  // Helper functions for assertions
  function assertExpectedRates(rates: Rate[]) {
    expect(rates).toHaveLength(expectedRates.length);
    
    rates.forEach((rate, index) => {
      expect(rate).toBeInstanceOf(Rate);
      expect(rate).toEqual(expect.objectContaining({
        country: expectedRates[index].country,
        currency: expectedRates[index].currency,
        code: expectedRates[index].code,
        amount: expectedRates[index].amount,
        rate: expectedRates[index].rate,
      }));
      expect(rate.updatedAtUtc).toBeInstanceOf(Date);
    });
  }

  function verifyRepositoryWasCalledCorrectly(rates: Rate[]) {
    expect(mockRatesRepository.upsert).toHaveBeenCalledWith(rates, ['code']);
  }

  // Before each test
  beforeEach(async () => {
    setupMocks();
    await setupTestModule();
  });

  it('should be defined', () => {
    expect(refreshRatesJob).toBeDefined();
  });

  describe('execute', () => {
    it('should fetch exchange rates and save them to repository', async () => {
      // When
      const result = await refreshRatesJob.execute();

      // Then
      expect(mockExchangeRateService.updateExchangeRatesFromApi).toHaveBeenCalled();
      assertExpectedRates(result);
      verifyRepositoryWasCalledCorrectly(result);
    });
  });

  describe('mapRates', () => {
    it('should transform raw exchange rates to Rate entities', () => {
      // When
      const result = refreshRatesJob['mapRates'](mockRawRates);
      
      // Then
      assertExpectedRates(result);
    });

    it('should handle empty array of raw rates', () => {
      // When
      const result = refreshRatesJob['mapRates']([]);
      
      // Then
      expect(result).toEqual([]);
    });
  });
});