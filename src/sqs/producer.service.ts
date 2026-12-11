import { Injectable } from '@nestjs/common';
import { SqsService } from '@ssut/nestjs-sqs';
import { randomUUID } from 'crypto';

@Injectable()
export class ProducerService {
  constructor(private readonly sqsService: SqsService) {}

  async sendMessage(payload: Record<string, unknown>): Promise<void> {
    await this.sqsService.send('test-queue', {
      id: randomUUID(),
      body: payload,
    });
  }
}
