import { Injectable } from '@nestjs/common';
import { BrandRepository } from '../brand.repository';

@Injectable()
export class DeleteBrandUseCase {
  constructor(private readonly brandRepository: BrandRepository) {}
  async execute(brandId: string): Promise<void> {
    await this.brandRepository.delete(brandId);
  }
}
