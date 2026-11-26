import type { Loan, LoanRequest, LoanResponse } from '../types/loan'
import api from './api'
import { MATERIALS_PATH } from './materialService'

export const LOANS_PATH = '/loans'
export const MY_LOANS_PATH = '/me/loans'

export async function createLoan(
  materialId: number,
  data: LoanRequest,
): Promise<LoanResponse | undefined> {
  const response = await api.post<LoanResponse>(`${MATERIALS_PATH}/${materialId}/loans`, data)
  return response.data
}

export async function returnLoan(id: number): Promise<void> {
  await api.patch(`${LOANS_PATH}/${id}/return`)
}

function toLoan(loan: LoanResponse): Loan {
  const materialTitle =
    loan.materialTitle ?? loan.material?.title ?? `Material ${loan.materialId ?? ''}`.trim()
  return { id: loan.id, days: loan.days, status: loan.status, materialTitle }
}

export async function getMyLoans(signal?: AbortSignal): Promise<Loan[]> {
  const response = await api.get<LoanResponse[]>(MY_LOANS_PATH, { signal })
  if (!Array.isArray(response.data)) {
    throw new Error('La respuesta no tiene el formato esperado')
  }
  return response.data.map(toLoan)
}
