import 'dotenv/config'
import 'reflect-metadata'
import { NestFactory } from '@nestjs/core'
import { AppModule } from './app.module.js'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

async function bootstrap() {
    const app = await NestFactory.create(AppModule)

    const config = new DocumentBuilder()
        .setTitle('Notification API')
        .setDescription('The Notification API description')
        .setVersion('1.0')
        .addTag('notifications')
        .build()
    const documentFactory = () => SwaggerModule.createDocument(app, config)
    SwaggerModule.setup('api', app, documentFactory, {jsonDocumentUrl: 'swagger/json'},
    )

    await app.listen(process.env.PORT ?? 3000)
}
await bootstrap()