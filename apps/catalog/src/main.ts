import { Logger } from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { CatalogModule } from './catalog.module';

async function bootstrap() {
  process.title = 'catalog';
  const logger = new Logger('catalogBootstrap');
  const rmqUrl = process.env.RMQ_URL?? 'amqp://localhost:5672';
  const queue = process.env.CATALOG_QUEUE ?? 'catalog_queue';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(CatalogModule, {
    transport: Transport.RMQ,
    options: {
      urls: [rmqUrl],
      queue,
      durable:true,
    },
  });
  app.enableShutdownHooks();
  await app.listen().then(() => {
    logger.log(`Catalog is running on listening on ${queue} via ${rmqUrl}`);
  });
}
bootstrap();
 