// LocalStorage helpers for profile, posts, and simple auth/session
const PROFILE_KEY = 'dryv_profile'
const POSTS_KEY = 'dryv_posts'
const USER_PREFIX = 'dryv_user_'
const USERS_KEY = 'dryv_users'
const SESSION_KEY = 'dryv_session'

export function loadProfile(){
  try{
    const raw = localStorage.getItem(PROFILE_KEY)
    return raw ? JSON.parse(raw) : null
  }catch(e){
    console.error('loadProfile', e)
    return null
  }
}

export function saveProfile(profile){
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile))
}

// Per-user helpers: if uid provided, store under `dryv_user_<uid>_profile` and posts similarly.
function userKey(uid, key){
  if(!uid) return key
  return `${USER_PREFIX}${uid}_${key}`
}

export function loadUserProfile(uid){
  try{
    const raw = localStorage.getItem(userKey(uid, 'profile'))
    return raw ? JSON.parse(raw) : null
  }catch(e){
    console.error('loadUserProfile', e)
    return null
  }
}

export function saveUserProfile(profile, uid){
  if(!uid) return saveProfile(profile)
  localStorage.setItem(userKey(uid, 'profile'), JSON.stringify(profile))
}

export function loadUserPosts(uid){
  try{
    const raw = localStorage.getItem(userKey(uid, 'posts'))
    return raw ? JSON.parse(raw) : []
  }catch(e){
    console.error('loadUserPosts', e)
    return []
  }
}

export function saveUserPosts(posts, uid){
  if(!uid) return savePosts(posts)
  localStorage.setItem(userKey(uid, 'posts'), JSON.stringify(posts))
}

export function addUserPost(post, uid){
  if(!uid) return addPost(post)
  const posts = loadUserPosts(uid)
  posts.push(post)
  saveUserPosts(posts, uid)
}

export function deleteUserPost(id, uid){
  if(!uid) return deletePost(id)
  const posts = loadUserPosts(uid).filter(p => p.id !== id)
  saveUserPosts(posts, uid)
}

export function likeUserPost(id, uid){
  if(!uid) return likePost(id)
  const posts = loadUserPosts(uid).map(p => p.id === id ? {...p, likes: (p.likes||0)+1} : p)
  saveUserPosts(posts, uid)
}

// Routine (per-user)
export function loadUserRoutine(uid){
  if(!uid) return null
  try{
    const raw = localStorage.getItem(userKey(uid, 'routine'))
    return raw ? JSON.parse(raw) : {days:{}}
  }catch(e){
    console.error('loadUserRoutine', e)
    return {days:{}}
  }
}

export function saveUserRoutine(routine, uid){
  if(!uid) return
  localStorage.setItem(userKey(uid, 'routine'), JSON.stringify(routine))
}

export function loadPosts(){
  try{
    const raw = localStorage.getItem(POSTS_KEY)
    return raw ? JSON.parse(raw) : []
  }catch(e){
    console.error('loadPosts', e)
    return []
  }
}

export function savePosts(posts){
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
}

export function addPost(post){
  const posts = loadPosts()
  posts.push(post)
  savePosts(posts)
}

export function deletePost(id){
  const posts = loadPosts().filter(p => p.id !== id)
  savePosts(posts)
}

export function likePost(id){
  const posts = loadPosts().map(p => {
    if(p.id === id){
      return {...p, likes: (p.likes || 0) + 1}
    }
    return p
  })
  savePosts(posts)
}

export function clearAll(){
  localStorage.removeItem(PROFILE_KEY)
  localStorage.removeItem(POSTS_KEY)
}

// Users & session (simple client-side only)
export function loadUsers(){
  try{
    const raw = localStorage.getItem(USERS_KEY)
    return raw ? JSON.parse(raw) : []
  }catch(e){
    console.error('loadUsers', e)
    return []
  }
}

export function saveUsers(users){
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export function registerUser({name, email, password}){
  const users = loadUsers()
  if(users.find(u => u.email === email)){
    throw new Error('Email already registered')
  }
  const user = {id: Date.now(), name, email, password}
  users.push(user)
  saveUsers(users)
  return user
}

export function authenticateUser({email, password}){
  const users = loadUsers()
  const user = users.find(u => u.email === email && u.password === password)
  return user || null
}

export function setSession(user){
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

export function getSession(){
  try{
    const raw = localStorage.getItem(SESSION_KEY)
    return raw ? JSON.parse(raw) : null
  }catch(e){
    return null
  }
}

export function clearSession(){
  localStorage.removeItem(SESSION_KEY)
}

// Compute streak from a list of posts (optionally filtered posts)
export function computeStreak(postsArg){
  const posts = postsArg || loadPosts()
  if(posts.length === 0) return {streak:0, lastPost:null}

  // extract unique dates in yyyy-mm-dd
  const dateSet = new Set(posts.map(p => (new Date(p.date)).toISOString().slice(0,10)))
  let streak = 0
  let cursor = new Date()
  while(true){
    const key = cursor.toISOString().slice(0,10)
    if(dateSet.has(key)){
      streak += 1
      cursor.setDate(cursor.getDate() - 1)
    } else break
  }

  const sorted = posts.slice().sort((a,b) => new Date(b.date) - new Date(a.date))
  const lastPost = sorted[0] ? new Date(sorted[0].date) : null
  return {streak, lastPost}
}

export function computeStreakForUser(userId){
  if(!userId) return {streak:0, lastPost:null}
  // prefer per-user stored posts
  const posts = loadUserPosts(userId)
  return computeStreak(posts)
}
