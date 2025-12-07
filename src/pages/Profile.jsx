import React, {useState, useEffect} from 'react'
import { loadProfile, saveProfile, loadUserPosts, loadUserProfile, saveUserProfile, computeStreakForUser, getSession } from '../utils/storage'

export default function Profile(){
  const session = getSession()
  const saved = session?.uid ? loadUserProfile(session.uid) : loadProfile()
  const [username, setUsername] = useState(saved?.username || '')
  const [bio, setBio] = useState(saved?.bio || '')
  const [goals, setGoals] = useState(saved?.goals || '')
  const [photoData, setPhotoData] = useState(saved?.photoData || null)
  const [message, setMessage] = useState('')
  const [ownPosts, setOwnPosts] = useState([])

  useEffect(()=>{
    if(message) {
      const t = setTimeout(()=>setMessage(''), 3000)
      return ()=>clearTimeout(t)
    }
  },[message])

  useEffect(()=>{
    // load user's posts (from per-user storage)
    if(session?.uid){
      const posts = loadUserPosts(session.uid).slice().reverse()
      setOwnPosts(posts)
    }
  },[session])

  function onFile(e){
    const f = e.target.files && e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = (ev)=> setPhotoData(ev.target.result)
    reader.readAsDataURL(f)
  }

  function onSave(e){
    e.preventDefault()
    const profile = {username, bio, goals, photoData}
    if(session?.uid) saveUserProfile(profile, session.uid)
    else saveProfile(profile)
    setMessage('Profile saved')
  }

  return (
    <div className="space-y-6">
      {/* Banner */}
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-black via-gray-800 to-red-600 shadow-lg">
        <div className="h-44 md:h-56 p-6 flex items-end">
          <div className="flex items-end space-x-4 w-full">
            <div className="-mt-12">
              {photoData ? (
                <img src={photoData} alt="preview" className="w-28 h-28 md:w-32 md:h-32 object-cover rounded-full border-4 border-black" />
              ) : (
                <div className="w-28 h-28 md:w-32 md:h-32 bg-gray-700 rounded-full flex items-center justify-center -mt-12 border-4 border-black text-white">No</div>
              )}
            </div>
            <div className="text-white">
              <div className="text-2xl md:text-3xl font-extrabold">{username || 'No username'}</div>
              <div className="text-sm md:text-base opacity-90 mt-1">{bio || 'Share your journey and keep the streak alive.'}</div>
            </div>
            <div className="ml-auto text-right">
              <div className="text-sm text-gray-200">Posts</div>
              <div className="text-2xl font-bold">{ownPosts.length}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="md:flex md:space-x-6">
        <div className="md:w-2/3 bg-white rounded-2xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">Profile</h2>

          <form onSubmit={onSave} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Username</label>
              <input value={username} onChange={e=>setUsername(e.target.value)} className="mt-1 block w-full border rounded p-2" placeholder="Your handle" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Bio</label>
              <input value={bio} onChange={e=>setBio(e.target.value)} className="mt-1 block w-full border rounded p-2" placeholder="Short bio" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Fitness goals</label>
              <textarea value={goals} onChange={e=>setGoals(e.target.value)} className="mt-1 block w-full border rounded p-2" rows={4} placeholder="Your goals"></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Profile photo</label>
              <input type="file" accept="image/*" onChange={onFile} className="mt-1" />
              {photoData && (
                <img src={photoData} alt="preview" className="mt-2 w-28 h-28 object-cover rounded" />
              )}
            </div>
            <div className="flex items-center space-x-2">
              <button type="submit" className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-400 text-white rounded">Save</button>
              {message && <div className="text-green-600">{message}</div>}
            </div>
          </form>

          <div className="mt-6">
            <h3 className="text-lg font-semibold">About</h3>
            <div className="mt-3">
              <div className="font-bold">{username || 'No username'}</div>
              <div className="text-sm text-gray-600">{bio}</div>
              <div className="mt-2 text-sm"><strong>Goals:</strong> {goals}</div>
            </div>
          </div>
        </div>

        <div className="md:w-1/3 mt-6 md:mt-0">
          <div className="bg-white rounded-2xl p-6 shadow text-center">
            <div className="text-sm text-gray-500">Current streak</div>
            <div className="mt-2">
              <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-tr from-red-500 to-yellow-400 flex items-center justify-center text-white text-3xl font-extrabold">
                {(() => {
                  const info = computeStreakForUser(session?.uid)
                  return info.streak
                })()}
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-600">Keep the habit — <span className="font-medium text-black">Keep Going!</span></div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow mt-4">
            <h4 className="font-medium">Your posts</h4>
            <div className="space-y-3 mt-3">
              {ownPosts.length === 0 && <div className="text-sm text-gray-500">No posts yet.</div>}
              {ownPosts.map(p => (
                <div key={p.id} className="flex items-center space-x-3">
                  <img src={p.imageData} alt="thumb" className="w-14 h-14 object-cover rounded" />
                  <div>
                    <div className="text-sm font-medium">{p.caption}</div>
                    <div className="text-xs text-gray-500">{new Date(p.date).toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
