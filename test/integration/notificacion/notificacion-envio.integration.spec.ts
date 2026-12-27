import request from 'supertest'
import { CanalEnvio } from '../../../src/envio/domain/enums/canal-envio.enum.js'
import { EstadoEnvio } from '../../../src/envio/domain/enums/estado-envio.enum.js'
import { EnvioEntity } from '../../../src/envio/infrastructure/typeorm/envio.entity.js'
import { RespuestaEnvioDto } from '../../../src/envio/infrastructure/http/dto/respuesta-envio.dto.js'
import { NotificacionEntity } from '../../../src/notificacion/infrastructure/typeorm/notificacion.entity.js'
import { UsuarioEntity } from '../../../src/usuario/infrastructure/typeorm/usuario.entity.js'
import {
    cleanDatabase,
    createTestApp,
    TestContext,
} from '../../helpers/test-app.js'

describe('Envíos de una notificación (integración)', () => {
    let contextoApp: TestContext
    let idUsuario: number
    const http = () => request(contextoApp.app.getHttpServer())
    const envios = () => contextoApp.dataSource.getRepository(EnvioEntity)
    const email = { canal: CanalEnvio.EMAIL, destinatario: 'dest@test.com' }
    const sms = {
        canal: CanalEnvio.SMS,
        destinatario: 'Ana',
        numero: '+5491112345678',
    }

    const crearNotificacion = async (
        titulo = 'Título',
        contenido = 'Contenido'
    ) => {
        const { id } = await contextoApp.dataSource
            .getRepository(NotificacionEntity)
            .save({ titulo, contenido, creadoPor: { id: idUsuario } })
        return id
    }
    const enviar = (id: number, datos: object) =>
        http().post(`/notificaciones/${id}/envios`).send(datos)

    beforeAll(async () => {
        contextoApp = await createTestApp()
    })

    beforeEach(async () => {
        await cleanDatabase(contextoApp.dataSource)
        const usuario = await contextoApp.dataSource
            .getRepository(UsuarioEntity)
            .save({
                email: 'autor@test.com',
                nombre: 'Autor',
                password: 'password123',
                isActive: true,
            })
        idUsuario = usuario.id
    })

    afterAll(async () => {
        await cleanDatabase(contextoApp.dataSource)
        await contextoApp.app.close()
    })

    describe('POST /notificaciones/:id/envios', () => {
        it.each([
            [email, 'Título\n\nContenido', null],
            [sms, 'Contenido', sms.numero],
            [
                {
                    canal: CanalEnvio.NOTIFICACION_INTERNA,
                    destinatario: 'autor@test.com',
                },
                'Título\n\nContenido',
                null,
            ],
        ])('guarda el envío de %o (201)', async (datos, mensaje, numero) => {
            const id = await crearNotificacion()

            await enviar(id, datos).expect(201)

            expect(await envios().find()).toEqual([
                expect.objectContaining({
                    idNotificacion: id,
                    canal: datos.canal,
                    remitente: 'autor@test.com',
                    estado: EstadoEnvio.ENVIADO,
                    mensaje,
                    numero,
                }),
            ])
        })

        it.each([
            ['un SMS de más de 160 caracteres', 'a'.repeat(161), sms],
            ['un número inválido', 'Contenido', { ...sms, numero: '12' }],
        ])('responde 400 con %s', async (_caso, contenido, datos) => {
            const id = await crearNotificacion('Título', contenido)

            await enviar(id, datos).expect(400)

            expect(await envios().count()).toBe(0)
        })

        it('responde 404 si la notificación no existe', async () => {
            await enviar(999, email).expect(404)

            expect(await envios().count()).toBe(0)
        })
    })

    describe('GET /notificaciones/:id/envios', () => {
        it('devuelve solo los envíos de esa notificación', async () => {
            const propia = await crearNotificacion()
            const ajena = await crearNotificacion()
            await enviar(propia, email).expect(201)
            await enviar(propia, sms).expect(201)
            await enviar(ajena, email).expect(201)

            const { body } = await http()
                .get(`/notificaciones/${propia}/envios`)
                .expect(200)

            const recibidos = body as RespuestaEnvioDto[]
            expect(recibidos.map((e) => [e.idNotificacion, e.canal])).toEqual([
                [propia, CanalEnvio.EMAIL],
                [propia, CanalEnvio.SMS],
            ])

            const detalle = await http()
                .get(`/notificaciones/${propia}`)
                .expect(200)
            expect(detalle.body).toHaveProperty('envios', recibidos)
        })
    })

    describe('DELETE /notificaciones/:id', () => {
        it('borra también sus envíos y no los de otras (204)', async () => {
            const borrada = await crearNotificacion()
            const otra = await crearNotificacion()
            await enviar(borrada, email).expect(201)
            await enviar(otra, email).expect(201)

            await http().delete(`/notificaciones/${borrada}`).expect(204)

            const restantes = await envios().find()
            expect(restantes.map((e) => e.idNotificacion)).toEqual([otra])
        })
    })

    describe('/envios', () => {
        it('permite consultar los envíos', async () => {
            const id = await crearNotificacion()
            await enviar(id, email).expect(201)
            const [envio] = await envios().find()

            const lista = await http().get('/envios').expect(200)
            expect(lista.body).toHaveLength(1)

            const uno = await http().get(`/envios/${envio.id}`).expect(200)
            expect(uno.body).toMatchObject({
                id: envio.id,
                idNotificacion: id,
                canal: CanalEnvio.EMAIL,
            })
        })

        it('no permite crear, modificar ni borrar (404)', async () => {
            const id = await crearNotificacion()
            await enviar(id, email).expect(201)
            const [envio] = await envios().find()

            await http().post('/envios').send({}).expect(404)
            await http().put(`/envios/${envio.id}`).send({}).expect(404)
            await http().patch(`/envios/${envio.id}`).send({}).expect(404)
            await http().delete(`/envios/${envio.id}`).expect(404)

            expect(await envios().count()).toBe(1)
        })
    })

    it('la base rechaza un envío sin notificación', async () => {
        await expect(
            envios().insert({
                canal: CanalEnvio.EMAIL,
                remitente: 'autor@test.com',
                destinatario: 'dest@test.com',
                mensaje: 'Hola',
            })
        ).rejects.toThrow('id_notificacion')
    })
})
