import { useSearchParams } from 'react-router-dom'
import { MaterialTable } from '../components/MaterialTable'
import { Notice } from '../components/Notice'
import { Page } from '../components/Page'
import { Pagination } from '../components/Pagination'
import { RetryError } from '../components/RetryError'
import { useMaterials } from '../lib/useMaterials'

export function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requested = Number(searchParams.get('page'))
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1
  const { state, retry } = useMaterials(page)

  return (
    <Page title="Dashboard">
      {state.status === 'loading' && <Notice>Cargando…</Notice>}
      {state.status === 'error' && (
        <RetryError message="No se pudo cargar la lista de materiales." onRetry={retry} />
      )}
      {state.status === 'success' && (
        <>
          {state.data.content.length === 0 ? (
            <Notice>No hay materiales para mostrar.</Notice>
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
    </Page>
  )
}
