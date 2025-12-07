import React, {useEffect, useState} from 'react'
import { computeStreak, computeStreakForUser, getSession } from '../utils/storage'
import StreakCalendar from '../components/StreakCalendar'

function formatDate(d){
  if(!d) return '—'
  return new Date(d).toLocaleString()
}

export default function Streak(){
  const [info, setInfo] = useState({streak:0, lastPost:null})
  const session = getSession()

  useEffect(()=>{
    if(session?.uid){
      setInfo(computeStreakForUser(session.uid))
    } else {
      setInfo(computeStreak())
    }
  },[session])

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-extrabold">{info.streak}</h2>
            <div className="text-sm text-gray-500">consecutive days</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-500">Last posted</div>
            <div className="font-medium">{info.lastPost? formatDate(info.lastPost) : 'No posts yet'}</div>
          </div>
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-medium text-gray-700 mb-2">Recent activity</h3>
          <div className="bg-gray-50 p-4 rounded">
            <StreakCalendar uid={session?.uid} days={30} />
          </div>
        </div>

        <div className="mt-6 text-center">
          <div className="text-lg font-semibold">Keep Going!</div>
          <div className="text-sm text-gray-600">Small wins every day build unstoppable momentum.</div>
        </div>
      </div>
    </div>
  )
}
