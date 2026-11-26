import { isAxiosError } from 'axios'
import { useState } from 'react'
import { LoanTable } from '../components/LoanTable'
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
      if (isAxiosError(error) && error.response?.status === 409) {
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
    <main>
      <h1>Mis operaciones</h1>
      {message && <p role="status">{message}</p>}
      {returnError && <p role="alert">{returnError}</p>}
      {state.status === 'loading' && <p role="status">Cargando…</p>}
      {state.status === 'error' && (
        <div role="alert">
          <p>No se pudieron cargar tus operaciones.</p>
          <button type="button" onClick={reload}>
            Reintentar
          </button>
        </div>
      )}
      {state.status === 'success' &&
        (state.loans.length === 0 ? (
          <p>No tienes operaciones registradas.</p>
        ) : (
          <LoanTable loans={state.loans} returningId={returningId} onReturn={handleReturn} />
        ))}
    </main>
  )
}
