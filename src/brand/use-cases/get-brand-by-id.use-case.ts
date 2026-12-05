import { Brand } from 'src/domain/brand.model';
import { BrandRepository } from '../brand.repository';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GetBrandByIdUseCase {
  constructor(private readonly brandRepository: BrandRepository) {}

  async execute(id: string): Promise<Brand> {
    const brand = await this.brandRepository.findById(id);

    return brand;
  }
}
