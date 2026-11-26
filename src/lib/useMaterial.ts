import { isAxiosError } from 'axios'
import { useEffect, useState } from 'react'
import type { MaterialDetail } from '../types/material'
import { getMaterial } from './materialService'

interface Result {
  id: string
  version: number
  material?: MaterialDetail
  error: string
}

export function useMaterial(id: string) {
  const [version, setVersion] = useState(0)
  const [result, setResult] = useState<Result | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    getMaterial(id, controller.signal)
      .then((material) => {
        if (!controller.signal.aborted) setResult({ id, version, material, error: '' })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        const message =
          isAxiosError(error) && error.response?.status === 404
            ? 'No se encontró el material.'
            : 'No se pudo cargar el detalle del material.'
        setResult((previous) => ({
          id,
          version,
          material: previous?.id === id ? previous.material : undefined,
          error: message,
        }))
      })
    return () => controller.abort()
  }, [id, version])

  const current = result?.id === id ? result : null
  const loading = current?.version !== version

  return {
    material: current?.material,
    loading,
    error: loading ? '' : (current?.error ?? ''),
    reload: () => setVersion((n) => n + 1),
  }
}
