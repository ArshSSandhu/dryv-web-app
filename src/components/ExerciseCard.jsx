import React from 'react'

export default function ExerciseCard({exercise, onChange, onDelete}){
  return (
    <div className="bg-gray-50 shadow-md rounded-lg p-4 space-y-2">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-sm font-bold text-gray-800 break-words">{exercise.name || 'Unnamed exercise'}</div>
          <div className="text-xs text-gray-600 mt-1">{exercise.sets || '-'} x {exercise.reps || '-'}</div>
        </div>
        <div className="ml-4 flex-shrink-0">
          <button onClick={onDelete} className="text-sm text-red-600 hover:text-red-700">Delete</button>
        </div>
      </div>

      {/* editable inputs when exercise is being edited inline */}
      {onChange ? (
        <div className="mt-2 space-y-2">
          <input value={exercise.name} onChange={e=>onChange('name', e.target.value)} placeholder="Exercise name" className="w-full border rounded p-2 text-sm" />
          <div className="flex flex-col md:flex-row gap-2">
            <input value={exercise.sets} onChange={e=>onChange('sets', e.target.value)} placeholder="Sets" className="w-full md:w-24 border rounded p-2 text-sm" />
            <input value={exercise.reps} onChange={e=>onChange('reps', e.target.value)} placeholder="Reps" className="w-full md:w-24 border rounded p-2 text-sm" />
          </div>
        </div>
      ) : null}
    </div>
  )
}
