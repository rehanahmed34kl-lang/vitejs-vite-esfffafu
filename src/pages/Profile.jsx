import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

export default function Profile() {
  const [uploading, setUploading] = useState(false)
  const user = JSON.parse(localStorage.getItem('user'))

  const uploadAvatar = async (event) => {
    try {
      setUploading(true)
      const file = event.target.files[0]
      if (!file) return
      
      const fileExt = file.name.split('.').pop()
      const fileName = `${user.id}-${Date.now()}.${fileExt}`
      
      const { error } = await supabase.storage.from('avatars').upload(fileName, file)
      if (error) throw error
      
      toast.success('Photo upload ho gayi!')
    } catch (error) {
      toast.error('Error: ' + error.message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <Link to="/home" className="btn btn-ghost mb-4">← Back</Link>
      <div className="card bg-white shadow-xl max-w-md mx-auto">
        <div className="card-body">
          <h1 className="text-2xl text-primary font-bold">👤 My Profile</h1>
          <div className="divider"></div>
          <p><strong>Name:</strong> {user?.name}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Roll No:</strong> {user?.roll_no || 'Not assigned'}</p>
          <p><strong>Role:</strong> {user?.role}</p>
          <div className="form-control mt-4">
            <label className="label">Upload Profile Photo</label>
            <input type="file" accept="image/*" onChange={uploadAvatar} disabled={uploading} 
                   className="file-input file-input-bordered file-input-primary" />
            {uploading && <span className="loading loading-spinner loading-sm mt-2"></span>}
          </div>
        </div>
      </div>
    </div>
  )
}