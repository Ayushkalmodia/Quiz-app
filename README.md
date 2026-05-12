# Full Stack Quiz

Small full-stack quiz app built with React, FastAPI, and Tailwind CSS.

The app displays one question at a time, tracks score progress, and validates answers on the backend so correct answers are never exposed to the frontend.

## Tech Stack

* React + Vite
* FastAPI
* Tailwind CSS

## Features

* 10 web development quiz questions
* Progress tracking
* Server-side answer validation
* Summary screen with final score

## Run Locally

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## API Endpoints

* `GET /api/questions/{id}` - Get question
* `POST /api/answer` - Submit answer
* `GET /api/score` - Get progress
* `GET /api/reset` - Reset quiz

## Screenshots

### Quiz Screen

![Quiz Screen](https://github.com/user/repo/raw/main/screenshot.png)
*Main quiz interface showing question, options, and progress tracking*

### Results Screen

![Results Screen](https://github.com/user/repo/raw/main/complete.png)
*Final results screen with score, percentage, and performance feedback*

## 🏗 Architecture

### Design Principles
- **Simplicity**: Intentionally basic for demonstration purposes
- **Security**: Answer validation handled server-side only
- **Performance**: In-memory storage for optimal speed
- **Maintainability**: Clear separation of concerns

### Data Flow
1. **Frontend** requests questions from backend (no answers included)
2. **User** selects answer and submits to backend
3. **Backend** validates answer against correct answer
4. **Backend** returns validation result and updated score
5. **Frontend** displays feedback and progresses to next question

### Security Considerations
- ✅ Answers never exposed to frontend
- ✅ Server-side score validation
- ✅ No client-side score manipulation possible
- ✅ CORS properly configured for development

## 📝 Quiz Content

The application includes 7 diverse questions covering:
- **Geography**: World capitals and oceans
- **Science**: Planetary knowledge
- **Mathematics**: Basic arithmetic
- **Art**: Famous paintings and artists
- **History**: Major world events

Questions are easily modifiable in `backend/main.py` under the `quiz_questions` array.

## 🔧 Development Notes

### Intentional Simplifications
- **Single User**: Hardcoded user ID for demo purposes
- **In-Memory Storage**: Data resets on server restart
- **No Authentication**: Simplified for assignment scope
- **Basic Error Handling**: Focused on core functionality

### Production Considerations
For production deployment, consider:
- Database integration (PostgreSQL, MongoDB)
- User authentication system
- Persistent session management
- Enhanced error handling
- Comprehensive logging
- Unit and integration tests

## 🎯 Learning Outcomes

This project demonstrates:
- Full-stack development with modern frameworks
- RESTful API design and implementation
- Frontend state management and UX design
- Security best practices (answer validation)
- Responsive design and accessibility
- Clean code principles and maintainability

---

**Built as a demonstration of full-stack development capabilities for take-home assignments.**
