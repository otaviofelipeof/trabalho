import React from 'react'

function Alerta({ tipo }) {
  if (tipo === 'sucesso') {
    return <p className="alert success">Operação realizada com sucesso!</p>
  } else if (tipo === 'erro') {
    return <p className="alert error">Ocorreu um erro.</p>
  } else {
    return <p className="alert">Aviso: Nenhuma ação definida.</p>
  }
}

Alerta.defaultProps = {
  tipo: 'aviso'
}

export default Alerta
