import React, {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser, authenticateUser, setSession } from '../utils/storage'

export default function Login(){
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  function onSubmit(e){
    e.preventDefault()
    setError('')
    try{
      if(mode === 'register'){
        const user = registerUser({name, email, password})
        setSession(user)
        navigate('/feed')
      } else {
        const user = authenticateUser({email, password})
        if(!user) return setError('Invalid credentials')
        setSession(user)
        navigate('/feed')
      }
    }catch(err){
      setError(err.message || 'Error')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-12 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{mode === 'login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={onSubmit} className="space-y-3">
        {mode === 'register' && (
          <div>
            <label className="block text-sm">Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 block w-full border rounded p-2" />
          </div>
        )}
        <div>
          <label className="block text-sm">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} type="email" className="mt-1 block w-full border rounded p-2" />
        </div>
        <div>
          <label className="block text-sm">Password</label>
          <input value={password} onChange={e=>setPassword(e.target.value)} type="password" className="mt-1 block w-full border rounded p-2" />
        </div>
        {error && <div className="text-sm text-red-600">{error}</div>}
        <div className="flex items-center space-x-2">
          <button className="px-4 py-2 bg-blue-600 text-white rounded" type="submit">{mode === 'login' ? 'Login' : 'Register'}</button>
          <button type="button" className="text-sm text-gray-600" onClick={()=>setMode(mode === 'login' ? 'register' : 'login')}>{mode === 'login' ? 'Create account' : 'Have an account? Login'}</button>
        </div>
      </form>
    </div>
  )
}
