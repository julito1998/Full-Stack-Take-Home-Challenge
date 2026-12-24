import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { config } from './config.js'
import { AppModule } from './app.module.js'
import { configurarSwagger } from './common/infrastructure/swagger/configurar-swagger.js'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)

    configurarSwagger(app)

    await app.listen(config.port)
}
await bootstrap()
