# AI Email Assistant

Full-stack email assistant with:

- email summarization
- urgency detection
- reply suggestion generation

## Stack

- `frontend/`: HTML + CSS + JavaScript
- `backend/`: FastAPI + OpenRouter

## Backend setup

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8080
```

The backend uses:

- model: `openai/gpt-5-nano`
- temperature: `0.1`

## Frontend setup

Open [frontend/index.html](/c:/Users/Ahex-Tech/Desktop/ai_email_assistant/AI-EMAIL-ASSISTANT/frontend/index.html) in a browser, or serve the folder with a small static server.

Example:

```bash
cd frontend
python -m http.server 5500
```

## Guardrails

- request validation with Pydantic
- response validation with Pydantic
- input sanitization
- strict JSON response handling
- prompt-injection resistance in the system prompt
- safe error messages

## API

`POST /api/analyze-email`

Request:

```json
{
  "subject": "Urgent: Contract update",
  "emailText": "Please review the contract before 5 PM today..."
}
```

Response:

```json
{
  "summary": "The sender needs a contract review before 5 PM today.",
  "urgency": "high",
  "urgencyReason": "A same-day deadline creates time pressure.",
  "replySuggestion": "Thanks for sending this. I will review the contract and share an update before 5 PM today.",
  "needsHumanReview": false
}
```
