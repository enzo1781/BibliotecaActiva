import type { BookPage } from '../types/book'
import api from './api'

export const BOOKS_PATH = '/books'
export const PAGE_SIZE = 10

export async function getBooks(page: number, signal?: AbortSignal): Promise<BookPage> {
  const response = await api.get<BookPage>(BOOKS_PATH, {
    params: { page: page - 1, size: PAGE_SIZE },
    signal,
  })
  if (!Array.isArray(response.data?.content)) {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  return response.data
}
