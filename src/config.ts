// Única puerta de entrada a las variables de entorno.
//
// - Carga .env (o el archivo de DOTENV_CONFIG_PATH, p. ej. .env.test) una sola vez.
// - Valida todas las variables con class-validator al importar el módulo: si
//   falta o es inválida alguna, la app falla al arrancar y el error las lista todas.
// - El resto de la app importa `config` y no toca process.env ni dotenv.
import 'dotenv/config'
import 'reflect-metadata'
import { plainToInstance } from 'class-transformer'
import {
    IsEnum,
    IsInt,
    IsNotEmpty,
    Max,
    Min,
    MinLength,
    validateSync,
} from 'class-validator'

enum Environment {
    Development = 'development',
    Test = 'test',
    Production = 'production',
}

class EnvironmentVariables {
    @IsEnum(Environment)
    NODE_ENV: Environment = Environment.Development

    @IsInt()
    @Min(1)
    @Max(65535)
    PORT: number = 3000

    @IsNotEmpty()
    POSTGRES_SERVER: string

    @IsInt()
    @Min(1)
    @Max(65535)
    POSTGRES_PORT: number = 5432

    @IsNotEmpty()
    POSTGRES_USER: string

    @IsNotEmpty()
    POSTGRES_PASSWORD: string

    @IsNotEmpty()
    POSTGRES_DB: string

    @IsInt()
    @Min(1)
    @Max(60_000)
    POSTGRES_STATEMENT_TIMEOUT_MS: number = 5_000

    @IsInt()
    @Min(1)
    @Max(60_000)
    POSTGRES_CONNECT_TIMEOUT_MS: number = 3_000

    @IsInt()
    @Min(1)
    @Max(100)
    POSTGRES_POOL_SIZE: number = 10

    @IsNotEmpty()
    @MinLength(32)
    JWT_SECRET: string
}

function validate(env: Record<string, unknown>): EnvironmentVariables {
    const variables = plainToInstance(EnvironmentVariables, env, {
        enableImplicitConversion: true,
        exposeDefaultValues: true,
    })

    const errores = validateSync(variables, {
        skipMissingProperties: false,
    }).flatMap((error) => Object.values(error.constraints ?? {}))

    if (errores.length > 0) {
        throw new Error(
            `Configuración de entorno inválida:\n${errores.map((e) => `  - ${e}`).join('\n')}`
        )
    }
    return variables
}

const env = validate(process.env)

export const config = {
    nodeEnv: env.NODE_ENV,
    isProduction: env.NODE_ENV === Environment.Production,
    isTest: env.NODE_ENV === Environment.Test,
    port: env.PORT,
    postgres: {
        host: env.POSTGRES_SERVER,
        port: env.POSTGRES_PORT,
        user: env.POSTGRES_USER,
        password: env.POSTGRES_PASSWORD,
        database: env.POSTGRES_DB,
        statementTimeoutMs: env.POSTGRES_STATEMENT_TIMEOUT_MS,
        connectTimeoutMs: env.POSTGRES_CONNECT_TIMEOUT_MS,
        poolSize: env.POSTGRES_POOL_SIZE,
    },
    jwt: {
        secret: env.JWT_SECRET,
    },
} as const
