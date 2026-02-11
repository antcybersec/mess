# Ailfreak Mess Services — 100xSchool

Student-facing website for **mess info** and **canteen ordering**, plus an **admin panel** for the mess owner to manage food items.

## What’s included

- **Public site**
  - **Home**: Hero, “How it works”, “Why choose us”
  - **Mess / What we provide**: Full proposal content (breakfast, lunch, dinner, protein schedule, why Ailfreak, vision)
  - **Canteen**: Menu of items (empty until owner adds items)
- **Admin panel** (`/admin`)
  - Login with password (set via `ADMIN_PASSWORD` in `.env`)
  - Dashboard: list all food items, add new, edit, delete
  - Items appear on the public Canteen page when added and available

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment**
   - Copy `.env.example` to `.env` (or use the default `.env` if present).
   - Set `ADMIN_PASSWORD` to a secure password for owner login.
   - `DATABASE_URL` defaults to `file:./dev.db` (SQLite).

3. **Database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```
   (Or `npx prisma migrate dev` if you prefer migrations.)

4. **Run**
   ```bash
   npm run dev
   ```
   - Site: [http://localhost:3000](http://localhost:3000)
   - Admin: [http://localhost:3000/admin](http://localhost:3000/admin)

## Admin

- Admin login link is in the **footer** (Owner / Admin Login). You can also go directly to `/admin`.
- Log in with the password from `ADMIN_PASSWORD`.
- Add canteen items: name, price, description, category (e.g. breakfast, lunch, snacks, beverages), optional image URL, and availability.
- Edit or delete items from the dashboard. Only **available** items show on the public Canteen page.

## Tech

- **Next.js 16** (App Router), **TypeScript**, **Tailwind CSS**
- **Prisma** + **SQLite** for food items
- Cookie-based admin session (no separate auth DB)

---

## Push to GitHub

1. **Create a repo on GitHub**
   - Go to [github.com](https://github.com) → New repository.
   - Name it (e.g. `mess` or `ailfreak-mess`). Don’t add a README or .gitignore (you already have them).

2. **Initialize git and push (first time)**
   ```bash
   cd /path/to/mess
   git init
   git add .
   git status
   git commit -m "Initial commit: Ailfreak Mess site + admin"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

3. **Later: push changes**
   ```bash
   git add .
   git status
   git commit -m "Your message"
   git push
   ```

**Notes**
- `.env` and `prisma/*.db` are gitignored; they stay local. On a new machine or deploy, copy `.env.example` to `.env`, set `ADMIN_PASSWORD`, then run `npx prisma generate` and `npx prisma db push`.
- To deploy (e.g. Vercel): connect the GitHub repo, add `DATABASE_URL` and `ADMIN_PASSWORD` in the project env, and use a hosted DB or file-based URL as needed.
