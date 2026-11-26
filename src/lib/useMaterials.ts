import { useEffect, useState } from 'react'
import type { MaterialPage } from '../types/material'
import { getMaterials } from './materialService'
type MaterialsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; data: MaterialPage }
export function useMaterials(page: number) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ key: string; state: MaterialsState } | null>(null)
  const key = `${page}-${attempt}`
  useEffect(() => {
    const controller = new AbortController()
    getMaterials(page, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ key, state: { status: 'success', data } })
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key, state: { status: 'error' } })
      })
    return () => controller.abort()
  }, [page, key])

  const state: MaterialsState = result?.key === key ? result.state : { status: 'loading' }

  return { state, retry: () => setAttempt((n) => n + 1) }
}
