import type { Loan } from '../types/loan'
import { Button } from './Button'
import { DataTable } from './DataTable'

interface Props {
  loans: Loan[]
  returningId: number | null
  onReturn: (loan: Loan) => void
}

export function LoanTable({ loans, returningId, onReturn }: Props) {
  return (
    <DataTable
      rows={loans}
      rowKey={(loan) => loan.id}
      columns={[
        { header: 'Identificador', render: (loan) => loan.id },
        { header: 'Material', render: (loan) => loan.materialTitle },
        { header: 'Días de préstamo', render: (loan) => loan.days },
        { header: 'Estado', render: (loan) => loan.status },
        {
          header: 'Acción',
          render: (loan) =>
            loan.status === 'ACTIVE' && (
              <Button disabled={returningId !== null} onClick={() => onReturn(loan)}>
                {returningId === loan.id ? 'Devolviendo…' : 'Devolver'}
              </Button>
            ),
        },
      ]}
    />
  )
}
