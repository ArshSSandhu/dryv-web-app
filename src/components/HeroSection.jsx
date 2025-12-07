import React from 'react'
import Button from './Button'
import logoUrl from '../assets/dryv_logo.png'
import { signInWithGoogle } from '../firebase'

export default function HeroSection(){
  async function onStart(){
    try{
      await signInWithGoogle()
      // sign-in flow will be handled by onAuthChange elsewhere
    }catch(e){
      console.error('Sign-in failed', e)
    }
  }

  return (
    <section className="relative rounded-xl overflow-hidden bg-black">
      <div className="absolute inset-0 bg-black"></div>
      <div className="relative p-8 md:p-12 lg:p-16 text-white">
        <div className="flex items-center space-x-4 mb-6">
          <div className="bg-black p-1 rounded">
            <img src={logoUrl} alt="DRYV" className="w-28 md:w-36 h-auto object-contain" />
          </div>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Track. Post. Level Up.</h1>
        <p className="mt-4 max-w-2xl text-gray-200">Build daily consistency, share your progress, and keep your streaks alive. DRYV helps you make fitness the habit.</p>
        <div className="mt-8">
          <Button variant="danger" onClick={onStart} className="mr-3">Start your DRYV</Button>
        </div>
      </div>
    </section>
  )
}
