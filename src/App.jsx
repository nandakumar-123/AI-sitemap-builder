import React from 'react'
import Homepages from './pages/Homepages'
import Generatorpage from './pages/Generatorpage'
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepages />} />
        <Route path='/generate' element={<Generatorpage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App





 