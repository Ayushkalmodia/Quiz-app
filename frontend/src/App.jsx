import { useState, useEffect } from 'react'
import Question from './components/Question'
import Summary from './components/Summary'
import './App.css'

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(1)
  const [score, setScore] = useState(0)
  const [totalQuestions, setTotalQuestions] = useState(10)
  const [answeredQuestions, setAnsweredQuestions] = useState([])
  const [quizComplete, setQuizComplete] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_BASE = 'http://localhost:8000/api'

  useEffect(() => {
    fetchScore()
  }, [])

  const fetchScore = async () => {
    try {
      const response = await fetch(`${API_BASE}/score`)
      const data = await response.json()
      setScore(data.score)
      setAnsweredQuestions(data.answered)
      
      if (data.answered.length >= totalQuestions) {
        setQuizComplete(true)
      } else {
        const nextQuestion = findNextQuestion(data.answered)
        setCurrentQuestion(nextQuestion)
      }
    } catch (err) {
      setError('Failed to connect to backend')
    } finally {
      setLoading(false)
    }
  }

  const findNextQuestion = (answered) => {
    for (let i = 1; i <= totalQuestions; i++) {
      if (!answered.includes(i)) return i
    }
    return 1
  }

  const handleAnswerSubmit = async (questionId, selectedOption, isNext = false) => {
    if (isNext) {
      const nextQuestion = findNextQuestion([...answeredQuestions, questionId])
      setCurrentQuestion(nextQuestion)
      return
    }

    try {
      const response = await fetch(`${API_BASE}/answer`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          question_id: questionId,
          selected_option: selectedOption
        })
      })
      
      const data = await response.json()
      setScore(data.score)
      
      const newAnswered = [...answeredQuestions, questionId]
      setAnsweredQuestions(newAnswered)
      
      if (newAnswered.length >= totalQuestions) {
        setQuizComplete(true)
      }
      
      return data
    } catch (err) {
      setError('Failed to submit answer')
    }
  }

  const handleReset = async () => {
    try {
      await fetch(`${API_BASE}/reset`)
      setScore(0)
      setAnsweredQuestions([])
      setCurrentQuestion(1)
      setQuizComplete(false)
      setError(null)
    } catch (err) {
      setError('Failed to reset quiz')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading quiz...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-4">{error}</div>
          <button 
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (quizComplete) {
    return (
      <Summary 
        score={score} 
        totalQuestions={totalQuestions} 
        onReset={handleReset}
      />
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-6 md:py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <header className="mb-8 text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Quiz App</h1>
          
          <div className="mb-6">
            <div className="text-base md:text-lg font-medium text-gray-700 mb-3">
              Question {currentQuestion} of {totalQuestions}
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div 
                className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(answeredQuestions.length / totalQuestions) * 100}%` }}
              ></div>
            </div>
            
            <div className="text-sm md:text-base text-gray-600">
              Score: {score}/{answeredQuestions.length} answered
            </div>
          </div>
        </header>
        
        <main>
          <Question 
            questionId={currentQuestion}
            onAnswerSubmit={handleAnswerSubmit}
          />
        </main>
      </div>
    </div>
  )
}

export default App
