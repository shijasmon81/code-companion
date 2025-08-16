# Code Companion

🧑‍💻 **Code Companion** — An AI-powered **multi-language** code explainer, debugger, and optimizer.

Built with **React + Vite + Monaco Editor** on the frontend and **FastAPI + OpenAI GPT-3.5-Turbo** on the backend.

---

## Features

* Explain code in **Python, JavaScript, C++, Java, C#, Go**, and more.
* Detect bugs and provide suggestions.
* Suggest code optimizations.
* Live Monaco Editor with syntax highlighting.
* Responsive, dark-themed UI.
* Placeholder in editor: `// ✨ Write your code here…`
* Loading indicator while analyzing code.

---

## Project Structure

```
code-companion/
├─ backend/
│  ├─ main.py
│  ├─ requirements.txt
│  └─ .env             # OPENAI_API_KEY=your_key_here
├─ frontend/
│  ├─ src/
│  │  ├─ App.jsx
│  │  └─ App.css
│  ├─ package.json
│  ├─ vite.config.js
│  └─ .env             # VITE_BACKEND_URL=http://localhost:8000
```

---

## Setup

### Backend

1. Navigate to backend folder:

```bash
cd backend
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Create `.env` file:

```
OPENAI_API_KEY=your_openai_api_key_here
```

4. Run backend:

```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

* Backend API available at **[http://localhost:8000](http://localhost:8000)**

---

### Frontend

1. Navigate to frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
```

3. Create `.env` file:

```
VITE_BACKEND_URL=http://localhost:8000
```

4. Start frontend:

```bash
npm run dev
```

* Frontend available at **[http://localhost:5173](http://localhost:5173)**

---

## Usage

1. Open frontend in your browser.
2. Select the programming language from the dropdown.
3. Write or paste code in the editor.
4. Choose a task: Explain, Debug, or Optimize.
5. Click **Analyze** to see AI-generated results.

---

## Tech Stack

* **Frontend:** React, Vite, Monaco Editor, Vanilla CSS
* **Backend:** FastAPI, Python, OpenAI API
* **AI:** OpenAI GPT-3.5-Turbo

---
