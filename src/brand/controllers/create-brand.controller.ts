import { Body, Controller, Post } from '@nestjs/common';
import { CreateBrandUseCase } from '../use-cases/create-brand.use-case';
import { NewBrandRequestDto } from '../dto/new-brand-request.dto';
import { NewBrandMapper } from '../mappers/new-brand-mapper';

@Controller('brands')
export class CreateBrandController {
  constructor(
    private readonly usecase: CreateBrandUseCase,
    private readonly mapper: NewBrandMapper,
  ) {}

  @Post()
  createBrand(@Body() brandDto: NewBrandRequestDto): Promise<void> {
    const newBrand = this.mapper.fromDto(brandDto);
    return this.usecase.execute(newBrand);
  }
}
