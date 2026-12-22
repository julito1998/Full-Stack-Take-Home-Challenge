import request from 'supertest'
import { UsuarioEntity } from '../../../src/usuario/infrastructure/typeorm/usuario.entity.js'
import { RespuestaUsuarioDto } from '../../../src/usuario/infrastructure/http/dto/respuesta-usuario.dto.js'
import {
    cleanDatabase,
    createTestApp,
    TestContext,
} from '../../helpers/test-app.js'

describe('Usuario (integración)', () => {
    let contextoApp: TestContext
    const http = () => request(contextoApp.app.getHttpServer())
    const valido = (email: string) => ({
        email,
        nombre: 'Juan Perez',
        password: 'password123',
    })
    const usuarios = () => contextoApp.dataSource.getRepository(UsuarioEntity)

    beforeAll(async () => {
        contextoApp = await createTestApp()
        await cleanDatabase(contextoApp.dataSource)
    })

    afterEach(async () => {
        await cleanDatabase(contextoApp.dataSource)
    })

    afterAll(async () => {
        await contextoApp.app.close()
    })

    describe('POST /usuarios', () => {
        it('crea el usuario (201)', async () => {
            await http()
                .post('/usuarios')
                .send(valido('crear@test.com'))
                .expect(201)

            const guardado = await usuarios().findOneBy({
                email: 'crear@test.com',
            })
            expect(guardado).not.toBeNull()
        })

        it('guarda el email sin espacios y en minúsculas', async () => {
            await http()
                .post('/usuarios')
                .send(valido('  Juan.Perez@Test.COM '))
                .expect(201)

            const guardado = await usuarios().findOneBy({
                email: 'juan.perez@test.com',
            })
            expect(guardado).not.toBeNull()
        })

        it('responde 409 con un email repetido', async () => {
            await http()
                .post('/usuarios')
                .send(valido('repetido@test.com'))
                .expect(201)

            const res = await http()
                .post('/usuarios')
                .send(valido('repetido@test.com'))
                .expect(409)
            expect(res.body).toEqual({
                message: ['El email ya está registrado'],
                error: 'Conflict',
                statusCode: 409,
                errores: [
                    {
                        campo: 'email',
                        mensajes: ['El email ya está registrado'],
                    },
                ],
            })
        })

        it('responde 409 con el mismo email en otras mayúsculas', async () => {
            await http()
                .post('/usuarios')
                .send(valido('repetido@test.com'))
                .expect(201)

            await http()
                .post('/usuarios')
                .send(valido('Repetido@TEST.com'))
                .expect(409)
        })

        it('crea un solo usuario con dos altas simultáneas del mismo email', async () => {
            const respuestas = await Promise.all([
                http().post('/usuarios').send(valido('carrera@test.com')),
                http().post('/usuarios').send(valido('carrera@test.com')),
            ])

            expect(respuestas.map((r) => r.status).sort()).toEqual([201, 409])
            const cantidad = await usuarios().countBy({
                email: 'carrera@test.com',
            })
            expect(cantidad).toBe(1)
        })

        it('responde 400 con message como array y el error por campo', async () => {
            const res = await http()
                .post('/usuarios')
                .send({ email: 'a@test.com', nombre: 'Juan', password: '123' })
                .expect(400)

            expect(res.body).toEqual({
                message: [expect.stringContaining('password')],
                error: 'Bad Request',
                statusCode: 400,
                errores: [
                    {
                        campo: 'password',
                        mensajes: [expect.stringContaining('password')],
                    },
                ],
            })
        })

        it.each([
            [
                'email inválido',
                {
                    email: 'no-es-un-email',
                    nombre: 'Juan',
                    password: 'password123',
                },
            ],
            [
                'email que no es string',
                { email: 123, nombre: 'Juan', password: 'password123' },
            ],
            [
                'password muy corta',
                { email: 'a@test.com', nombre: 'Juan', password: '123' },
            ],
            [
                'password muy larga',
                {
                    email: 'a@test.com',
                    nombre: 'Juan',
                    password: 'x'.repeat(51),
                },
            ],
            [
                'nombre muy largo',
                {
                    email: 'a@test.com',
                    nombre: 'x'.repeat(101),
                    password: 'password123',
                },
            ],
            [
                'falta el nombre',
                { email: 'a@test.com', password: 'password123' },
            ],
            ['falta el email', { nombre: 'Juan', password: 'password123' }],
        ])('responde 400 con %s', async (_caso, body) => {
            await http().post('/usuarios').send(body).expect(400)
        })
    })

    describe('GET /usuarios', () => {
        it('lista los usuarios ordenados por id', async () => {
            for (const n of [1, 2, 3]) {
                await http()
                    .post('/usuarios')
                    .send(valido(`lista${n}@test.com`))
                    .expect(201)
            }

            const res = await http().get('/usuarios').expect(200)

            const emails = (res.body as RespuestaUsuarioDto[]).map(
                (u) => u.email
            )
            expect(emails).toEqual([
                'lista1@test.com',
                'lista2@test.com',
                'lista3@test.com',
            ])
        })

        it('devuelve solo los campos del DTO de respuesta (sin password)', async () => {
            await http()
                .post('/usuarios')
                .send(valido('dto@test.com'))
                .expect(201)

            const res = await http().get('/usuarios').expect(200)

            expect((res.body as RespuestaUsuarioDto[])[0]).toEqual({
                id: expect.any(Number) as number,
                email: 'dto@test.com',
                nombre: 'Juan Perez',
                isActive: true,
                notificaciones: [],
            })
        })

        it('respeta page y limit', async () => {
            for (const n of [1, 2, 3]) {
                await http()
                    .post('/usuarios')
                    .send(valido(`pagina${n}@test.com`))
                    .expect(201)
            }

            const res = await http().get('/usuarios?page=2&limit=2').expect(200)

            const emails = (res.body as RespuestaUsuarioDto[]).map(
                (u) => u.email
            )
            expect(emails).toEqual(['pagina3@test.com'])
        })

        it.each([
            ['page=0', '?page=0'],
            ['page no numérico', '?page=abc'],
            ['limit mayor al máximo', '?limit=101'],
            ['query desconocido', '?orden=desc'],
        ])('responde 400 con %s', async (_caso, query) => {
            await http().get(`/usuarios${query}`).expect(400)
        })
    })

    describe('GET /usuarios/:id', () => {
        it('devuelve el usuario', async () => {
            await http()
                .post('/usuarios')
                .send(valido('detalle@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            const res = await http().get(`/usuarios/${id}`).expect(200)

            expect(res.body).toEqual({
                id,
                email: 'detalle@test.com',
                nombre: 'Juan Perez',
                isActive: true,
                notificaciones: [],
            })
        })

        it('responde 404 si no existe', async () => {
            const res = await http().get('/usuarios/999999').expect(404)
            expect(res.body).toEqual({
                message: ['Usuario no encontrado'],
                error: 'Not Found',
                statusCode: 404,
                errores: [],
            })
        })

        it.each(['abc', '0', '-1', '1.5'])(
            'responde 400 con id "%s"',
            async (id) => {
                await http().get(`/usuarios/${id}`).expect(400)
            }
        )
    })

    describe('PUT /usuarios/:id', () => {
        it('reemplaza nombre y password (204) y deja el email igual', async () => {
            await http()
                .post('/usuarios')
                .send(valido('igual@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            await http()
                .put(`/usuarios/${id}`)
                .send({ nombre: 'Nombre nuevo', password: 'otraPassword1' })
                .expect(204)

            const res = await http().get(`/usuarios/${id}`).expect(200)
            expect((res.body as RespuestaUsuarioDto).email).toBe(
                'igual@test.com'
            )
            const guardado = await usuarios().findOneByOrFail({ id })
            expect(guardado.nombre).toBe('Nombre nuevo')
            expect(guardado.password).not.toBe('password123')
        })

        it('responde 404 si el usuario no existe', async () => {
            await http()
                .put('/usuarios/999999')
                .send({ nombre: 'Juan', password: 'password123' })
                .expect(404)
        })

        it.each([
            [
                'email (no se puede modificar)',
                {
                    email: 'otro@test.com',
                    nombre: 'Juan',
                    password: 'password123',
                },
            ],
            ['password muy corta', { nombre: 'Juan', password: '123' }],
            [
                'password muy larga',
                { nombre: 'Juan', password: 'x'.repeat(51) },
            ],
            ['falta el password', { nombre: 'Juan' }],
            ['falta el nombre', { password: 'password123' }],
        ])('responde 400 con %s', async (_caso, body) => {
            await http()
                .post('/usuarios')
                .send(valido('put@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            await http().put(`/usuarios/${id}`).send(body).expect(400)
        })

        it('no modifica nada si se intenta enviar el email y responde 400', async () => {
            await http()
                .post('/usuarios')
                .send(valido('fijo@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            await http()
                .put(`/usuarios/${id}`)
                .send({
                    email: 'otro@test.com',
                    nombre: 'Juan',
                    password: 'otraPassword1',
                })
                .expect(400)

            const guardado = await usuarios().findOneByOrFail({ id })
            expect(guardado.email).toBe('fijo@test.com')
            expect(guardado.password).toBe('password123')
        })

        it('responde 400 con un id inválido', async () => {
            await http()
                .put('/usuarios/abc')
                .send({ nombre: 'Juan', password: 'password123' })
                .expect(400)
        })
    })

    describe('PATCH /usuarios/:id', () => {
        it('actualiza el password (204) y deja el email igual', async () => {
            await http()
                .post('/usuarios')
                .send(valido('igual@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            await http()
                .patch(`/usuarios/${id}`)
                .send({ password: 'otraPassword1' })
                .expect(204)

            const res = await http().get(`/usuarios/${id}`).expect(200)
            expect((res.body as RespuestaUsuarioDto).email).toBe(
                'igual@test.com'
            )
            const guardado = await usuarios().findOneByOrFail({ id })
            expect(guardado.password).not.toBe('password123')
        })

        it('con un body vacío no cambia nada (204)', async () => {
            await http()
                .post('/usuarios')
                .send(valido('vacio@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]
            const antes = await usuarios().findOneByOrFail({ id })

            await http().patch(`/usuarios/${id}`).send({}).expect(204)

            const despues = await usuarios().findOneByOrFail({ id })
            expect(despues).toEqual(antes)
        })

        it('responde 404 si el usuario no existe', async () => {
            await http()
                .patch('/usuarios/999999')
                .send({ password: 'password123' })
                .expect(404)
        })

        it('responde 404 con un body vacío si el usuario no existe', async () => {
            await http().patch('/usuarios/999999').send({}).expect(404)
        })

        it.each([
            ['email (no se puede modificar)', { email: 'otro@test.com' }],
            ['password muy corta', { password: '123' }],
            ['password muy larga', { password: 'x'.repeat(51) }],
        ])('responde 400 con %s', async (_caso, body) => {
            await http()
                .post('/usuarios')
                .send(valido('patch@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            await http().patch(`/usuarios/${id}`).send(body).expect(400)
        })

        it('responde 400 con un id inválido', async () => {
            await http()
                .patch('/usuarios/abc')
                .send({ password: 'password123' })
                .expect(400)
        })
    })

    describe('DELETE /usuarios/:id', () => {
        it('borra el usuario (204)', async () => {
            await http()
                .post('/usuarios')
                .send(valido('borrar@test.com'))
                .expect(201)
            const lista = await http().get('/usuarios').expect(200)
            const { id } = (lista.body as RespuestaUsuarioDto[])[0]

            await http().delete(`/usuarios/${id}`).expect(204)

            await http().get(`/usuarios/${id}`).expect(404)
        })

        it('responde 404 si el usuario no existe', async () => {
            await http().delete('/usuarios/999999').expect(404)
        })

        it('responde 400 con un id inválido', async () => {
            await http().delete('/usuarios/abc').expect(400)
        })
    })
})
