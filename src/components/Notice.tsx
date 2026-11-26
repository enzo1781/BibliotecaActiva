import type { ReactNode } from 'react'

interface Props {
  variant?: 'status' | 'alert'
  children: ReactNode
}
export function Notice({ variant = 'status', children }: Props) {
  return (
    <p
      role={variant}
      className={`rounded border px-3 py-2 ${
        variant === 'alert' ? 'border-2 border-gray-900 font-semibold' : 'border-gray-400'
      }`}
    >
      {children}
    </p>
  )
}
