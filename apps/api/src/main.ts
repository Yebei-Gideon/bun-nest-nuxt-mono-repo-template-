import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const logger = new Logger('Main');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Extract the ConfigService instance from the app context
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3001;

  await app.listen(port);

  // Return port
  return port;
}

bootstrap()
  .then((port) => logger.log(`API is running on http://localhost:${port}`))
  .catch((error) => logger.error('Failed to start API', error));
