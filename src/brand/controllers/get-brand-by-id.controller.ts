import { Controller, Get, NotFoundException, Param } from '@nestjs/common';
import { GetBrandByIdUseCase } from '../use-cases/get-brand-by-id.use-case';
import { BrandResponseDto } from '../dto/brand-response.dto';
import { BrandRequestDto } from '../dto/brand-request.dto';
import { BrandDtoMapper } from '../mappers/brand-dto.mapper';
import { BrandNotFoundError } from 'src/domain/errors/brand-not-found.error';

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
    try {
      const brand = await this.usecase.execute(id);
      return this.mapper.toDto(brand);
    } catch (error) {
      if (error instanceof BrandNotFoundError) {
        throw new NotFoundException(`Brand with id ${id} not found`);
      }
      throw error;
    }
  }
}
