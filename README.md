# clinic-agenda

Simple React + Django prototype of a medical clinic agenda for registering doctors, patients and appointments.

The backend is a Django REST Framework API backed by SQLite. The frontend is a React single-page app built with Vite that talks to that API.

## Features

- **Doctors**: register doctors with name, CRM (format `CRM/UF 123456`) and specialty.
- **Patients**: register patients with name, CPF, date of birth and phone number. The API masks the CPF in responses (only the last 2 digits are shown).
- **Appointments**: schedule appointments between a doctor and a patient, with a status of `Scheduled`, `Completed` or `Cancelled`.
  - A doctor cannot have two active (non-cancelled) appointments at the same date and time.
  - Appointments cannot be scheduled in the past.
- **Seed data**: a management command fills the database with fake Brazilian data (Faker `pt_BR`).

## Tech stack

| Layer    | Tools                                                                 |
| -------- | --------------------------------------------------------------------- |
| Backend  | Python 3.14, Django 6.1, Django REST Framework, django-cors-headers, SQLite |
| Frontend | React 19, React Router, Vite 8, ESLint                                |
| Tests    | pytest, pytest-django                                                 |

## Prerequisites

- Python 3.14
- Node.js 22 (Vite 8 requires Node 20.19+ or 22.12+) and npm

## Getting started

Run the backend and the frontend in two separate terminals.

### 1. Backend (Django API)

```bash
cd backend

# Create and activate a virtual environment
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create the database
python manage.py migrate

# (Optional) Fill the database with fake doctors and patients
python manage.py populate

# (Optional) Create a user for the Django admin at /admin
python manage.py createsuperuser

# Start the server
python manage.py runserver
```

The API is now available at <http://localhost:8000/api/>.

> ⚠️ `python manage.py populate` **deletes all existing doctors, patients and appointments** before creating 10 doctors and 50 patients. It does not create appointments.

### 2. Frontend (React app)

```bash
cd frontend

# Install dependencies
npm install

# Configure the API URL (skip if frontend/.env already exists)
cp .env.example .env

# Start the dev server
npm run dev
```

The app is now available at <http://localhost:5173>.

## Configuration

| Where                       | Setting                | Default                      | Purpose                                         |
| --------------------------- | ---------------------- | ---------------------------- | ----------------------------------------------- |
| `frontend/.env`             | `VITE_API_URL`         | `http://localhost:8000/api`  | Base URL the frontend uses to call the API      |
| `backend/core/settings.py`  | `CORS_ALLOWED_ORIGINS` | `http://localhost:5173`      | Origins allowed to call the API from a browser  |
| Environment                 | `DJANGO_SECRET_KEY`    | random key per start (DEBUG only) | Django secret key; required when `DJANGO_DEBUG` is off |
| Environment                 | `DJANGO_DEBUG`         | `True`                       | Set to `false` to turn debug mode off           |

If you run the frontend on another port or host, add it to `CORS_ALLOWED_ORIGINS`.

## API endpoints

All endpoints are standard DRF `ModelViewSet`s, so each one supports list, create, retrieve, update, partial update and delete.

| Resource     | Collection           | Item                      |
| ------------ | -------------------- | ------------------------- |
| Doctors      | `/api/doctors/`      | `/api/doctors/{id}/`      |
| Patients     | `/api/patients/`     | `/api/patients/{id}/`     |
| Appointments | `/api/appointments/` | `/api/appointments/{id}/` |

You can browse the API in the browser at <http://localhost:8000/api/> thanks to DRF's browsable API. The Django admin is at <http://localhost:8000/admin/>.

## Frontend pages

| Route           | Page                                          |
| --------------- | --------------------------------------------- |
| `/`             | Home                                          |
| `/patients`     | Patient list and registration form            |
| `/doctors`      | Doctor list and registration form             |
| `/appointments` | Appointment list and scheduling form          |
| `/about`        | About                                         |

## Running tests and lint

```bash
# Backend tests (from backend/, with the virtual environment active)
pytest

# Frontend lint (from frontend/)
npm run lint
```

## Project structure

```text
clinic-agenda/
├── backend/
│   ├── manage.py
│   ├── requirements.txt            # Python dependencies
│   ├── pyproject.toml              # pytest configuration
│   ├── core/                       # Django project: settings, root URLs, WSGI/ASGI
│   │   ├── settings.py
│   │   └── urls.py                 # Registers the API router under /api/
│   └── clinic_agenda/              # Main Django app
│       ├── models.py               # Doctor, Patient, Appointment
│       ├── serializers.py          # DRF serializers (CPF masking and appointment validation)
│       ├── views.py                # DRF ViewSets
│       ├── admin.py
│       ├── migrations/
│       ├── management/commands/
│       │   └── populate.py         # `python manage.py populate` seed command
│       └── tests/                  # pytest tests for models and API
│           ├── conftest.py         # Shared fixtures
│           ├── test_models.py
│           └── test_api.py
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── .env.example                # Template for VITE_API_URL
    └── src/
        ├── main.jsx                # Entry point
        ├── App.jsx                 # Route definitions
        ├── index.css
        ├── pages/                  # One component per route
        ├── components/             # Forms, tables and the navigation bar
        └── services/               # API calls
            ├── api.js              # Shared fetch wrapper (apiFetch)
            ├── doctors.js
            ├── patients.js
            └── appointments.js
```

## Notes

This is a prototype meant for local development. `DEBUG` is on by default, the API has no authentication and the database is a local SQLite file. Do not deploy it as it is.

## License

[MIT](LICENSE)
