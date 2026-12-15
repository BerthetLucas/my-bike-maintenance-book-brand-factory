import { Injectable } from '@nestjs/common';
import { NewBrand } from 'src/domain/brand.model';
import { BrandRepository } from '../brand.repository';
import { ProducerService } from 'src/sqs/producer.service';

@Injectable()
export class CreateBrandUseCase {
  constructor(
    private readonly brandRepository: BrandRepository,
    private readonly producerService: ProducerService,
  ) {}
  async execute(newBrand: NewBrand): Promise<void> {
    const brand = await this.brandRepository.create(newBrand);

    await this.producerService.sendMessage({
      type: 'brand.created',
      data: { ...brand },
    });
  }
}
