# TaskFlow — Task Manager App

A clean, full-stack task manager built with Flask + Vanilla JS + Bootstrap.

## Live Demo
- **App:** https://bojack.pythonanywhere.com/login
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
| Database | SQLite (dev) / persistent SQLite (prod) |
| Auth | Flask-Bcrypt + Flask sessions |
| Frontend | Vanilla JS + Bootstrap 5 |
| Deployment | PythonAnywhere |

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

## Secret Key & Security
- **Production:** The `SECRET_KEY` is set securely via the WSGI configuration file on PythonAnywhere and never appears in the codebase or version control
- **Local development:** A dummy fallback key `'dev-secret-change-in-prod'` is used, which is safe since it only runs on your local machine and is never used in production
- The app reads the key via `os.environ.get('SECRET_KEY', 'dev-secret-change-in-prod')` — production always uses the environment variable, the fallback is dev-only

## Assumptions & Technical Decisions

* **SQLite for Database Storage**: Used SQLite for both development and production. It requires zero configuration on PythonAnywhere, keeps the project lightweight, and is perfectly suited for an application of this scale.
* **Flask Built-in Sessions**: Used Flask's default session handling for user authentication. Since the application is a monolith combining the frontend and backend, standard cookie sessions are highly secure and kept the authentication logic clean.
* **No Frontend Frameworks**: Avoided complex JavaScript frameworks to keep the deployment simple and lightweight, relying instead on clean Bootstrap styling and standard HTML forms.
* **Full Custom Backend**: Implemented a complete Flask and SQLAlchemy backend to handle secure password hashing, user registration, and live data persistence.
* **Kanban Board Layout**: Opted for a visual three-column board layout (Todo, In Progress, Done) instead of a simple flat list to provide an intuitive, user-friendly interface for managing task states.

## AI Disclosure
LLM was used to assist with code generation for this project. Per the assignment rules, backend implementation is therefore mandatory and has been included.