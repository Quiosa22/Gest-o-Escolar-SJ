# Gestão Escolar SJ

Monorepo com:

- `backend/`: Django + DRF (JWT) para API
- `web/`: Next.js (portais) com TypeScript
- `mobile/`: Expo/React Native (base)

## Requisitos

- Python 3.11+
- Node.js (versão atual) + npm

## Rodar o backend (API)

```powershell
cd "backend"

python -m venv .venv
.\.venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate
python manage.py seed_demo
python manage.py runserver 0.0.0.0:8000
```

Teste rápido no browser:

- `http://localhost:8000/api/`
- `http://localhost:8000/api/enrollments/`

## Rodar o frontend (Web)

Em outro terminal:

```powershell
cd "web"

copy .env.local.example .env.local
npm install
npm run dev
```

Abra:

- `http://localhost:3000`
- `http://localhost:3000/login`

### Contas demo (criadas por `seed_demo`)

- `admin` / `Admin12345`
- `teacher` / `Teacher12345`
- `parent` / `Parent12345`
- `student` / `Student12345`

## Rodar o mobile (opcional)

```powershell
cd "mobile"
npm install
npx expo start
```

