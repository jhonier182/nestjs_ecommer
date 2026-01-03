import { NestFactory } from '@nestjs/core';
import { MediaModule } from './media.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'media';
  const logger = new Logger('mediaBootstrap');
  const rmqUrl = process.env.RMQ_URL?? 'amqp://localhost:5672';
  const queue = process.env.MEDIA_QUEUE ?? 'media_queue';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(MediaModule, {
    transport: Transport.RMQ,
    options: {
      urls: [rmqUrl],
      queue,
      durable:true,
    },
  });
  app.enableShutdownHooks();
  await app.listen().then(() => {
    logger.log(`Media is running on listening on ${queue} via ${rmqUrl}`);
  });
}
bootstrap();
