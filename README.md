# Full Stack Quiz App

Small full-stack quiz app built with React, FastAPI, and Tailwind CSS.

The app displays one question at a time, tracks progress, and validates answers on the backend so correct answers are never exposed to the frontend.

## Tech Stack

* React + Vite
* FastAPI
* Tailwind CSS

## Features

* 10 web development quiz questions
* Progress tracking
* Server-side answer validation
* Final score summary
* Responsive layout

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

* `GET /api/questions/{id}`
* `POST /api/answer`
* `GET /api/reset`

## Screenshots

### Quiz Screen

![Quiz Screen](./screenshots/quiz-screen.png)

### Answer Feedback

![Answer Feedback](./screenshots/answer-feedback.png)

### Results Screen

![Results Screen](./screenshots/results-screen.png)

## Notes

* Uses in-memory storage only
* Questions are stored separately in `questions.py`
* Built as a small take-home assignment project
