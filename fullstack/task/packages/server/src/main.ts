import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestApplication, NestFactory } from '@nestjs/core';
import { useContainer } from 'class-validator';
import { AppModule } from './app.module';
import { RefreshRates } from './entity-modules/rates/jobs/RefreshRates';

async function bootstrap() {
    const app = await NestFactory.create<NestApplication>(AppModule);

    app.useGlobalPipes(new ValidationPipe({ whitelist: false, transform: false }));

    useContainer(app.select(AppModule), { fallbackOnErrors: true });

    const refreshRates: RefreshRates = await app.resolve(
        RefreshRates,
    )
  
    await refreshRates.execute() // run the job once on init

    const configService = app.get(ConfigService);
    const port = configService.get('PORT');

    const host = '0.0.0.0';
    await app.listen(port, host);
}

bootstrap();
