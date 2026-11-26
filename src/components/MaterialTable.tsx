import { useLocation } from 'react-router-dom'
import type { Material } from '../types/material'
import { DataTable } from './DataTable'
import { TextLink } from './TextLink'

export function MaterialTable({ materials }: { materials: Material[] }) {
  const { search } = useLocation()

  return (
    <DataTable
      rows={materials}
      rowKey={(material) => material.id}
      columns={[
        {
          header: 'Título',
          render: (material) => (
            <TextLink to={`/materials/${material.id}`} state={{ dashboardSearch: search }}>
              {material.title}
            </TextLink>
          ),
        },
        { header: 'Autor', render: (material) => material.author },
        { header: 'Categoría', render: (material) => material.category },
        { header: 'Ejemplares disponibles', render: (material) => material.availableCopies },
      ]}
    />
  )
}
