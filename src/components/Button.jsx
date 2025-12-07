import React from 'react'

export default function Button({children, onClick, className = '', variant = 'primary', ...props}){
  const base = 'inline-flex items-center justify-center font-semibold rounded-full transition-transform transform focus:outline-none'
  const styles = variant === 'primary'
    ? 'bg-brand-500 text-white px-5 py-2 hover:scale-105 shadow-md hover:shadow-lg'
    : variant === 'danger'
      ? 'bg-red-500 text-white px-5 py-2 hover:scale-105 shadow-md hover:shadow-lg'
      : 'bg-white text-gray-900 px-4 py-2 border'
  return (
    <button onClick={onClick} className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  )
}
