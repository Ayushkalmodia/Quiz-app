import { useState, useEffect } from 'react'

function Question({ questionId, onAnswerSubmit }) {
  const [question, setQuestion] = useState(null)
  const [selectedOption, setSelectedOption] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [feedback, setFeedback] = useState(null)
  const [answerSubmitted, setAnswerSubmitted] = useState(false)

  const API_BASE = 'http://localhost:8000/api'

  useEffect(() => {
    fetchQuestion()
  }, [questionId])

  const fetchQuestion = async () => {
    try {
      setLoading(true)
      const response = await fetch(`${API_BASE}/questions/${questionId}`)
      if (!response.ok) {
        throw new Error('Question not found')
      }
      const data = await response.json()
      setQuestion(data)
      setSelectedOption(null)
      setFeedback(null)
      setAnswerSubmitted(false)
    } catch (err) {
      setError('Failed to load question')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async () => {
    if (selectedOption === null) return
    
    setSubmitting(true)
    const result = await onAnswerSubmit(questionId, selectedOption)
    setFeedback(result)
    setAnswerSubmitted(true)
    setSubmitting(false)
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
        <div className="animate-pulse">
          <div className="h-4 md:h-6 bg-gray-200 rounded w-3/4 mb-4 md:mb-6"></div>
          <div className="space-y-3 md:space-y-4 mb-4 md:mb-6">
            <div className="h-3 md:h-4 bg-gray-200 rounded"></div>
            <div className="h-3 md:h-4 bg-gray-200 rounded"></div>
            <div className="h-3 md:h-4 bg-gray-200 rounded"></div>
            <div className="h-3 md:h-4 bg-gray-200 rounded"></div>
          </div>
          <div className="h-10 md:h-12 bg-gray-200 rounded"></div>
        </div>
        <div className="text-center text-gray-500 mt-3 md:mt-4 text-sm md:text-base">
          Loading question...
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 md:p-6">
        <div className="text-center">
          <div className="text-red-600 text-base md:text-lg mb-4">{error}</div>
          <button 
            onClick={fetchQuestion}
            className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 mb-6 leading-tight">
        {question.question}
      </h2>
      
      <div className="space-y-4 mb-6">
        {question.options.map((option, index) => {
          const isCorrectAnswer = feedback?.correct && index === question.correct_answer
          const isSelected = selectedOption === index
          const isWrongAnswer = !feedback?.correct && isSelected
          
          const getOptionClass = () => {
            let baseClass = 'flex items-center p-4 md:p-5 border-2 rounded-lg cursor-pointer transition-all duration-200'
            
            if (answerSubmitted) {
              baseClass += isCorrectAnswer || isWrongAnswer ? ' border-green-500 bg-green-50' : ' border-gray-200 bg-gray-50'
              baseClass += ' cursor-not-allowed'
            } else if (isSelected) {
              baseClass += ' border-blue-500 bg-blue-50 shadow-sm'
            } else {
              baseClass += ' border-gray-200 hover:border-gray-300 hover:shadow-sm'
              baseClass += ' hover:scale-[1.02]'
            }
            
            return baseClass
          }
          
          return (
            <label
              key={index}
              className={getOptionClass()}
            >
              <input
                type="radio"
                name="answer"
                value={index}
                checked={selectedOption === index}
                onChange={(e) => setSelectedOption(parseInt(e.target.value))}
                disabled={answerSubmitted}
                className="mr-4 w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              />
              <span className="text-gray-700 text-base flex-1">{option}</span>
              {(answerSubmitted && feedback?.correct && index === question.correct_answer) && <span className="ml-auto text-green-600 font-medium text-lg">✓</span>}
              {(answerSubmitted && !feedback?.correct && selectedOption === index) && <span className="ml-auto text-red-600 font-medium text-lg">✗</span>}
            </label>
          )
        })}
      </div>
      
      {feedback && (
        <div className={`mb-4 p-3 rounded-lg text-center ${
          feedback.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {feedback.correct ? '✓ Correct!' : '✗ Incorrect'}
        </div>
      )}
      
      {!answerSubmitted ? (
        <button
          onClick={handleSubmit}
          disabled={selectedOption === null || submitting}
          className={`
            w-full py-3 px-6 rounded-lg font-medium transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
            ${selectedOption === null || submitting
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700 shadow-sm hover:shadow-md'
            }
          `}
        >
          {submitting ? 'Submitting...' : 'Submit Answer'}
        </button>
      ) : (
        <button
          onClick={() => onAnswerSubmit(questionId, selectedOption, true)}
          className="w-full py-3 px-6 bg-gray-600 text-white rounded-lg font-medium transition-all duration-200 hover:bg-gray-700 active:bg-gray-800 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
        >
          Next Question →
        </button>
      )}
    </div>
  )
}

export default Question
