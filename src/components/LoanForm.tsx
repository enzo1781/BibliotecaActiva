import { isAxiosError } from 'axios'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { hasErrorCode } from '../lib/errors'
import { createLoan } from '../lib/loanService'
import { validateLoanDays } from '../lib/validation'
import { Button } from './Button'
import { FormField } from './FormField'
import { Notice } from './Notice'

interface Props {
  materialId: number
  refreshing: boolean
  onRefresh: () => void
}

function loanErrorMessage(error: unknown): string {
  if (isAxiosError<{ message?: string; detail?: string }>(error)) {
    if (!error.response) return 'No se pudo conectar con el servidor.'
    const serverMessage = error.response.data?.message ?? error.response.data?.detail
    if (serverMessage) return serverMessage
  }
  return 'No se pudo registrar el préstamo.'
}

export function LoanForm({ materialId, refreshing, onRefresh }: Props) {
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
      const loan = await createLoan(materialId, { days: Number(days) })
      const identifier = loan?.id === undefined ? '' : ` ${loan.id}`
      setConfirmation(`Préstamo${identifier} registrado. Días de préstamo: ${Number(days)}.`)
      setDays('')
      onRefresh()
    } catch (requestError) {
      if (hasErrorCode(requestError, 409, 'NO_COPIES')) {
        setFormError('El material ya no tiene ejemplares disponibles.')
        onRefresh()
      } else {
        setFormError(loanErrorMessage(requestError))
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex max-w-sm flex-col gap-3">
      {formError && <Notice variant="alert">{formError}</Notice>}
      {confirmation && <Notice>{confirmation}</Notice>}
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
      <Button type="submit" disabled={submitting || refreshing}>
        {submitting ? 'Enviando…' : 'Solicitar préstamo'}
      </Button>
    </form>
  )
}
