// Sample seed data loader for local development
+import { saveProfile, savePosts, setSession } from './utils/storage'
+
+export function loadSampleData(){
+  const sampleProfile = {
+    username: 'fit_amy',
+    bio: 'Lifting heavy and learning form',
+    goals: 'Bench 200, run a 10K',
+    photoData: null
+  }
+
+  const now = Date.now()
+  const posts = [
+    {
+      id: now - 1000 * 60 * 60 * 24 * 2,
+      imageData: '',
+      caption: 'Great leg day!',
+      date: new Date(now - 1000 * 60 * 60 * 24 * 2).toISOString(),
+      author: 'amy@example.com',
+      likes: 3
+    },
+    {
+      id: now - 1000 * 60 * 60 * 24,
+      imageData: '',
+      caption: 'Morning run — feeling good',
+      date: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
+      author: 'amy@example.com',
+      likes: 5
+    },
+    {
+      id: now,
+      imageData: '',
+      caption: 'PR on deadlift today!',
+      date: new Date(now).toISOString(),
+      author: 'amy@example.com',
+      likes: 12
+    }
+  ]
+
+  saveProfile(sampleProfile)
+  savePosts(posts)
+  // set a session for the sample user so UI reflects logged-in state
+  setSession({id: 1, name: 'Amy', email: 'amy@example.com'})
+}
+
+// expose small helper for the Nav button
+if(typeof window !== 'undefined'){
+  window.__dryv_loadSample = loadSampleData
+}
+
+export default loadSampleData
