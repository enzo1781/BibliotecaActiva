import type { Loan, LoanRequest } from '../types/loan'
import api from './api'

export const LOANS_PATH = '/loans'
export const MY_LOANS_PATH = '/loans/my'

export async function createLoan(data: LoanRequest): Promise<void> {
  await api.post(LOANS_PATH, data)
}

export async function returnLoan(id: number): Promise<void> {
  await api.patch(`${LOANS_PATH}/${id}/return`)
}

export async function getMyLoans(signal?: AbortSignal): Promise<Loan[]> {
  const response = await api.get<Loan[]>(MY_LOANS_PATH, { signal })
  if (!Array.isArray(response.data)) {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  return response.data
}
