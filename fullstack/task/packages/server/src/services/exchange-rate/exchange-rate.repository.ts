import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ExchangeRate } from '../../entities';

@Injectable()
export class ExchangeRateRepository extends Repository<ExchangeRate> {}
