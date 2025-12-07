import React from 'react'

export default function Card({children, className = '', ...props}){
  return (
    <div className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow transform hover:-translate-y-1 ${className}`} {...props}>
      {children}
    </div>
  )
}
