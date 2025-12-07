import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles/index.css'
import { onAuthChange } from './firebase'
import { setSession, clearSession } from './utils/storage'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
)

// Sync Firebase auth state to localStorage session so ProtectedRoute works immediately
onAuthChange(user => {
  if(user){
    setSession({ uid: user.uid, name: user.displayName, email: user.email, photoURL: user.photoURL })
  } else {
    clearSession()
  }
})
