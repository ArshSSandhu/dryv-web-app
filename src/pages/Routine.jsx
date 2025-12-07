import React, {useState, useEffect} from 'react'
import { getSession, loadUserRoutine, saveUserRoutine } from '../utils/storage'
import Card from '../components/Card'
import ExerciseCard from '../components/ExerciseCard'

const DAYS = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']

function makeEmptyRoutine(){
  const days = {}
  DAYS.forEach(d => days[d] = [])
  return {days}
}

export default function Routine(){
  const session = getSession()
  const uid = session?.uid
  const [routine, setRoutine] = useState(makeEmptyRoutine())
  const [newExercise, setNewExercise] = useState({}) // { day: {name,sets,reps} }

  useEffect(()=>{
    if(uid){
      const saved = loadUserRoutine(uid)
      if(saved && saved.days) setRoutine(saved)
    }
  },[uid])

  // auto-save routine for signed-in users whenever it changes
  useEffect(()=>{
    if(uid){
      saveUserRoutine(routine, uid)
    }
  },[routine, uid])

  function addExercise(day){
    // open an inline form for this day
    setNewExercise(prev => ({...prev, [day]: { name:'', sets:'', reps:'' }}))
  }

  function saveNewExercise(day){
    const item = { id: Date.now(), ...newExercise[day] }
    setRoutine(prev => ({...prev, days:{...prev.days, [day]: [...prev.days[day], item]}}))
    setNewExercise(prev => {
      const copy = {...prev}
      delete copy[day]
      return copy
    })
  }

  function cancelNewExercise(day){
    setNewExercise(prev => {
      const copy = {...prev}
      delete copy[day]
      return copy
    })
  }

  function updateExercise(day, id, field, value){
    setRoutine(prev => ({
      ...prev,
      days: {
        ...prev.days,
        [day]: prev.days[day].map(x => x.id === id ? {...x, [field]: value} : x)
      }
    }))
  }

  function deleteExercise(day, id){
    setRoutine(prev => ({...prev, days:{...prev.days, [day]: prev.days[day].filter(x => x.id !== id)}}))
  }

  function onSave(){
    if(!uid) return alert('Please sign in to save your routine')
    saveUserRoutine(routine, uid)
    alert('Routine saved')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Weekly Workout Planner</h2>
        <div>
          <button onClick={onSave} className="rounded-lg bg-blue-500 text-white px-4 py-2 hover:bg-blue-600 transition">Save Routine</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DAYS.map(day => (
          <Card key={day} className="p-4 bg-gray-100">
            <div className="flex items-center justify-between mb-3">
              <div className="font-semibold text-gray-800">🏋️ {day}</div>
              <div className="flex items-center space-x-2">
                <button onClick={()=>addExercise(day)} className="rounded-lg bg-blue-500 text-white px-3 py-1 hover:bg-blue-600 transition text-sm">+ Add Exercise</button>
              </div>
            </div>

            <div className="space-y-3">
              {/* inline add form */}
              {newExercise[day] && (
                <div className="bg-white border rounded-lg p-3 shadow-sm">
                  <div className="flex items-center space-x-2 mb-2">
                    <input value={newExercise[day].name} onChange={e=>setNewExercise(prev=>({...prev, [day]: {...prev[day], name: e.target.value}}))} placeholder="Exercise name" className="flex-1 border rounded p-2 text-sm" />
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 mb-2">
                    <input value={newExercise[day].sets} onChange={e=>setNewExercise(prev=>({...prev, [day]: {...prev[day], sets: e.target.value}}))} placeholder="Sets" className="w-full md:w-24 border rounded p-2 text-sm" />
                    <input value={newExercise[day].reps} onChange={e=>setNewExercise(prev=>({...prev, [day]: {...prev[day], reps: e.target.value}}))} placeholder="Reps" className="w-full md:w-24 border rounded p-2 text-sm" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <button onClick={()=>saveNewExercise(day)} className="rounded-lg bg-blue-500 text-white px-3 py-1 hover:bg-blue-600 transition">Save</button>
                    <button onClick={()=>cancelNewExercise(day)} className="px-3 py-1 text-sm text-gray-600">Cancel</button>
                  </div>
                </div>
              )}

              {routine.days[day] && routine.days[day].length === 0 && (
                <div className="text-sm text-gray-500">No exercises yet.</div>
              )}

              <div className="space-y-3">
                {routine.days[day] && routine.days[day].map(ex => (
                  <ExerciseCard key={ex.id} exercise={ex} onDelete={()=>deleteExercise(day, ex.id)} onChange={(field, val)=>updateExercise(day, ex.id, field, val)} />
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
