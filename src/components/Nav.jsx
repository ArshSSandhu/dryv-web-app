import React, {useEffect, useState} from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { getSession, clearSession, setSession } from '../utils/storage'
import { signInWithGoogle, signOutUser, onAuthChange } from '../firebase'
import logoUrl from '../assets/dryv_logo.png'

const active = "text-red-600 font-semibold"
const inactive = "text-gray-700"

export default function Nav(){
  const [sessionState, setSessionState] = useState(getSession())
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(()=>{
    // listen to Firebase auth changes and update our local session storage
    const unsub = onAuthChange(user => {
      if(user){
        const s = { uid: user.uid, name: user.displayName, email: user.email, photoURL: user.photoURL }
        setSession(s)
        setSessionState(s)
      } else {
        clearSession()
        setSessionState(null)
      }
    })
    return () => unsub()
  },[])

  async function onLogin(){
    try{
      const user = await signInWithGoogle()
      const s = { uid: user.uid, name: user.displayName, email: user.email, photoURL: user.photoURL }
      setSession(s)
      setSessionState(s)
      navigate('/feed')
    }catch(err){
      console.error('Google sign-in failed', err)
      alert('Sign-in failed')
    }
  }

  async function onLogout(){
    await signOutUser()
    clearSession()
    setSessionState(null)
    navigate('/')
  }

  return (
    <nav className="bg-white border-b">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="bg-black p-1 rounded">
            <img src={logoUrl} alt="DRYV" className="h-8 w-auto" />
          </div>
        </div>

        <div className="hidden md:flex items-center space-x-4">
          <NavLink to="/feed" className={({isActive}) => isActive? active: inactive}>Feed</NavLink>
          <NavLink to="/profile" className={({isActive}) => isActive? active: inactive}>Profile</NavLink>
          <NavLink to="/streak" className={({isActive}) => isActive? active: inactive}>Streak</NavLink>
          <NavLink to="/routine" className={({isActive}) => isActive? active: inactive}>Routine</NavLink>
          {sessionState ? (
            <>
              <NavLink to="/scan" className={({isActive}) => isActive? active: inactive}>Scan <span className="ml-1 text-xs">🚧</span></NavLink>
              <NavLink to="/friends" className={({isActive}) => isActive? active: inactive}>Friends <span className="ml-1 text-xs">🚧</span></NavLink>
              {sessionState.photoURL && <img src={sessionState.photoURL} alt="me" className="w-8 h-8 rounded-full" />}
              <div className="text-sm text-gray-700">{sessionState.name}</div>
              <button onClick={onLogout} className="text-sm text-red-600">Logout</button>
            </>
          ) : (
            <button onClick={onLogin} className="text-sm text-blue-600">Login</button>
          )}
        </div>

        {/* mobile menu button */}
        <div className="md:hidden flex items-center">
          <button onClick={()=>setOpen(o => !o)} className="p-2 rounded hover:bg-gray-100">
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
          </button>
        </div>
      </div>

      {/* mobile menu panel */}
      {open && (
        <div className="md:hidden border-t bg-white">
          <div className="px-4 py-3 space-y-2">
            <NavLink to="/feed" onClick={()=>setOpen(false)} className={({isActive}) => (isActive? active: inactive)+" block"}>Feed</NavLink>
            <NavLink to="/profile" onClick={()=>setOpen(false)} className={({isActive}) => (isActive? active: inactive)+" block"}>Profile</NavLink>
            <NavLink to="/streak" onClick={()=>setOpen(false)} className={({isActive}) => (isActive? active: inactive)+" block"}>Streak</NavLink>
            <NavLink to="/routine" onClick={()=>setOpen(false)} className={({isActive}) => (isActive? active: inactive)+" block"}>Routine</NavLink>
            {sessionState ? (
              <>
                <NavLink to="/scan" onClick={()=>setOpen(false)} className={({isActive}) => (isActive? active: inactive)+" block"}>Scan <span className="ml-1 text-xs">🚧</span></NavLink>
                <NavLink to="/friends" onClick={()=>setOpen(false)} className={({isActive}) => (isActive? active: inactive)+" block"}>Friends <span className="ml-1 text-xs">🚧</span></NavLink>
                <div className="flex items-center space-x-2">
                  {sessionState.photoURL && <img src={sessionState.photoURL} alt="me" className="w-8 h-8 rounded-full" />}
                  <div className="text-sm">{sessionState.name}</div>
                </div>
                <button onClick={() => { onLogout(); setOpen(false) }} className="w-full text-left text-red-600">Logout</button>
              </>
            ) : (
              <button onClick={()=>{ onLogin(); setOpen(false) }} className="w-full text-left text-blue-600">Login</button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
