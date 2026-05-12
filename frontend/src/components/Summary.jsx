function Summary({ score, totalQuestions, onReset }) {
  const percentage = Math.round((score / totalQuestions) * 100)
  
  const scoreMessage = percentage >= 90 ? "Excellent work! 🌟" :
                    percentage >= 80 ? "Great job! 🎉" :
                    percentage >= 70 ? "Good effort! 👍" :
                    percentage >= 60 ? "Nice attempt! 😊" :
                    percentage >= 40 ? "Keep practicing! 📚" :
                    "Don't give up! 💪"
  
  const scoreColor = percentage >= 80 ? "text-green-600" :
                   percentage >= 60 ? "text-blue-600" :
                   percentage >= 40 ? "text-yellow-600" :
                   "text-red-600"
  
  const progressColor = percentage >= 80 ? "bg-green-500" :
                       percentage >= 60 ? "bg-blue-500" :
                       percentage >= 40 ? "bg-yellow-500" :
                       "bg-red-500"

  return (
    <div className="min-h-screen bg-gray-50 py-6 md:py-8">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-lg shadow-md p-6 md:p-8 text-center">
          <div className="mb-6 md:mb-8">
            <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Quiz Complete!</div>
            
            <div className={`text-5xl md:text-6xl font-bold mb-4 ${scoreColor}`}>
              {score}/{totalQuestions}
            </div>
            
            <div className="text-2xl md:text-3xl text-gray-600 mb-4">
              {percentage}%
            </div>
            
            <div className="text-lg md:text-xl text-gray-700 font-medium">
              {scoreMessage}
            </div>
          </div>
          
          <div className="mb-6 md:mb-8">
            <div className="w-full bg-gray-200 rounded-full h-4 md:h-6 mb-4">
              <div 
                className={`h-4 md:h-6 rounded-full transition-all duration-700 ${progressColor}`}
                style={{ width: `${percentage}%` }}
              ></div>
            </div>
            
            <div className="text-sm md:text-base text-gray-500">
              {score} correct out of {totalQuestions} questions
            </div>
          </div>
          
          <div className="flex justify-center">
            <button
              onClick={onReset}
              className="px-8 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Summary
