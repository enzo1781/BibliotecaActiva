import { useEffect, useState } from 'react'
import type { Loan } from '../types/loan'
import { getMyLoans } from './loanService'

type LoansState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; loans: Loan[] }

export function useMyLoans() {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ attempt: number; state: LoansState } | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    getMyLoans(controller.signal)
      .then((loans) => {
        if (!controller.signal.aborted) {
          setResult({ attempt, state: { status: 'success', loans } })
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ attempt, state: { status: 'error' } })
      })
    return () => controller.abort()
  }, [attempt])

  const state: LoansState = result?.attempt === attempt ? result.state : { status: 'loading' }

  return { state, reload: () => setAttempt((n) => n + 1) }
}
