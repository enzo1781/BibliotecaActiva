import type { LoginRequest, LoginResponse, RegisterRequest } from '../types/auth'
import api, { LOGIN_PATH, REGISTER_PATH } from './api'

export async function registerUser(data: RegisterRequest): Promise<void> {
  await api.post(REGISTER_PATH, data)
}

export async function loginUser(data: LoginRequest): Promise<string> {
  const response = await api.post<LoginResponse>(LOGIN_PATH, data)
  if (!response.data?.token) throw new Error('La respuesta no incluye un token')
  return response.data.token
}
