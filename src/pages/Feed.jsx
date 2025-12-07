import React, {useState, useEffect} from 'react'
import { loadPosts, addPost, loadUserPosts, addUserPost, loadProfile, getSession, deletePost, deleteUserPost, likePost, likeUserPost } from '../utils/storage'
import Card from '../components/Card'

function formatDate(d){
  const dt = new Date(d)
  return dt.toLocaleString()
}

export default function Feed(){
  const [imageData, setImageData] = useState(null)
  const [caption, setCaption] = useState('')
  const [posts, setPosts] = useState([])
  const [posting, setPosting] = useState(false)
  const profile = loadProfile()
  const session = getSession()

  useEffect(()=>{
    // load global feed (reverse chronological)
    setPosts(loadPosts().slice().reverse())
  },[])

  function onFile(e){
    const f = e.target.files && e.target.files[0]
    if(!f) return
    const reader = new FileReader()
    reader.onload = (ev)=> setImageData(ev.target.result)
    reader.readAsDataURL(f)
  }

  async function onPost(e){
    e.preventDefault()
    if(!imageData) return
    setPosting(true)
    // simulate short delay for nicer UX
    await new Promise(r => setTimeout(r, 500))
    const post = {
      id: Date.now(),
      imageData,
      caption,
      date: new Date().toISOString(),
      author: session?.uid || null,
      authorName: session?.name || null,
      likes: 0
    }
    // save to global feed and user-specific storage
    addPost(post)
    if(session?.uid) addUserPost(post, session.uid)
    setPosts([post, ...posts])
    setImageData(null)
    setCaption('')
    setPosting(false)
  }

  function onDelete(id){
    if(!confirm('Delete this post?')) return
    deletePost(id)
    if(session?.uid) deleteUserPost(id, session.uid)
    setPosts(posts.filter(p => p.id !== id))
  }

  function onLike(id){
    likePost(id)
    if(session?.uid) likeUserPost(id, session.uid)
    setPosts(prev => prev.map(p => p.id === id ? {...p, likes: (p.likes||0)+1} : p))
  }

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 text-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl font-semibold mb-4">Create a post</h2>
        <form onSubmit={onPost} className="space-y-4">
          <div className="flex items-center space-x-4">
            <label className="cursor-pointer bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-md text-sm transition">Select image
              <input type="file" accept="image/*" onChange={onFile} className="hidden" />
            </label>
            {imageData && <img src={imageData} alt="preview" className="w-32 h-32 object-cover rounded-lg border-2 border-gray-800" />}
            <div className="text-sm text-gray-400">Tip: share a clear workout photo or progress pic.</div>
          </div>

          <div>
            <textarea value={caption} onChange={e=>setCaption(e.target.value)} className="w-full bg-gray-800 text-white rounded p-3 placeholder-gray-400 transition" rows={3} placeholder="Write a caption... (show personality)"></textarea>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-400">Posting as <strong className="text-white">{profile?.username || session?.name || 'you'}</strong></div>
            <button type="submit" disabled={posting} className="px-5 py-2 bg-gradient-to-r from-red-500 to-red-400 text-white rounded-full font-semibold shadow hover:scale-105 transition-transform">{posting ? 'Posting...' : 'Post'}</button>
          </div>
        </form>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Feed</h2>
        <div className="space-y-4">
          {posts.length === 0 && <div className="text-gray-600">No posts yet.</div>}
          {posts.map(p => (
            <Card key={p.id} className="overflow-hidden">
              <div className="relative">
                <img src={p.imageData} alt="post" className="w-full max-h-96 object-cover" />
                <div className="absolute left-4 bottom-4 bg-black/60 text-white rounded px-3 py-2 text-sm max-w-[80%] font-medium">{p.caption}</div>
              </div>
              <div className="p-4 flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center space-x-3">
                  <div className="text-gray-700 text-sm font-medium">{p.authorName || (p.author ? p.author.slice(0,6) : 'Anonymous')}</div>
                  <div className="text-xs text-gray-400">· {formatDate(p.date)}</div>
                </div>
                <div className="flex items-center space-x-3">
                  <button onClick={()=>onLike(p.id)} className="text-sm text-gray-600 hover:text-blue-500 transition">👍 <span className="ml-1">{p.likes || 0}</span></button>
                  {session?.uid === p.author && (
                    <button onClick={()=>onDelete(p.id)} className="text-sm text-red-600">Delete</button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
