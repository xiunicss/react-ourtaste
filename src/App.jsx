import './App.css'
import './styles/main.scss'

import Header from './components/Header'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import BrandStory from './pages/BrandStory'
import Portfolio from './pages/Portfolio'
import Studio from './pages/Studio'
import Contact from './pages/Contact'

function App() {
  return (
    <>
      <div id="wrap">
        <BrowserRouter>
        <Header />
        
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/brandstory' element={<BrandStory />} />
            <Route path='/portfolio' element={<Portfolio />} />
            <Route path='/studio' element={<Studio />} />
            <Route path='/contact' element={<Contact />} />

          </Routes>
        </BrowserRouter>

      </div>

    </>
  )
}

export default App
