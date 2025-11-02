import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Booking from './pages/Booking'
import Login from './pages/Login'
import Register from './pages/Register'
import Admin from './pages/Admin'
import GalleryLocal from './pages/GalleryLocal' // ✅ new frontend-only gallery

export default function App(){
  return (
    <>
      <Navbar />
      <main style={{ padding: 20 }}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/gallery' element={<GalleryLocal />} /> {/* ✅ updated route */}
          <Route path='/booking' element={<Booking />} />
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/admin' element={<Admin />} />
        </Routes>
      </main>
    </>
  )
}
