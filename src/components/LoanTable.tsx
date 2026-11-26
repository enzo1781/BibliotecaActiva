import type { Loan } from '../types/loan'

interface Props {
  loans: Loan[]
  returningId: number | null
  onReturn: (loan: Loan) => void
}

export function LoanTable({ loans, returningId, onReturn }: Props) {
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Identificador</th>
          <th scope="col">Material</th>
          <th scope="col">Días de préstamo</th>
          <th scope="col">Estado</th>
          <th scope="col">Acción</th>
        </tr>
      </thead>
      <tbody>
        {loans.map((loan) => (
          <tr key={loan.id}>
            <td>{loan.id}</td>
            <td>{loan.materialTitle}</td>
            <td>{loan.days}</td>
            <td>{loan.status}</td>
            <td>
              {loan.status === 'ACTIVE' && (
                <button type="button" disabled={returningId !== null} onClick={() => onReturn(loan)}>
                  {returningId === loan.id ? 'Devolviendo…' : 'Devolver'}
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
