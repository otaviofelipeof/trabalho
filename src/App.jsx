import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import ListaAlunos from './components/ListaAlunos'
import Botao from './components/Botao'
import Alerta from './components/Alerta'
import Acoes from './components/Acoes'
import CartaoPerfil from './components/CartaoPerfil'
import TodoList from './components/TodoList'

export default function App() {
  return (
    <div className="app">
      <Header title="Mini To-Do App - Projeto ADS" />

      <main>
        <section className="welcome">
          <h2>Bem-vindo, Otávio</h2>
          <p> Mini Aplicação React com Versionamento no Github.</p>
        </section>

        <section>
          <h3>Componentes básicos</h3>
          <Botao />
          <Alerta tipo="sucesso" />
          <Alerta tipo="erro" />
          <Alerta />{/* default */}
          <div style={{ marginTop: 8 }}>
            <Acoes texto="Salvar" />
            <Acoes texto="Cancelar" />
            <Acoes texto="Enviar" />
          </div>
        </section>

        <section>
          <ListaAlunos />
        </section>

        <section>
          <h3>Cartões de perfil</h3>
          <div className="cards">
            <CartaoPerfil nome="Otávio" curso="Python" idade={21} />
            <CartaoPerfil nome="José" curso="Front-End" idade={25} />
            <CartaoPerfil nome="Ana" curso="Back-End" idade={22} />
          </div>
        </section>

        <section>
          <h3>To-Do List</h3>
          <TodoList />
        </section>
      </main>

      <Footer disciplina="ADS 2MA" curso="Front-End Frameworks" />
    </div>
  )
}
