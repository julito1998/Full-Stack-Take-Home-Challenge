const FORMATO_NUMERO = /^\+?\d{7,15}$/

export function esNumeroTelefonoValido(numero: string): boolean {
    return FORMATO_NUMERO.test(numero)
}