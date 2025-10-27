
import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Header = () => {
  const { user, token, logOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logOut()
    navigate('/') // vuelve a la página de login
  }

  const linkClass = ({ isActive }) =>
    isActive ? 'text-blue-600 font-medium' : 'text-gray-700 hover:text-blue-600'

  return (
    <header className="bg-white shadow">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <NavLink to="/home" className="text-2xl font-bold">
          MiBlog
        </NavLink>

        <nav className="hidden md:flex space-x-6">
          <NavLink to="/home" className={linkClass}>
            Inicio
          </NavLink>
          <NavLink to="/post/form" className={linkClass}>
            Nuevo post
          </NavLink>
          <NavLink to="/post/details" className={linkClass}>
            Posts
          </NavLink>
        </nav>

        <div className="flex items-center space-x-3">
          {token ? (
            <>
              <span className="text-sm text-gray-600">Hola, {user?.name ?? 'Usuario'}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Cerrar sesión
              </button>
            </>
          ) : (
            <NavLink
              to="/"
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
            >
              Iniciar sesión
            </NavLink>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
