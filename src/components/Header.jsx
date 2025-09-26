import React from 'react'

function Header({ title }) {
  return (
    <header className="header">
      <h1>{title}</h1>
    </header>
  )
}

Header.defaultProps = {
  title: 'Aplicação React - Header'
}

export default Header
