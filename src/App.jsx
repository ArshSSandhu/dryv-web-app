import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav'
import Profile from './pages/Profile'
import Feed from './pages/Feed'
import Streak from './pages/Streak'
import Landing from './pages/Landing'
import ProtectedRoute from './components/ProtectedRoute'
import Routine from './pages/Routine'
import Scan from './pages/Scan'
import Friends from './pages/Friends'

export default function App(){
  return (
    <div className="min-h-screen bg-gray-50">
      <Nav />
      <main className="max-w-3xl mx-auto p-4">
        <Routes>
          <Route path="/" element={<Landing/>} />
          <Route path="/feed" element={<ProtectedRoute><Feed/></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile/></ProtectedRoute>} />
          <Route path="/streak" element={<ProtectedRoute><Streak/></ProtectedRoute>} />
          <Route path="/routine" element={<ProtectedRoute><Routine/></ProtectedRoute>} />
          <Route path="/scan" element={<ProtectedRoute><Scan/></ProtectedRoute>} />
          <Route path="/friends" element={<ProtectedRoute><Friends/></ProtectedRoute>} />
        </Routes>
      </main>
    </div>
  )
}
