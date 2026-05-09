import { useState } from 'react'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { supabase } from '../lib/supabaseClient'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'

export default function Teacher() {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const user = JSON.parse(localStorage.getItem('user'))
  
  const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY)

  const generateQuiz = async () => {
    if (!topic.trim()) return toast.error('Topic likho!')
    setLoading(true)
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro"})
      const prompt = `Create 2 MCQ and 2 short questions for topic: ${topic}. Return ONLY valid JSON: {"mcq":[{"q":"question","options":["opt1","opt2","opt3","opt4"],"ans":0}],"qa":[{"q":"question","ans":"answer"}]}`
      const result = await model.generateContent(prompt)
      const text = result.response.text()
      const cleanJson = text.replace(/```json|```/g, '').trim()
      const questions = JSON.parse(cleanJson)
      
      await supabase.from('ai_quizzes').insert({ 
        teacher_id: user.id, 
        topic, 
        questions,
        created_by: user.email 
      })
      toast.success('✅ AI Quiz ban gaya!')
      setTopic('')
    } catch (error) {
      toast.error('Error: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('user')
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="navbar bg-primary text-white shadow-lg">
        <div className="flex-1">
          <a className="btn btn-ghost text-xl">👩‍🏫 Madam AI Dashboard</a>
        </div>
        <div className="flex-none gap-2">
          <button onClick={handleLogout} className="btn btn-error btn-sm">Logout</button>
        </div>
      </div>
      <div className="p-6">
        <div className="card bg-white shadow-xl max-w-2xl mx-auto">
          <div className="card-body">
            <h2 className="text-2xl text-primary font-bold">🤖 AI Se Quiz Banao</h2>
            <p className="text-gray-600">Kisi bhi topic pe quiz generate karo automatically!</p>
            <input type="text" placeholder="Example: Computer Chapter 1, Pakistan Studies, etc." 
                   className="input input-bordered w-full mt-3" 
                   value={topic} onChange={e => setTopic(e.target.value)} />
            <button onClick={generateQuiz} disabled={loading} className="btn btn-primary mt-4">
              {loading ? <span className="loading loading-spinner"></span> : '✨ Generate Quiz'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}