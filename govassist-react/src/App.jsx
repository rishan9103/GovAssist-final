import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import Assistant from './pages/Assistant'
import Login from './pages/Login'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/assistant" element={<Assistant />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App