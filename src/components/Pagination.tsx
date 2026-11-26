interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: Props) {
  const total = Math.max(totalPages, 1)

  return (
    <nav aria-label="Paginación">
      <button type="button" disabled={page <= 1} onClick={() => onChange(Math.min(page - 1, total))}>
        Anterior
      </button>{' '}
      <span>
        Página {page} de {total}
      </span>{' '}
      <button type="button" disabled={page >= total} onClick={() => onChange(page + 1)}>
        Siguiente
      </button>
    </nav>
  )
}
