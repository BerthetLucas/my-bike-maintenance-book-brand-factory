import { Brand } from 'src/domain/brand.model';
import { BrandRepository } from '../brand.repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GetBrandsUseCase {
  constructor(private readonly brandRepository: BrandRepository) {}

  async execute(): Promise<Brand[]> {
    const brands = await this.brandRepository.findAll();

    return brands;
  }
}
