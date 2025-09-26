import React from 'react'

function Acoes({ texto }) {
  return <button className="action">{texto}</button>
}

Acoes.defaultProps = {
  texto: 'Clique aqui'
}

export default Acoes
