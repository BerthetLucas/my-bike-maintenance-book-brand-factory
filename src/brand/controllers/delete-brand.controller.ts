import { Controller, Delete, NotFoundException, Param } from '@nestjs/common';
import { DeleteBrandUseCase } from '../use-cases/delete-brand.use-case';
import { BrandRequestDto } from '../dto/brand-request.dto';
import { BrandDtoMapper } from '../mappers/brand-dto.mapper';
import { BrandNotFoundError } from 'src/domain/errors/brand-not-found.error';

@Controller('brands')
export class DeleteBrandController {
  constructor(
    private readonly deleteBrandUseCase: DeleteBrandUseCase,
    private readonly mapper: BrandDtoMapper,
  ) {}

  @Delete(':id')
  async deleteBrand(@Param() dto: BrandRequestDto): Promise<void> {
    console.log(dto);

    try {
      const idToDelete = this.mapper.fromDto(dto);

      await this.deleteBrandUseCase.execute(idToDelete);
    } catch (error) {
      if (error instanceof BrandNotFoundError) {
        throw new NotFoundException('Brand not found');
      }
      throw error;
    }
  }
}
