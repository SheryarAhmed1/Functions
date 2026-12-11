import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import Portfolio from './components/Portfolio'
import Home from './components/Home'
import LoginForm from './components/LoginForm'
import Projects from './components/projects'

const App = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/portfolio' element={<Portfolio />} />
        <Route path='/loginform' element={<LoginForm />} />
        <Route path='/projects' element={<Projects />} />
      </Routes>
    </div>
  )
}

export default App
