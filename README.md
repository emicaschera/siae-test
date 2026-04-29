# SIAE+ Registration App (Vue 3 + Capacitor + Express TS)

## Struttura
- `frontend/`: app Vue 3 mobile-first con wizard registrazione step 1-6, login e validazioni client.
- `backend/`: API Express TypeScript con persistenza su `users.json`.

## Requisiti
- Node 20+

## Setup backend
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
API base: `http://localhost:3001`

## Setup frontend
```bash
cd frontend
npm install
npm run dev
```
App base: `http://localhost:5173`

## Variabili ambiente backend
- `PORT` porta server (default 3001)
- `JWT_SECRET` segreto firma JWT

## Endpoint
- `POST /api/register`
  - Input: `{ firstName,lastName,taxCode,email,password,phone,address,photoBase64?,repertoires[] }`
  - Output: `201` utente creato; `409` utente già esistente; `400` payload non valido.
- `POST /api/login`
  - Input: `{ email,password }`
  - Output: `200 { token }`; `401` credenziali non valide; `400` payload non valido.

## Sicurezza
- Password hashate con bcryptjs.
- JWT con scadenza 1 ora.
- Token frontend salvato solo in memoria (Pinia store).
- Nessun uso di database: solo `backend/users.json` via `fs`.

## Test frontend
```bash
cd frontend
npm test
```
Coverage target configurato al 70%.
