import { Injectable } from '@nestjs/common';
import { NewBrand } from 'src/domain/brand.model';
import { BrandRepository } from '../brand.repository';

@Injectable()
export class CreateBrandUseCase {
  constructor(private readonly brandRepository: BrandRepository) {}
  async execute(newBrand: NewBrand) {
    await this.brandRepository.create(newBrand);
  }
}
