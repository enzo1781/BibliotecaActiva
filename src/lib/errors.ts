import { isAxiosError } from 'axios'

interface ErrorBody {
  code?: string
  errorCode?: string
  error?: string | { code?: string }
  message?: string
}

export function hasErrorCode(error: unknown, status: number, code: string): boolean {
  if (!isAxiosError<ErrorBody>(error) || error.response?.status !== status) return false
  const body = error.response.data
  const nested = typeof body?.error === 'object' ? body.error.code : body?.error
  return [body?.code, body?.errorCode, body?.message, nested].includes(code)
}
