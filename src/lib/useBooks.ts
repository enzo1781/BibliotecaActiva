import { useEffect, useState } from 'react'
import type { BookPage } from '../types/book'
import { getBooks } from './bookService'
type BooksState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; data: BookPage }
export function useBooks(page: number) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState<{ key: string; state: BooksState } | null>(null)
  const key = `${page}-${attempt}`
  useEffect(() => {
    const controller = new AbortController()
    getBooks(page, controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) setResult({ key, state: { status: 'success', data } })
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ key, state: { status: 'error' } })
      })
    return () => controller.abort()
  }, [page, key])

  const state: BooksState = result?.key === key ? result.state : { status: 'loading' }

  return { state, retry: () => setAttempt((n) => n + 1) }
}
