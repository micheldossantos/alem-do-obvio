import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Autism from './pages/Autism'
import ADHD from './pages/ADHD'
import Glossary from './pages/Glossary'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/recursos/autismo"
          element={<Autism />}
        />

        <Route
          path="/recursos/tdah"
          element={<ADHD />}
        />
        <Route
        path="/recursos/glossario"
        element={<Glossary />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App