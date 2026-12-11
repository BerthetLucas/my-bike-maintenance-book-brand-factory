import { Module } from '@nestjs/common';
import { BrandRepository } from './brand.repository';
import { GetBrandByIdController } from './controllers/get-brand-by-id.controller';
import { DrizzleBrandMapper } from './mappers/drizzle-brand.mapper';
import { GetBrandByIdUseCase } from './use-cases/get-brand-by-id.use-case';
import { GetBrandsUseCase } from './use-cases/get-brands.use-case';
import { GetBrandsController } from './controllers/get-brands.controller';
import { BrandDtoMapper } from './mappers/brand-dto.mapper';
import { CreateBrandUseCase } from './use-cases/create-brand.use-case';
import { NewBrandMapper } from './mappers/new-brand-mapper';
import { CreateBrandController } from './controllers/create-brand.controller';
import { DeleteBrandController } from './controllers/delete-brand.controller';
import { DeleteBrandUseCase } from './use-cases/delete-brand.use-case';
import { ProducerModule } from 'src/sqs/producer.module';

@Module({
  imports: [ProducerModule],
  controllers: [
    GetBrandByIdController,
    GetBrandsController,
    CreateBrandController,
    DeleteBrandController,
  ],
  providers: [
    BrandRepository,
    DrizzleBrandMapper,
    GetBrandByIdUseCase,
    GetBrandsUseCase,
    BrandDtoMapper,
    NewBrandMapper,
    CreateBrandUseCase,
    DeleteBrandUseCase,
  ],
})
export class BrandModule {}
