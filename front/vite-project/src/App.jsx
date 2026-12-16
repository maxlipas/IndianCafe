import { useState } from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import './App.css'
import Page1 from './Pages/PaGe1/Page1'
import Page2 from './Pages/PaGe2/Page2'
import Page3 from './Pages/PaGe3/Page3'
import Page4 from './Pages/PaGe4/Page4'
import Footer from './Footer/Footer'
function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' index element={<Page1/>}></Route>
        <Route path='/Page1' index element={<Page1/>}></Route>
        <Route path='/Page2' index element={<Page2/>}></Route>
        <Route path='/Page3' index element={<Page3/>}></Route>
        <Route path='/Page4' index element={<Page4/>}></Route>
      </Routes>
      <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
