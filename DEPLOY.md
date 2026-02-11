# Push this project to GitHub (steps)

## 1. Create a new repo on GitHub

- Open [https://github.com/new](https://github.com/new)
- **Repository name:** e.g. `mess` or `ailfreak-mess`
- **Public**
- Leave **“Add a README”** and **“.gitignore”** **unchecked** (this project already has them)
- Click **Create repository**

---

## 2. Open terminal in the project folder

```bash
cd /Users/anantkumar/mess
```

---

## 3. Initialize Git and first push

Run these one by one:

```bash
git init
```

```bash
git add .
```

```bash
git status
```
(Check that only project files are staged, not `.env` or `prisma/dev.db`.)

```bash
git commit -m "Initial commit: Ailfreak Mess site and admin panel"
```

```bash
git branch -M main
```

```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```
Replace `YOUR_USERNAME` with your GitHub username and `YOUR_REPO_NAME` with the repo name you chose (e.g. `mess`).

```bash
git push -u origin main
```

If GitHub asks for auth, use a **Personal Access Token** as the password (Settings → Developer settings → Personal access tokens), or use SSH if you have it set up.

---

## 4. Later: push new changes

```bash
git add .
git status
git commit -m "Short description of what you changed"
git push
```

---

## What is not pushed (on purpose)

- **`.env`** – Your local `ADMIN_PASSWORD` and `DATABASE_URL` stay only on your machine.
- **`prisma/dev.db`** – Local SQLite DB; each environment creates its own.

On another machine or for deploy: copy `.env.example` to `.env`, set `ADMIN_PASSWORD`, then run `npx prisma generate` and `npx prisma db push`.
