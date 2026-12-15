import { Injectable } from '@nestjs/common';
import { BrandRepository } from '../brand.repository';
import { ProducerService } from 'src/sqs/producer.service';

@Injectable()
export class DeleteBrandUseCase {
  constructor(
    private readonly brandRepository: BrandRepository,
    private readonly producerService: ProducerService,
  ) {}
  async execute(brandId: string): Promise<void> {
    await this.brandRepository.delete(brandId);

    await this.producerService.sendMessage({
      type: 'brand.deleted',
      data: { id: brandId },
    });
  }
}
