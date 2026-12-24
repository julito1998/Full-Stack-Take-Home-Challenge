import { INestApplication } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'

/** Registra la documentación de Swagger en /api (JSON en /swagger/json). */
export function configurarSwagger(app: INestApplication): void {
    const configSwagger = new DocumentBuilder()
        .setTitle('Take home challenge API')
        .setDescription('The Take home challenge API description')
        .setVersion('1.0')
        .addTag('Take home challenge')
        .build()
    const documentFactory = () => SwaggerModule.createDocument(app, configSwagger)
    SwaggerModule.setup('api', app, documentFactory, {
        jsonDocumentUrl: 'swagger/json',
    })
}
