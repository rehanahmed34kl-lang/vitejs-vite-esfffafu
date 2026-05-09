import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const nav = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    const { data, error } = await supabase.from('students').select('*').eq('email', email).single()
    if (error || data?.password !== password) return toast.error('Ghalat email ya password')
    localStorage.setItem('user', JSON.stringify(data))
    toast.success('Login ho gaya!')
    if (data.role === 'teacher') nav('/teacher')
    else nav('/home')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
      <div className="card w-96 bg-white shadow-2xl">
        <div className="card-body">
          <h2 className="card-title text-primary text-2xl justify-center">📚 ClassMate Login</h2>
          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email" className="input input-bordered w-full mb-3" 
                   value={email} onChange={e => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" className="input input-bordered w-full mb-3" 
                   value={password} onChange={e => setPassword(e.target.value)} required />
            <button className="btn btn-primary w-full">Login</button>
          </form>
          <p className="text-center text-sm mt-3">Test: student@example.com / student123</p>
        </div>
      </div>
    </div>
  )
}