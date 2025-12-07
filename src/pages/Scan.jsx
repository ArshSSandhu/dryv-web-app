import React from 'react'

export default function Scan(){
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="text-center">
        <div className="mx-auto w-28 h-28 rounded-full bg-gray-100 flex items-center justify-center text-4xl">📷</div>
        <h1 className="text-2xl font-bold mt-6">Scan Food (Coming Soon)</h1>
        <p className="mt-3 text-gray-600">Soon you’ll be able to scan your meals and get macros!</p>
        <div className="mt-6">
          <button className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-yellow-300 rounded text-black font-semibold">Notify Me When Available</button>
        </div>
      </div>
    </div>
  )
}
