import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../lib/authContext'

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
          {}
          <button type="button" onClick={logout}>
            Cerrar sesión
          </button>
        </nav>
      </header>
      <Outlet />
    </>
  )
}
