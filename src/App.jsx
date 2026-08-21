import React from 'react'
import Navabr from './Components/Navabr'
import Home from './Components/Home'
import Men from './Components/Men'
import Women from './Components/Women'
import About from './Components/About'
import Contact from './Components/Contact'
import { Route, Routes } from 'react-router-dom'

function App() {
  return (
    <div>
      <Navabr />

      <Routes>
        <Route path='/' element={<Home />}/>
        <Route path='/Men' element={<Men />}/>
        <Route path='/Women' element={<Women />}/>
        <Route path='/About' element={<About />}/>
        <Route path='/Contact' element={<Contact />}/>
      </Routes>
    </div>
  )
}

export default App