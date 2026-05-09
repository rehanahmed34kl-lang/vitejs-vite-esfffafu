import { Link } from 'react-router-dom'
import { logout } from '../lib/auth'

export default function Home() {
  const user = JSON.parse(localStorage.getItem('user'))
  
  const handleLogout = () => {
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="navbar bg-primary text-white shadow-lg">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">🏠 Welcome {user?.name}</a>
        </div>
        <div className="flex-none gap-2">
          <Link to="/profile" className="btn btn-secondary btn-sm">👤 Profile</Link>
          <button onClick={handleLogout} className="btn btn-error btn-sm">🚪 Logout</button>
        </div>
      </div>
      <div className="p-6">
        <h1 className="text-3xl font-bold text-primary">Student Dashboard</h1>
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title">📝 Upcoming Quizzes</h2>
              <p>Naye quizzes yahan show honge</p>
            </div>
          </div>
          <div className="card bg-white shadow-xl">
            <div className="card-body">
              <h2 className="card-title">📊 Your Progress</h2>
              <p>Result aur performance</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}