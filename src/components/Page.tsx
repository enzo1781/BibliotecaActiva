import type { ReactNode } from 'react'

interface Props {
  title: string
  narrow?: boolean
  children?: ReactNode
}
export function Page({ title, narrow = false, children }: Props) {
  return (
    <main className={`mx-auto flex flex-col gap-4 p-4 ${narrow ? 'max-w-sm' : 'max-w-4xl'}`}>
      <h1 className="text-2xl font-bold">{title}</h1>
      {children}
    </main>
  )
}
