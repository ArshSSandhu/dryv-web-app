import React from 'react'
import { loadUserPosts } from '../utils/storage'

// Small helper to format date as YYYY-MM-DD
function ymd(date){
  return date.toISOString().slice(0,10)
}

export default function StreakCalendar({uid, days = 30}){
  const posts = uid ? loadUserPosts(uid) : []
  const dateSet = new Set(posts.map(p => (new Date(p.date)).toISOString().slice(0,10)))

  // build array of days from (today - days + 1) to today
  const list = []
  const today = new Date()
  for(let i = days - 1; i >= 0; i--){
    const d = new Date()
    d.setDate(today.getDate() - i)
    list.push(d)
  }

  return (
    <div>
      <div className="grid grid-cols-7 gap-2">
        {list.map(d => {
          const key = ymd(d)
          const hit = dateSet.has(key)
          return (
            <div key={key} title={key} className={`w-8 h-8 flex items-center justify-center text-xs rounded transition-transform ${hit ? 'bg-brand-500 text-white scale-100' : 'bg-gray-100 text-gray-500 hover:scale-105'}`}>
              {d.getDate()}
            </div>
          )
        })}
      </div>
      <div className="mt-2 text-xs text-gray-500">Last {days} days</div>
    </div>
  )
}
