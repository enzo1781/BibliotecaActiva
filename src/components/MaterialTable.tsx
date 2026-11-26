import { Link, useLocation } from 'react-router-dom'
import type { Material } from '../types/material'

export function MaterialTable({ materials }: { materials: Material[] }) {
  const { search } = useLocation()

  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Título</th>
          <th scope="col">Autor</th>
          <th scope="col">Categoría</th>
          <th scope="col">Ejemplares disponibles</th>
        </tr>
      </thead>
      <tbody>
        {materials.map((material) => (
          <tr key={material.id}>
            <td>
              <Link to={`/materials/${material.id}`} state={{ dashboardSearch: search }}>
                {material.title}
              </Link>
            </td>
            <td>{material.author}</td>
            <td>{material.category}</td>
            <td>{material.availableCopies}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
