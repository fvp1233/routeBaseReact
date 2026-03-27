import { BrowserRouter as Router, Routes, Route } from 'react-router'
import Home from './pages/home'
import About from './pages/about'
import Nav from './components/nav'
import Contact from './pages/Contact'


function App() {

  return (
    <>
      <Router>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
        </Routes>

      </Router>
    </>
  )
}

export default App
