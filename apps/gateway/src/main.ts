 import {NestFactory} from '@nestjs/core';
 import { GatewayModule} from './gateway.module';
import { Logger} from '@nestjs/common';

 async function bootstrap() {
    process.env.PORT = process.env.GATEWAY_PORT || '3000';
    const logger = new Logger('gatewayBootstrap');
    const app = await NestFactory.create(GatewayModule);
 
    app.enableShutdownHooks();
    const  port = Number(process.env.GATEWAY_PORT?? 3000);
    await app.listen(port);
    logger.log(`Gateway is running on port ${port}`);
 }
 bootstrap();