# Hostel Flow — After Hours Edition

A clean, single-service full-stack web app built with **HTML, CSS, Vanilla JS**, **Node.js + Express.js**, **PostgreSQL**, and a **Gemini AI chatbot** ("Flow Assistant").

## Project Structure

```
hostel-flow/
├── public/
│   ├── index.html      # Single-page shell
│   ├── styles.css      # After Hours theme + animated landing page
│   └── app.js          # Vanilla JS frontend + Auth + Role Dashboards + Gemini AI chat
├── server.js           # Express server (API + static files + Gemini /api/chat)
├── db.js               # PostgreSQL connection pool + auto-schema & seed data
├── schema.sql          # Reference PostgreSQL schema
├── render.yaml         # Render Blueprint (Web Service + Free Render PostgreSQL)
├── .env.example        # Environment variable template
└── package.json
```

## Deploy to Render (1-Click Blueprint with PostgreSQL)

Render natively supports **PostgreSQL** (`databases:` in `render.yaml`), so you can deploy both the app and database together:

1. Push this `hostel-flow` folder to a GitHub repository.
2. In **Render Dashboard** → **New +** → **Blueprint**, connect your GitHub repo.
3. Render reads [render.yaml](file:///C:/Users/ayush/.gemini/antigravity/scratch/hostel-flow/render.yaml), creates both the **PostgreSQL database** (`hostel-flow-db`) and the **Web Service** (`hostel-flow`), and automatically links `DATABASE_URL`.
4. When prompted, paste your `GEMINI_API_KEY` and click **Apply**.
5. On first boot, `db.js` automatically creates all PostgreSQL tables and seeds the Admin account (`Mohan` / `mohan@123`).

## Run Locally with PostgreSQL

1. Copy `.env.example` to `.env` and fill in your PostgreSQL password and `GEMINI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
2. Create the PostgreSQL database:
   ```sql
   CREATE DATABASE hostel_flow;
   ```
   *(Tables and seed data are created automatically when the server starts.)*
3. Install dependencies and start:
   ```bash
   npm install
   npm start
   ```
4. Open `http://localhost:3000`.
