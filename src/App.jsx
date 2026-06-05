import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Homepage from './components/Homepage'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar />
      
      <Routes>
        <Route path='/' element={<Homepage />} />
      </Routes>
      
      <Footer />
    </>
  )
}

export default App
