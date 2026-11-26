import { useParams } from 'react-router-dom'

export function DetailPage() {
  const { id } = useParams()

  return (
    <main>
      <h1>Detalle</h1>
      <p>Identificador: {id}</p>
    </main>
  )
}
