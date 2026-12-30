# Full Stack Take Home Challenge

API REST para crear notificaciones y enviarlas por email, SMS o como notificación interna. Cada usuario inicia sesión y administra sus propias notificaciones.

## Funcionalidades

- **Usuarios:** alta, consulta, modificación y baja.
- **Sesión:** registro, login, renovación y logout, con JWT y refresh tokens en cookies `HttpOnly`.
- **Notificaciones:** alta, consulta, modificación y baja. Solo quien creó una notificación puede modificarla, borrarla o enviarla.
- **Envíos:** por `EMAIL`, `SMS` o `NOTIFICACION_INTERNA`. Cada canal valida sus propios datos y guarda el envío con su estado.

> El email y el SMS están simulados: se escriben en el log, no se entregan.

## Autor

**Julian Zabala**

- Portfolio: _pendiente_
- LinkedIn: _pendiente_
- GitHub: [julito1998](https://github.com/julito1998)

## Badges

Pendiente: el estado del build y la cobertura de los tests necesitan una integración continua. Ver [Áreas de mejora](#áreas-de-mejora).

## Tabla de contenido

- [Tecnologías](#tecnologías)
- [Rutas](#rutas)
- [Prerrequisitos](#prerrequisitos)
- [Cómo correr la app](#cómo-correr-la-app)
- [Precarga de datos](#precarga-de-datos)
- [Cómo correr los tests](#cómo-correr-los-tests)
- [Pre-commit hooks](#pre-commit-hooks)
- [Estándares aplicados](#estándares-aplicados)
- [Deployment](#deployment)
- [Áreas de mejora](#áreas-de-mejora)

## Tecnologías

| Área | Tecnología |
|---|---|
| Lenguaje | TypeScript 6 |
| Framework | NestJS 12 |
| Base de datos | PostgreSQL 19, con TypeORM |
| Tests | Jest y Supertest |
| Documentación | Swagger |
| Containers | Docker y Docker Compose (solo la base de datos) |
| Deployment | Pendiente |

## Rutas

| Qué | URL |
|---|---|
| API | `http://localhost:3000` |
| Swagger | `http://localhost:3000/api` |
| Swagger en JSON | `http://localhost:3000/swagger/json` |

### Endpoints

Todas las rutas necesitan una sesión, salvo las marcadas como públicas. "Solo el dueño" significa que el recurso tiene que ser del usuario de la sesión.

| Método | Ruta | Acceso |
|---|---|---|
| `POST` | `/auth/sign-up` | Pública |
| `POST` | `/auth/login` | Pública |
| `POST` | `/auth/refresh` | Pública (usa la cookie de renovación) |
| `POST` | `/auth/logout` | Pública |
| `GET` | `/auth/me` | Con sesión |
| `GET` | `/usuarios`, `/usuarios/:id` | Con sesión |
| `POST` | `/usuarios` | Con sesión |
| `PUT`, `PATCH`, `DELETE` | `/usuarios/:id` | Solo el dueño |
| `GET` | `/notificaciones`, `/notificaciones/:id` | Con sesión |
| `POST` | `/notificaciones` | Con sesión |
| `PUT`, `PATCH`, `DELETE` | `/notificaciones/:id` | Solo el dueño |
| `GET` | `/notificaciones/:id/envios` | Con sesión |
| `POST` | `/notificaciones/:id/envios` | Solo el dueño |
| `GET` | `/envios`, `/envios/:id` | Con sesión |

## Prerrequisitos

- Node.js 24 (la versión con la que se desarrolla) y npm.
- Docker y Docker Compose.
- Bash para usar los scripts. En Windows sirve Git Bash.
- Estos puertos libres:

| Puerto | Uso |
|---|---|
| `3000` | API |
| `5432` | Base de datos de desarrollo |
| `5433` | Base de datos de los tests |

### Variables de entorno

Crear un archivo `.env` en la raíz:

```env
NODE_ENV=development
PORT=3000

POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=db_challenge
POSTGRES_SERVER=localhost
POSTGRES_PORT=5432

# Al menos 32 caracteres
JWT_SECRET=
```

Para generar `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Si falta una variable o es inválida, la API no arranca e indica cuál es. Las opcionales, como la duración de la sesión, están en [src/config.ts](src/config.ts).

## Cómo correr la app

### Con el script

```bash
bash scripts/dev.sh
```

Instala las dependencias si faltan, levanta la base de datos, aplica las migraciones y arranca la API en modo desarrollo.

### Paso a paso

```bash
npm install
docker compose up -d
npm run migration:run
npm run start:dev
```

### Cómo probarla

1. Abrir Swagger en `http://localhost:3000/api`.
2. Crear una cuenta con `POST /auth/sign-up`. La sesión queda iniciada en las cookies del navegador.
3. Probar cualquier otra ruta desde la misma página. El botón **Authorize** no hace falta.

### Cómo frenarla

1. `Ctrl + C` en la terminal de la API.
2. `docker compose down` para frenar la base de datos. Los datos se conservan; para borrarlos también, `docker compose down -v`.

## Precarga de datos

Para cargar datos de ejemplo en la base de desarrollo, con la base levantada y las migraciones aplicadas:

```bash
npm run seed
```

Crea tres usuarios, todos con la contraseña `password123`:

| Email | Notificaciones | Envíos |
|---|---|---|
| `ana@example.com` | Bienvenida, Mantenimiento programado | Email y SMS de la bienvenida |
| `bruno@example.com` | Reunión de equipo | Notificación interna a Ana |
| `carla@example.com` | Ninguna | Ninguno |

Para probar, iniciar sesión con `POST /auth/login`. Carla sirve para comprobar que no se pueden modificar las notificaciones de otro usuario.

El script ([src/seed.ts](src/seed.ts)) usa los mismos servicios que la API, así que las contraseñas quedan hasheadas y cada envío pasa por las validaciones de su canal. No corre con `NODE_ENV=production`.

Se puede correr varias veces: los usuarios que ya existen se saltean, sin cambiar sus datos. Para volver a cargar todo desde cero (**borra la base de desarrollo**):

```bash
docker compose down -v
docker compose up -d
npm run migration:run
npm run seed
```

## Cómo correr los tests

Los tests de integración usan una base de datos propia, que se vacía en cada corrida.

1. Crear un archivo `.env.test` con las mismas variables que `.env` y estos cambios:

    ```env
    NODE_ENV=test
    POSTGRES_DB=db_challenge_test
    POSTGRES_PORT=5433
    ```

    El nombre de la base tiene que terminar en `_test`; si no, los tests no corren.

2. Levantar la base de test:

    ```bash
    bash scripts/test.sh
    ```

3. Correr los tests, que aplican las migraciones solos:

    ```bash
    npm test
    ```

| Comando | Qué hace |
|---|---|
| `npm test` | Corre todos los tests |
| `npm run test:watch` | Los vuelve a correr con cada cambio |
| `npm run test:cov` | Genera el reporte de cobertura en `test/coverage` |

Para frenar la base de test: `docker compose --env-file .env.test -f docker-compose.test.yml down`.

## Pre-commit hooks

Pendiente: todavía no hay hooks configurados. Mientras tanto, antes de cada commit:

```bash
npm run format
npm run lint
npm test
```

## Estándares aplicados

- **Arquitectura hexagonal:** cada módulo se divide en `domain`, `application` e `infrastructure`, y las dependencias apuntan hacia el dominio. ESLint (`eslint-plugin-boundaries`) falla si un import rompe esa regla.
- **Patrón Strategy:** cada canal de envío es una estrategia con sus propias validaciones.
- **Validación:** los datos de entrada se validan con `class-validator`, y todos los errores tienen el mismo formato.
- **Migraciones:** los cambios del esquema se versionan con TypeORM.
- **Estilo de código:** ESLint y Prettier.

## Deployment

Pendiente: la API todavía no está desplegada.

## Áreas de mejora

- **Integración continua:** correr lint, build y tests en cada push, publicar los badges y no permitir un deploy si fallan los tests.
- **Deployment:** desplegar la API y verificar que quede funcionando.
- **Pre-commit hooks:** automatizar formato y lint.
- **Envíos reales:** reemplazar los servicios simulados de email y SMS por proveedores.
- **Renovaciones de sesión simultáneas:** detallada a continuación.

### Deuda técnica: renovaciones de sesión simultáneas

**Problema.** Cada refresh token sirve una sola vez. Si llegan dos `POST /auth/refresh` con el mismo token (dos pestañas, o varias peticiones que reciben 401 juntas), hay una race condition: la primera lo gasta y la segunda parece un robo. La API revoca la sesión completa y el usuario tiene que volver a iniciar sesión.

**Solución en el frontend: evitar los refresh repetidos**

1. **Dentro de una pestaña, compartir la promesa.** Ante un 401, si ya hay un refresh en curso (`refreshPromise`), se espera ese mismo. Si no, se crea y se limpia al terminar, con `.finally()`.
2. **Entre pestañas, usar un lock.** El refresh se hace dentro de `navigator.locks.request('refresh_lock', ...)`, así una pestaña espera a la otra.
3. **Dentro del lock, comprobar si ya se renovó.** Se lee `lastRefreshAt` de `localStorage`:
    - Si pasaron menos de 5 segundos, otra pestaña ya renovó las cookies: no se llama a la API.
    - Si no, se llama a `POST /auth/refresh` y, solo si sale bien, se guarda `Date.now()`.

Después se reintenta la petición que recibió el 401.

**Solución en el backend: ventana de tolerancia de 10 segundos**

1. Al renovar con `refresh_token_1`, se guarda el par nuevo (`access_token_2` y `refresh_token_2`) asociado al hash de `refresh_token_1`, en Redis o en la base de datos, con un TTL de 10 segundos.
2. Si `refresh_token_1` vuelve a llegar dentro de esa ventana, se devuelve ese mismo par y no se revoca la sesión.
3. Si llega después, se considera un ataque de repetición y se revoca toda la sesión, como hoy.

A tener en cuenta al implementarlo:

- **Peticiones exactamente simultáneas:** la segunda puede llegar antes de que el par esté guardado. Hace falta un lock por token (por ejemplo, `SET NX` en Redis) para que espere el resultado de la primera.
- **Tokens guardados:** hoy la base solo guarda hashes, pero la ventana necesita los tokens reales. Conviene cifrarlos.
- **Logout:** al cerrar sesión hay que borrar también el par guardado.
- **Costo de seguridad:** un token robado que se use dentro de esos 10 segundos no se detecta.
- **Dónde va:** en `SesionService.renovar()`, antes de llamar a `TokenService`, que no tiene una opción para tolerar el reuso.

Las dos soluciones se complementan: el frontend evita la mayoría de los casos y el backend cubre el resto, como un reintento porque se perdió la respuesta.
