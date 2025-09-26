import React from 'react'

function CartaoPerfil({ nome, curso, idade }) {
  return (
    <div className="card">
      <h4>{nome}</h4>
      <p>Curso: {curso}</p>
      <p>Idade: {idade}</p>
    </div>
  )
}

export default CartaoPerfil
