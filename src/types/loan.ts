export interface LoanRequest {
  days: number
}
export interface Loan {
  id: number
  materialTitle: string
  days: number
  status: string
}
export interface LoanResponse extends Omit<Loan, 'materialTitle'> {
  materialId?: number
  materialTitle?: string
  material?: { title?: string }
}
