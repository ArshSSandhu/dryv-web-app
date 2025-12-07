import React from 'react'
import { Navigate } from 'react-router-dom'
import { getSession } from '../utils/storage'

export default function ProtectedRoute({children}){
  const session = getSession()
  if(!session) return <Navigate to="/" replace />
  return children
}
