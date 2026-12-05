import { Controller, Get, Param } from '@nestjs/common';
import { GetBrandByIdUseCase } from '../use-cases/get-brand-by-id.use-case';
import { BrandResponseDto } from '../dto/brand-response.dto';
import { BrandRequestDto } from '../dto/brand-request.dto';
import { BrandDtoMapper } from '../mappers/brand-dto.mapper';

@Controller('brands')
export class GetBrandByIdController {
  constructor(
    private readonly usecase: GetBrandByIdUseCase,
    private readonly mapper: BrandDtoMapper,
  ) {}

  @Get(':id')
  async getBrandById(
    @Param('id') { id }: BrandRequestDto,
  ): Promise<BrandResponseDto> {
    const brand = await this.usecase.execute(id);

    return this.mapper.toDto(brand);
  }
}
