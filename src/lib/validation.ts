export type FieldErrors = Record<string, string>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateName(name: string): string {
  if (!name.trim()) return 'El nombre es obligatorio.'
  if (name.trim().length > 100) return 'El nombre no puede superar los 100 caracteres.'
  return ''
}
export function validateEmail(email: string): string {
  if (!email.trim()) return 'El correo es obligatorio.'
  if (!EMAIL_PATTERN.test(email.trim())) return 'Ingresa un correo válido.'
  return ''
}
export function validatePassword(password: string): string {
  if (password.length < 8 || password.length > 72) {
    return 'La contraseña debe tener entre 8 y 72 caracteres.'
  }
  return ''
}
export function hasErrors(errors: FieldErrors): boolean {
  return Object.values(errors).some(Boolean)
}

export function validateLoanDays(days: string): string {
  const value = Number(days)
  if (!days.trim() || !Number.isInteger(value) || value < 1 || value > 7) {
    return 'Ingresa un número entero entre 1 y 7.'
  }
  return ''
}
