import { Module } from '@nestjs/common';
import { SqsModule } from '@ssut/nestjs-sqs';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProducerService } from './producer.service';

@Module({
  imports: [
    SqsModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        producers: [
          {
            name: 'test-queue',
            queueUrl: configService.getOrThrow<string>('SQS_QUEUE_URL'),
            region: configService.getOrThrow<string>('AWS_REGION'),
          },
        ],
      }),
    }),
  ],
  providers: [ProducerService],
  exports: [ProducerService],
})
export class ProducerModule {}
