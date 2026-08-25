import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Autism from './pages/Autism'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/recursos/autismo"
          element={<Autism />}
        />

      </Routes>
    </BrowserRouter>
  )
}

export default App