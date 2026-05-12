# Web Development Quiz Questions
# Beginner-friendly questions covering full-stack development topics

quiz_questions = [
    {
        "id": 1,
        "question": "What is the primary purpose of React's useState hook?",
        "options": [
            "To fetch data from APIs",
            "To manage component state",
            "To handle routing",
            "To style components"
        ],
        "correct_answer": 1
    },
    {
        "id": 2,
        "question": "Which HTTP method is typically used to retrieve data from a server?",
        "options": ["POST", "PUT", "GET", "DELETE"],
        "correct_answer": 2
    },
    {
        "id": 3,
        "question": "What does CSS stand for?",
        "options": [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        "correct_answer": 2
    },
    {
        "id": 4,
        "question": "Which Git command creates a new repository?",
        "options": ["git init", "git clone", "git add", "git commit"],
        "correct_answer": 0
    },
    {
        "id": 5,
        "question": "What is the main purpose of REST APIs?",
        "options": [
            "To store user passwords",
            "To enable communication between systems",
            "To style web pages",
            "To compile JavaScript code"
        ],
        "correct_answer": 1
    },
    {
        "id": 6,
        "question": "Which data format is most commonly used with APIs?",
        "options": ["XML", "HTML", "JSON", "CSV"],
        "correct_answer": 2
    },
    {
        "id": 7,
        "question": "What is JWT commonly used for in web development?",
        "options": [
            "Database queries",
            "Authentication tokens",
            "CSS preprocessing",
            "JavaScript bundling"
        ],
        "correct_answer": 1
    },
    {
        "id": 8,
        "question": "Which JavaScript method adds an element to the end of an array?",
        "options": ["push()", "pop()", "shift()", "unshift()"],
        "correct_answer": 0
    },
    {
        "id": 9,
        "question": "What is a primary key in a database table?",
        "options": [
            "A foreign key reference",
            "A unique identifier for each record",
            "An index for faster queries",
            "A temporary field"
        ],
        "correct_answer": 1
    },
    {
        "id": 10,
        "question": "Which React lifecycle method was replaced by useEffect in functional components?",
        "options": [
            "render()",
            "componentDidMount()",
            "constructor()",
            "setState()"
        ],
        "correct_answer": 1
    }
]

def get_total_questions():
    """Return the total number of questions"""
    return len(quiz_questions)

def get_question_by_id(question_id):
    """Get a specific question by ID without correct answer"""
    if 1 <= question_id <= len(quiz_questions):
        question = quiz_questions[question_id - 1]
        return {
            "id": question["id"],
            "question": question["question"],
            "options": question["options"]
        }
    return None

def validate_answer(question_id, selected_option):
    """Validate an answer and return if it's correct"""
    if 1 <= question_id <= len(quiz_questions):
        question = quiz_questions[question_id - 1]
        return question["correct_answer"] == selected_option
    return False
