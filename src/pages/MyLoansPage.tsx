import { useState } from 'react'
import { LoanTable } from '../components/LoanTable'
import { Notice } from '../components/Notice'
import { Page } from '../components/Page'
import { RetryError } from '../components/RetryError'
import { hasErrorCode } from '../lib/errors'
import { returnLoan } from '../lib/loanService'
import { useMyLoans } from '../lib/useMyLoans'
import type { Loan } from '../types/loan'

export function MyLoansPage() {
  const { state, reload } = useMyLoans()
  const [returningId, setReturningId] = useState<number | null>(null)
  const [message, setMessage] = useState('')
  const [returnError, setReturnError] = useState('')

  const handleReturn = async (loan: Loan) => {
    if (!window.confirm(`¿Confirmas la devolución del préstamo ${loan.id}?`)) return

    setReturningId(loan.id)
    setMessage('')
    setReturnError('')
    try {
      await returnLoan(loan.id)
      setMessage(`Préstamo ${loan.id} devuelto.`)
      reload()
    } catch (error) {
      if (hasErrorCode(error, 409, 'INVALID_STATE')) {
        setReturnError('El registro cambió. Actualizando la lista desde el servidor.')
        reload()
      } else {
        setReturnError('No se pudo devolver el préstamo.')
      }
    } finally {
      setReturningId(null)
    }
  }

  return (
    <Page title="Mis operaciones">
      {message && <Notice>{message}</Notice>}
      {returnError && <Notice variant="alert">{returnError}</Notice>}
      {state.status === 'loading' && <Notice>Cargando…</Notice>}
      {state.status === 'error' && (
        <RetryError message="No se pudieron cargar tus operaciones." onRetry={reload} />
      )}
      {state.status === 'success' &&
        (state.loans.length === 0 ? (
          <Notice>No tienes operaciones registradas.</Notice>
        ) : (
          <LoanTable loans={state.loans} returningId={returningId} onReturn={handleReturn} />
        ))}
    </Page>
  )
}
