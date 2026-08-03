# payload-starter

Next.js 16 + Payload CMS 3 starter with admin auth, invitation emails (Resend), Postgres, and Docker. Use it as a GitHub template to bootstrap a new project.

## Features

- **Admins** collection with auth and super-admin roles
- **Users** collection
- Admin invitation emails via Resend
- Postgres (`@payloadcms/db-postgres`)
- Docker Compose (app + Postgres) and Next.js standalone output
- Biome for lint/format
- Tailwind CSS v4
- Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`)

## Prerequisites

- Node.js 22+
- [pnpm](https://pnpm.io)
- Docker (optional, recommended for Postgres)

## Getting started

1. Create a new repo from this GitHub template, or clone it:

   ```bash
   git clone <your-repo-url>
   cd payload-starter
   ```

2. Copy the env file and fill in values. **Resend is required** for admin invitation emails:

   ```bash
   cp .env.example .env
   ```

3. Install dependencies:

   ```bash
   pnpm install
   ```

4. Start Postgres (or the full stack):

   ```bash
   # Database only (typical for local `pnpm dev`)
   docker compose up -d db

   # Or build and run the full stack (web + db)
   docker compose up -d
   ```

5. Start the Next.js dev server:

   ```bash
   pnpm dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) for the app and [http://localhost:3000/admin](http://localhost:3000/admin) for Payload Admin.

## Environment variables

See [`.env.example`](.env.example) for the full list and comments.

| Variable | Description |
| --- | --- |
| `PAYLOAD_SECRET` | Long random secret for Payload |
| `SERVER_URL` | Public app URL (no trailing slash) |
| `POSTGRES_USER` / `POSTGRES_PASSWORD` / `POSTGRES_DB` | Postgres credentials for Docker |
| `DATABASE_URL` | Postgres connection string |
| `RESEND_API_KEY` | Resend API key (required) |
| `RESEND_FROM_EMAIL` | From address for emails |
| `RESEND_DEFAULT_FROM_NAME` | Default from name |

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start Next.js in development |
| `pnpm build` | Production build |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run Biome checks |
| `pnpm format` | Format with Biome |
| `pnpm typecheck` | TypeScript check (`tsc --noEmit`) |
| `pnpm payload` | Payload CLI |

## Project structure

```
src/
  app/
    (app)/          # Public Next.js app routes
    (payload)/      # Payload admin & API routes
  collections/      # Payload collections (Admins, Users, …)
  emails/           # Email templates (e.g. admin invitations)
  payload.config.ts
Dockerfile
docker-compose.yml
```

## Customize next

- Add or edit collections under `src/collections/`
- Wire collections in `src/payload.config.ts`
- Update branding, copy, and UI in `src/app/(app)/`
- Adjust email templates in `src/emails/`
- Update `.env` / Docker for your deployment target

## License

MIT
