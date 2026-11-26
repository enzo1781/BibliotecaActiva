import { useSearchParams } from 'react-router-dom'
import { BookTable } from '../components/BookTable'
import { Pagination } from '../components/Pagination'
import { useBooks } from '../lib/useBooks'

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = Number(searchParams.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1
  const { state, retry } = useBooks(page)

  return (
    <main>
      <h1>Dashboard</h1>
      {state.status === 'loading' && <p role="status">Cargando…</p>}
      {state.status === 'error' && (
        <div role="alert">
          <p>No se pudo cargar la lista de libros.</p>
          <button type="button" onClick={retry}>
            Reintentar
          </button>
        </div>
      )}
      {state.status === 'success' && (
        <>
          {state.data.content.length === 0 ? (
            <p>No hay libros para mostrar.</p>
          ) : (
            <BookTable books={state.data.content} />
          )}
          <Pagination
            page={page}
            totalPages={state.data.totalPages}
            onChange={(next) => setSearchParams({ page: String(next) })}
          />
        </>
      )}
    </main>
  )
}
