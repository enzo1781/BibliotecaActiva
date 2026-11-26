import type { MaterialDetail, MaterialDetailResponse, MaterialPage } from '../types/material'
import api from './api'

export const MATERIALS_PATH = '/materials'
export const PAGE_SIZE = 5

export async function getMaterials(page: number, signal?: AbortSignal): Promise<MaterialPage> {
  const response = await api.get<MaterialPage>(MATERIALS_PATH, {
    params: { page, size: PAGE_SIZE },
    signal,
  })
  if (!Array.isArray(response.data?.content) || typeof response.data.totalPages !== 'number') {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  return response.data
}

export async function getMaterial(id: string, signal?: AbortSignal): Promise<MaterialDetail> {
  const response = await api.get<MaterialDetailResponse>(
    `${MATERIALS_PATH}/${encodeURIComponent(id)}`,
    { signal },
  )
  if (typeof response.data?.title !== 'string') {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  const { decription, description, ...material } = response.data
  return { ...material, description: description ?? decription ?? '' }
}
