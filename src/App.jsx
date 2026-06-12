import './App.css'
import { useState } from 'react'
import cursor from '/cursor.svg'

function App() {
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 })
  const [toggleOn, setToggleOn] = useState(false)

  const handleMouseMove = (e) => {
    const overlay = document.getElementById('container-darkness')
    if (overlay) {
      overlay.style.setProperty('--mx', e.clientX + 'px')
      overlay.style.setProperty('--my', e.clientY + 'px')
    }
    setCursorPosition({ x: e.clientX, y: e.clientY })
  }

  return (
    <>
      <section id="main-container" onMouseMove={handleMouseMove}>
        <div id="bg"></div>
        <div id='container-darkness' style={{ opacity: toggleOn ? 0 : 1 }}></div>

        <h1>Mural de Maguito</h1>

        <img src='/cuadro1.svg' alt='Cuadro 1' id='cuadro1' className='cuadro' />
        <img src='/cuadro2.svg' alt='Cuadro 2' id='cuadro2' className='cuadro' />
        <img src='/cuadro3.svg' alt='Cuadro 3' id='cuadro3' className='cuadro' />
        <img src='/cuadro4.svg' alt='Cuadro 4' id='cuadro4' className='cuadro' />

        <div id='container-checkbox'>
          <img
            src={toggleOn ? '/switch-on.svg' : '/switch-off.svg'}
            alt='toggle'
            id='toggle-switch'
            onClick={() => setToggleOn(!toggleOn)}
          />
        </div>

        <img src={cursor} alt='cursor' id='cursor-img' style={{
          position: 'fixed',
          left: cursorPosition.x - 12,
          top: cursorPosition.y - 12,
          zIndex: 100,
          pointerEvents: 'none',
        }} />
      </section>
    </>
  )
}

export default App
