import React from 'react'

function ListaAlunos() {
  const alunos = ['Ana', 'João', 'Maria', 'Pedro', 'Lucas', 'Mariana', 'Otávio']
  return (
    <div>
      <h3>Lista de Alunos</h3>
      <ul>
        {alunos.map((aluno, index) => (
          <li key={index}>{aluno}</li>
        ))}
      </ul>
    </div>
  )
}

export default ListaAlunos
