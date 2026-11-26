import { useLocation, useParams } from 'react-router-dom'
import { LoanForm } from '../components/LoanForm'
import { Notice } from '../components/Notice'
import { Page } from '../components/Page'
import { RetryError } from '../components/RetryError'
import { TextLink } from '../components/TextLink'
import { useMaterial } from '../lib/useMaterial'

function MaterialView({ id }: { id: string }) {
  const { material, loading, error, reload } = useMaterial(id)

  return (
    <>
      {loading && <Notice>Cargando…</Notice>}
      {error && <RetryError message={error} onRetry={reload} />}
      {material && (
        <>
          <h2 className="text-xl font-semibold">{material.title}</h2>
          <dl className="grid gap-x-4 gap-y-1 sm:grid-cols-[max-content_1fr] [&_dt]:font-semibold">
            <dt>Descripción</dt>
            <dd>{material.description}</dd>
            <dt>Autor</dt>
            <dd>{material.author}</dd>
            <dt>Categoría</dt>
            <dd>{material.category}</dd>
            <dt>Ejemplares disponibles</dt>
            <dd>{material.availableCopies}</dd>
          </dl>
          <LoanForm materialId={material.id} refreshing={loading} onRefresh={reload} />
        </>
      )}
    </>
  )
}

export function MaterialDetailPage() {
  const { id = '' } = useParams()
  const location = useLocation()
  const state = location.state as { dashboardSearch?: string } | null

  return (
    <Page title="Detalle">
      <p>
        <TextLink to={`/dashboard${state?.dashboardSearch ?? ''}`}>Volver al dashboard</TextLink>
      </p>
      <MaterialView key={id} id={id} />
    </Page>
  )
}
