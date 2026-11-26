import { useSearchParams } from 'react-router-dom'
import { MaterialTable } from '../components/MaterialTable'
import { Pagination } from '../components/Pagination'
import { useMaterials } from '../lib/useMaterials'

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = Number(searchParams.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1
  const { state, retry } = useMaterials(page)

  return (
    <main>
      <h1>Dashboard</h1>
      {state.status === 'loading' && <p role="status">Cargando…</p>}
      {state.status === 'error' && (
        <div role="alert">
          <p>No se pudo cargar la lista de materiales.</p>
          <button type="button" onClick={retry}>
            Reintentar
          </button>
        </div>
      )}
      {state.status === 'success' && (
        <>
          {state.data.content.length === 0 ? (
            <p>No hay materiales para mostrar.</p>
          ) : (
            <MaterialTable materials={state.data.content} />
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
