from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any
from questions import (
    quiz_questions, 
    get_total_questions, 
    get_question_by_id, 
    validate_answer
)

app = FastAPI()

# Enable CORS for frontend development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Simplified single-user in-memory approach
# This is intentionally basic for a demo/assignment scenario:
# - No database required for quick setup
# - Single user tracked by hardcoded ID
# - Data resets on server restart
# - Suitable for demonstration purposes only

class QuestionResponse(BaseModel):
    id: int
    question: str
    options: List[str]

class AnswerRequest(BaseModel):
    question_id: int
    selected_option: int

class AnswerResponse(BaseModel):
    correct: bool
    score: int
    total_questions: int

# Track user progress in memory (resets on server restart)
user_scores: Dict[str, Dict[str, Any]] = {}

@app.get("/api/questions/{question_id}", response_model=QuestionResponse)
def get_question(question_id: int):
    """Get a specific question without revealing correct answer"""
    question = get_question_by_id(question_id)
    if not question:
        from fastapi import HTTPException
        raise HTTPException(status_code=404, detail="Question not found")
    
    return QuestionResponse(
        id=question["id"],
        question=question["question"],
        options=question["options"]
    )

@app.post("/api/answer", response_model=AnswerResponse)
def submit_answer(answer: AnswerRequest):
    """Submit an answer and get validation result"""
    user_id = "default_user"
    
    if user_id not in user_scores:
        user_scores[user_id] = {"score": 0, "answered": []}
    
    if answer.question_id in user_scores[user_id]["answered"]:
        from fastapi import HTTPException
        raise HTTPException(status_code=400, detail="Question already answered")
    
    is_correct = validate_answer(answer.question_id, answer.selected_option)
    
    if is_correct:
        user_scores[user_id]["score"] += 1
    
    user_scores[user_id]["answered"].append(answer.question_id)
    
    return AnswerResponse(
        correct=is_correct,
        score=user_scores[user_id]["score"],
        total_questions=get_total_questions()
    )

@app.get("/api/score")
def get_score():
    """Get current user score and progress"""
    user_id = "default_user"
    
    if user_id not in user_scores:
        return {"score": 0, "total_questions": get_total_questions(), "answered": []}
    
    return {
        "score": user_scores[user_id]["score"],
        "total_questions": get_total_questions(),
        "answered": user_scores[user_id]["answered"]
    }

@app.get("/api/reset")
def reset_quiz():
    """Reset user progress and start over"""
    user_id = "default_user"
    user_scores[user_id] = {"score": 0, "answered": []}
    return {"message": "Quiz reset successfully"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
