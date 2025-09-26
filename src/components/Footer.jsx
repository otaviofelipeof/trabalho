import React from 'react'

function Footer({ disciplina, curso }) {
  return (
    <footer className="footer">
      <p>{disciplina} — {curso}</p>
    </footer>
  )
}

export default Footer
