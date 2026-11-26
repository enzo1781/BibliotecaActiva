export interface LoanRequest {
  materialId: number
  days: number
}

export interface Loan {
  id: number
  materialTitle: string
  days: number
  status: string
}
