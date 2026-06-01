# TaskFlow — Task Manager App

A clean, full-stack task manager built with Flask + Vanilla JS + Bootstrap.

## Live Demo
- **Frontend (+ Backend):** _[your Render URL here]_

## Features
- **Auth:** Register & login with hashed passwords (bcrypt), server-side sessions
- **Tasks:** Create, edit, delete tasks across three stages — Todo, In Progress, Done
- **Kanban Board:** Three-column board with one-click stage transitions
- **Responsive:** Works on mobile and desktop
- **Loading & Error States:** Spinners on all async actions, error alerts, empty states per column

## Tech Stack
| Layer | Choice |
|-------|--------|
| Backend | Python + Flask |
| Database | SQLite (dev) / PostgreSQL (prod) |
| Auth | Flask-Bcrypt + Flask sessions |
| Frontend | Vanilla JS + Bootstrap 5 |
| Deployment | Render |

## Running Locally

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/taskflow.git
cd taskflow

# 2. Create virtual env
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Run
flask run
```

Visit `http://localhost:5000`

## Assumptions & Tradeoffs
- **SQLite for local dev, PostgreSQL for prod** — simple setup, easy to swap via `DATABASE_URL` env var
- **Server-side sessions** chosen over JWT for simplicity; works well for a monolithic Flask app
- **No frontend framework** — Vanilla JS keeps the bundle zero and aligns with the assignment's simplicity goal
- **Backend is mandatory** since AI tools (Claude) were used during development, per assignment rules
- **Kanban-only UI** — chose a board view over a list view since it maps naturally to the three-stage model

## AI Disclosure
LLM was used to assist with code generation for this project. Per the assignment rules, backend implementation is therefore mandatory and has been included.
