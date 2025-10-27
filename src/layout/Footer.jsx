import React from 'react'

const Footer = () => {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-gray-50 border-t mt-8">
      <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
        © {year} MiBlog. Todos los derechos reservados. ·
        <span className="ml-2">Hecho con React</span>
      </div>
    </footer>
  )
}

export default Footer