# Eventbrite Clone

Eventbrite is a full-stack event management app with a Flask backend and a React/Vite frontend. Users can register, log in, create events, define ticket types, book events, manage wishlists, and leave reviews after attending an event.

## Stack

- Frontend: React, Vite, Tailwind CSS
- Backend: Flask, Flask-JWT-Extended, Flask-Migrate, SQLAlchemy
- Database: SQLite for local development

## Project Structure

```text
.
├── backend
│   ├── app.py
│   ├── requirements.txt
│   ├── migrations/
│   └── .env
└── frontend
    ├── package.json
    ├── src/
    └── config.json
```

## Prerequisites

- Python 3.11+ or 3.12
- Node.js 18+ and npm

## Backend Setup

Open a terminal in the repo root, then run:

```bash
cd backend
pipenv install
pipenv shell
pip install -r requirements.txt
```

The backend is configured for local SQLite by default through `backend/.env`:

```env
DATABASE_URL=sqlite:///app.db
```

With Flask, that SQLite database is created in:

```text
backend/instance/app.db
```

### Run database migrations

From `backend/` with the virtual environment activated:

```bash
export FLASK_APP=app.py

flask db init
flask db migrate -m "initial migration"
flask db upgrade
```

That creates the local SQLite database and applies the schema.

### Start the backend server

```bash
export FLASK_APP=app.py
flask run
```

The backend will run on:

```text
http://127.0.0.1:5000
```


## Frontend Setup

Open a second terminal in the repo root:

```bash
cd frontend
npm install
```

The frontend API target is configured in `frontend/config.json` and should point to the local Flask server:

```json
{
  "server_url": "http://127.0.0.1:5000"
}
```

### Start the frontend dev server

```bash
npm run dev
```

The frontend will run on:

```text
http://localhost:5173
```


## Notes

- Local development uses SQLite, not Postgres.
- The frontend expects the backend to be running on `http://127.0.0.1:5000`.
- If you change backend routes or ports, update `frontend/config.json`.
- Reviews can only be submitted after a user has attended an event and the event has ended.

## License

MIT License

Copyright © 2026 Wendy Kariuki
