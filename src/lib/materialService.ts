import type { MaterialDetail, MaterialPage } from '../types/material'
import api from './api'

export const MATERIALS_PATH = '/materials'
export const PAGE_SIZE = 10

export async function getMaterials(page: number, signal?: AbortSignal): Promise<MaterialPage> {
  const response = await api.get<MaterialPage>(MATERIALS_PATH, {
    params: { page: page - 1, size: PAGE_SIZE },
    signal,
  })
  if (!Array.isArray(response.data?.content)) {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  return response.data
}

export async function getMaterial(id: string, signal?: AbortSignal): Promise<MaterialDetail> {
  const response = await api.get<MaterialDetail>(`${MATERIALS_PATH}/${encodeURIComponent(id)}`, {
    signal,
  })
  if (typeof response.data?.title !== 'string') {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  return response.data
}
