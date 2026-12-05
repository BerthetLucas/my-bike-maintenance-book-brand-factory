import { Module } from '@nestjs/common';
import { BrandRepository } from './brand.repository';
import { GetBrandByIdController } from './controllers/get-brand-by-id.controller';
import { DrizzleBrandMapper } from './mappers/drizzle-brand.mapper';
import { GetBrandByIdUseCase } from './use-cases/get-brand-by-id.use-case';
import { GetBrandsUseCase } from './use-cases/get-brands.use-case';
import { GetBrandsController } from './controllers/get-brands.controller';

@Module({
  controllers: [GetBrandByIdController, GetBrandsController],
  providers: [
    BrandRepository,
    DrizzleBrandMapper,
    GetBrandByIdUseCase,
    GetBrandsUseCase,
  ],
})
export class BrandModule {}
