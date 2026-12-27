/** texto@dominio.extension, sin espacios y con un solo @. */
const FORMATO_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Chequeo básico del formato de un email, sin librerías externas. */
export function esEmailValido(email: string): boolean {
    return FORMATO_EMAIL.test(email)
}
