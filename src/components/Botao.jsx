import React from 'react'

function Botao() {
  function mostrarMensagem() {
    alert('Você clicou no botão!')
  }

  return <button onClick={mostrarMensagem}>Você clicou</button>
}

export default Botao
