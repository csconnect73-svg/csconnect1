import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home'
import StudentLogin from './pages/studentLogin'
import AdminLogin from './pages/AdminLogin'
import StudentRegister from './pages/StudentRegister'
import About from './pages/About'
import Contact from './pages/Contact'
import Departments from './pages/Departments'
import Facilities from './pages/Facilities'
import Events from './pages/Events'
import Resources from './pages/Resources'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/facilities" element={<Facilities />} />
        <Route path="/events" element={<Events />} />
        <Route path="/resources" element={<Resources />} />
        
      </Routes>
    </BrowserRouter>
  )
}

export default App