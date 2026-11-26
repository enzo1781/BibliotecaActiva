import { isAxiosError } from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { createLoan } from '../lib/loanService'
import { validateLoanDays } from '../lib/validation'
import { FormField } from './FormField'

interface Props {
  materialId: number
  refreshing: boolean
  onSuccess: () => void
}

function loanErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string; detail?: string }>(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor.'
    const serverMessage = error.response.data?.message ?? error.response.data?.detail
    if (serverMessage) return serverMessage
  }
  return 'No se pudo registrar el préstamo.'
}

export function LoanForm({ materialId, refreshing, onSuccess }: Props) {
  const [days, setDays] = useState('')
  const [daysError, setDaysError] = useState('')
  const [formError, setFormError] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    if (submitting || refreshing) return
    const error = validateLoanDays(days)
    setDaysError(error)
    setFormError('')
    setConfirmation('')
    if (error) return

    setSubmitting(true)
    try {
      await createLoan({ materialId, days: Number(days) })
      setConfirmation(`Préstamo registrado. Días de préstamo: ${Number(days)}.`)
      setDays('')
      onSuccess()
    } catch (requestError) {
      setFormError(loanErrorMessage(requestError))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {formError && <p role="alert">{formError}</p>}
      {confirmation && <p role="status">{confirmation}</p>}
      <FormField
        label="Días de préstamo"
        type="number"
        min={1}
        max={7}
        step={1}
        value={days}
        onChange={(e) => setDays(e.target.value)}
        error={daysError}
      />
      <button type="submit" disabled={submitting || refreshing}>
        {submitting ? 'Enviando…' : 'Solicitar préstamo'}
      </button>
    </form>
  )
}
