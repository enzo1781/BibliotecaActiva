import { Link, useLocation, useParams } from 'react-router-dom'
import { LoanForm } from '../components/LoanForm'
import { useMaterial } from '../lib/useMaterial'

function MaterialView({ id }: { id: string }) {
  const { material, loading, error, reload } = useMaterial(id)

  return (
    <>
      {loading && <p role="status">Cargando…</p>}
      {error && (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={reload}>
            Reintentar
          </button>
        </div>
      )}
      {material && (
        <>
          <h2>{material.title}</h2>
          <dl>
            <dt>Descripción</dt>
            <dd>{material.description}</dd>
            <dt>Autor</dt>
            <dd>{material.author}</dd>
            <dt>Categoría</dt>
            <dd>{material.category}</dd>
            <dt>Ejemplares disponibles</dt>
            <dd>{material.availableCopies}</dd>
          </dl>
          <LoanForm materialId={material.id} refreshing={loading} onSuccess={reload} />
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
    <main>
      <h1>Detalle</h1>
      <p>
        <Link to={`/dashboard${state?.dashboardSearch ?? ''}`}>Volver al dashboard</Link>
      </p>
      <MaterialView key={id} id={id} />
    </main>
  )
}
