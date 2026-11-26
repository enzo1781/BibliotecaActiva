import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../lib/authContext'
import { Button } from './Button'

const linkClass =
  'underline-offset-4 hover:underline aria-[current=page]:font-bold aria-[current=page]:underline focus-visible:outline-2 focus-visible:outline-offset-2'

export function AppLayout() {
  const { logout } = useAuth()

  return (
    <>
      <header className="border-b border-gray-400">
        <nav aria-label="Principal" className="mx-auto flex max-w-4xl flex-wrap items-center gap-4 p-4">
          <NavLink to="/dashboard" className={linkClass}>
            Dashboard
          </NavLink>
          <NavLink to="/my-loans" className={linkClass}>
            Mis operaciones
          </NavLink>
          <span className="ml-auto">
            <Button onClick={logout}>Cerrar sesión</Button>
          </span>
        </nav>
      </header>
      <Outlet />
    </>
  )
}
