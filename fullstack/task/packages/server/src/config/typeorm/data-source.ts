import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { typeormConfig } from './typeorm-config';
import { Rate } from '../../entities';

export const AppDataSource = new DataSource({
    ...typeormConfig,
    migrations: ['src/migrations/*.ts'],
    entities: ['dist/entities/*.entity.js', Rate],
    subscribers: [],
});
