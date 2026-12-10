import React from 'react'
import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Portfolio from './components/Portfolio'
import Home from './components/Home'
import LoginForm from './components/LoginForm'

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/loginform' element={<LoginForm />} />
      </Routes>
    </div>
  )
}

export default App
