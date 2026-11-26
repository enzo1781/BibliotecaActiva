import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../lib/authContext'

// Navegación de las páginas protegidas.
export function AppLayout() {
  const { logout } = useAuth()

  return (
    <>
      <header>
        <nav aria-label="Principal">
          <NavLink to="/dashboard">Dashboard</NavLink>
          {' | '}
          <NavLink to="/mis-operaciones">Mis operaciones</NavLink>
          {' | '}
          {/* Al borrar el token, RequireAuth redirige a /login. */}
          <button type="button" onClick={logout}>
            Cerrar sesión
          </button>
        </nav>
      </header>
      <Outlet />
    </>
  )
}
