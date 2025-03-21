import { NestFactory } from '@nestjs/core';
import { AppModule } from '../../src/app.module';
import { ExchangeRateService } from '../../src/services/exchange-rate/services/echange-rate.service';
import { RefreshRates } from '../../src/entity-modules/rates/jobs/RefreshRates';

const run = async () => {
  const app = await NestFactory.create(AppModule);
  try {

    const refreshRates: RefreshRates = await app.resolve(
      RefreshRates,
      )

    const rates = await refreshRates.execute()

    console.log(rates)
  } catch (error) {
    console.error('Error fetching or saving exchange rates:', error);
  } finally {
    await app.close();
  }
};

run()
  .catch((error) => console.error('Error running the script:', error))
  .then(() => console.log('DONE'));