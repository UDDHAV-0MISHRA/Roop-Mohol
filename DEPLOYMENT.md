# Free Deployment Guide — ROOPMOHAL (Frontend + Backend + MySQL)

This project is configured for **100% free-tier deployment** across GitHub (`https://github.com/UDDHAV-0MISHRA/Roop-Mohol.git`):

1. **MySQL Database (Free):** [Aiven for MySQL (Free Plan)](https://aiven.io/mysql) or [TiDB Cloud Serverless (Free Tier)](https://tidbcloud.com/)
2. **Java Spring Boot Backend (Free):** [Render](https://render.com/) (Docker Web Service) or [Koyeb](https://www.koyeb.com/) (Free Web Service using `backend/Dockerfile`)
3. **React Vite Frontend (Free):** [Netlify](https://www.netlify.com/) (`netlify.toml`), [Vercel](https://vercel.com/) (`frontend/vercel.json`), or [Cloudflare Pages](https://pages.cloudflare.com/) (`frontend/public/_redirects`)

---

## Step 1: Push Latest Changes to GitHub
Commit and push all new deployment files (`backend/Dockerfile`, `application-prod.yml`, `netlify.toml`, `frontend/vercel.json`, `frontend/public/_redirects`, etc.) to your GitHub repository.

---

## Step 2: Create a Free MySQL Database
1. Sign up on **Aiven** (Free MySQL) or **TiDB Cloud Serverless** (Free Tier, MySQL 8 compatible).
2. Create a database named `roopmohol_db` (or use the default database provided and include `?createDatabaseIfNotExist=true&useSSL=true&requireSSL=true` in the JDBC URL).
3. Copy your database connection details:
   - Host & Port (e.g., `mysql-xxxx.aivencloud.com:12345`)
   - Database name
   - Username & Password
4. Build your JDBC URL:
   ```text
   jdbc:mysql://<HOST>:<PORT>/defaultdb?sslMode=REQUIRED&serverTimezone=UTC&useUnicode=true&characterEncoding=utf8
   ```
   *(Flyway will automatically create all 11 tables and seed initial data from `backend/src/main/resources/db/migration/V1..V12` on first startup.)*

---

## Step 3: Deploy Backend (Spring Boot + Java 21) for Free on Render or Koyeb

### Option A: Render (Free Docker Web Service)
1. Go to **Render Dashboard -> New -> Web Service** and connect your GitHub repo `Roop-Mohol`.
2. Configure:
   - **Root Directory:** `backend`
   - **Runtime:** `Docker` (uses `backend/Dockerfile`)
   - **Instance Type:** `Free`
   - **Health Check Path:** `/api/v1/health`
3. Add **Environment Variables**:
   - `SPRING_PROFILES_ACTIVE` = `prod`
   - `SPRING_DATASOURCE_URL` = `<your JDBC URL from Step 2>`
   - `SPRING_DATASOURCE_USERNAME` = `<your DB username>`
   - `SPRING_DATASOURCE_PASSWORD` = `<your DB password>`
   - `JWT_SECRET` = `<any strong Base64 secret string>`
4. Click **Create Web Service** and copy your live backend URL (e.g., `https://roopmohol-backend.onrender.com`).

### Option B: Koyeb (Free Web Service)
1. Go to **Koyeb -> Create Service -> GitHub** and select `Roop-Mohol`.
2. Set **Builder:** `Dockerfile`, **Dockerfile location:** `backend/Dockerfile`, **Work directory:** `backend`, **Port:** `8040`, **Health check path:** `/api/v1/health`.
3. Set the same environment variables (`SPRING_PROFILES_ACTIVE=prod`, `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `JWT_SECRET`).

> **Note on Free-Tier Behavior:**
> - Render Free sleeps after 15 minutes of inactivity (~30–50s cold start on the first request).
> - Render/Koyeb free containers have ephemeral local storage, so files uploaded to `/app/uploads` reset on redeploy; for permanent image hosting on free tiers, paste external image URLs (e.g., Cloudinary free tier) or use persistent storage.

---

## Step 4: Deploy Frontend (React + Vite) for Free

### Option A: Netlify (Recommended — `netlify.toml` already configured)
1. Go to **Netlify -> Add new site -> Import an existing project -> GitHub** -> select `Roop-Mohol`.
2. Netlify reads `netlify.toml` automatically (`base = "frontend"`, `command = "npm run build"`, `publish = "dist"`).
3. Add **Environment Variables** in Netlify:
   - `VITE_API_BASE_URL` = `https://<your-backend-url>/api/v1`
   - `VITE_IMAGE_BASE_URL` = `https://<your-backend-url>`
   - `VITE_WHATSAPP_NUMBER` = `919876543210`
4. Click **Deploy site**.

### Option B: Vercel (`frontend/vercel.json` already configured)
1. Go to **Vercel -> Add New Project -> Import `Roop-Mohol`**.
2. Set **Root Directory** to `frontend` (Framework: `Vite`, Build: `npm run build`, Output: `dist`).
3. Add the same `VITE_API_BASE_URL`, `VITE_IMAGE_BASE_URL`, and `VITE_WHATSAPP_NUMBER` environment variables and click **Deploy**.

### Option C: Cloudflare Pages (`frontend/public/_redirects` already configured)
1. Go to **Cloudflare Dashboard -> Workers & Pages -> Create -> Pages -> Connect to Git**.
2. Set **Root directory:** `frontend`, **Build command:** `npm run build`, **Build output directory:** `dist`.
3. Add `VITE_API_BASE_URL`, `VITE_IMAGE_BASE_URL`, and `VITE_WHATSAPP_NUMBER`, then deploy.
