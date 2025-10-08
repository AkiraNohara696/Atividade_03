import { useState } from 'react'
import './App.css'
import Header from './componentes/Header.jsx'
import Section_1 from './componentes/Section_1.jsx'
import Section_2 from './componentes/Section_2.jsx'
import Section_3 from './componentes/Section_3.jsx'
import Section_4 from './componentes/Section_4.jsx'
import Footer from './componentes/Footer.jsx'

function App() {
  return (
    <main>
      <Header />
      <Section_1 />
      <Section_2 />
      <Section_3 />
      <Section_4 />
      <Footer />
    </main>
  )
}

export default App
