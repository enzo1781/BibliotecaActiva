import { Link } from 'react-router-dom'
import type { Book } from '../types/book'

export function BookTable({ books }: { books: Book[] }) {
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
        {books.map((book) => (
          <tr key={book.id}>
            <td>
              <Link to={`/detalle/${book.id}`}>{book.title}</Link>
            </td>
            <td>{book.author}</td>
            <td>{book.category}</td>
            <td>{book.availableCopies}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
