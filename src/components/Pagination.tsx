import { Button } from './Button'

interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}
export function Pagination({ page, totalPages, onChange }: Props) {
  const total = Math.max(totalPages, 1)

  return (
    <nav aria-label="Paginación" className="flex items-center gap-3">
      <Button disabled={page <= 1} onClick={() => onChange(Math.min(page - 1, total))}>
        Anterior
      </Button>
      <span>
        Página {page} de {total}
      </span>
      <Button disabled={page >= total} onClick={() => onChange(page + 1)}>
        Siguiente
      </Button>
    </nav>
  )
}
