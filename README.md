# Sathyavani Metal-Inspired React Portfolio

A modern React 19 + Vite + Tailwind CSS portfolio inspired by the structure of metalexchange.com, adapted for a Senior React Frontend Developer profile.

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- React Icons
- EmailJS
- Swiper
- Dummy JSON DB service

## Run the project

```bash
cd sathyavani-metal-portfolio
npm install
npm run dev
```

Open the local Vite URL shown in your terminal, usually `http://localhost:5173`.

## Dummy DB

The file `src/data/db.json` acts as a local dummy database. The service `src/services/dbConnection.js` simulates async database calls.

## EmailJS

Copy `.env.example` to `.env` and add EmailJS credentials if you want the contact form to send real emails. Without credentials, the form shows a safe demo success message.
