import { Controller, Get } from '@nestjs/common';
import { BrandResponseDto } from '../dto/brand-response.dto';

import { BrandDtoMapper } from '../mappers/brand-dto.mapper';
import { GetBrandsUseCase } from '../use-cases/get-brands.use-case';

@Controller('brands')
export class GetBrandsController {
  constructor(
    private readonly usecase: GetBrandsUseCase,
    private readonly mapper: BrandDtoMapper,
  ) {}

  @Get()
  async getBrands(): Promise<BrandResponseDto[]> {
    const brands = await this.usecase.execute();

    return brands.map((brand) => this.mapper.toDto(brand));
  }
}
