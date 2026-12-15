import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { config as appConfig } from './config.js'
import { AppModule } from './app.module.js'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)

    const config = new DocumentBuilder()
        .setTitle('Take home challenge API')
        .setDescription('The Take home challenge API description')
        .setVersion('1.0')
        .addTag('Take home challenge')
        .build()
    const documentFactory = () => SwaggerModule.createDocument(app, config)
    SwaggerModule.setup('api', app, documentFactory, {
        jsonDocumentUrl: 'swagger/json',
    })

    await app.listen(appConfig.port)
}
await bootstrap()
