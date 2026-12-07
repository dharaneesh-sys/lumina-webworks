# Lumina Webworks

The site for Lumina Webworks, a two-person studio building websites and native
apps for Indian founders. Six marketing routes, three case studies, and an
enquiry form that stores leads and emails a notification without depending on a
third-party form service.

Next.js 16 (App Router) · React 19 · Tailwind 4 · TypeScript · PostgreSQL and
SMTP, both optional at development time.

## Requirements

- Node.js 20.9 or newer (the floor Next 16 sets) and npm 10+
- PostgreSQL 13+ only if you want database storage
- Any SMTP mailbox only if you want the form to send email

## Run it locally

```bash
npm ci
cp .env.example .env.local   # optional; every value has a working fallback
npm run dev
```

The site is at <http://localhost:3000>. With nothing configured, form
submissions are appended to `data/submissions.jsonl` (git-ignored) and the
would-be email is printed to the server console, so the form is fully testable
offline.

## Scripts

| Command             | Does                                              |
| ------------------- | ------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                |
| `npm run build`     | Production build into `.next/`                    |
| `npm start`         | Serve the production build (`PORT` to change it)  |
| `npm run typecheck` | `tsc --noEmit`                                    |

## Routes

| Path                     | Page                                        |
| ------------------------ | ------------------------------------------- |
| `/`                      | Home                                        |
| `/work`                  | Case study index                            |
| `/work/clutchd-2`        | ClutchD 2.0                                 |
| `/work/sage`             | SAGE                                        |
| `/work/securemailscope`  | SecureMailScope                             |
| `/services`              | Services, pricing, FAQ                      |
| `/studio`                | Who we are, how we work                     |
| `/start`                 | Enquiry form                                |
| `/start/thank-you`       | Post-submission confirmation                |
| `/privacy`, `/terms`     | Policy pages                                |
| `POST /api/start`        | Enquiry endpoint                            |

## Where things live

```
app/                 routes, metadata, globals.css (design tokens)
components/          nav, footer, spec sheet, price card, FAQ, form
content/projects.ts  case studies, experiments, facts — edit content here
lib/                 form validation, storage, mail, rate limiting
db/schema.sql        submissions table
```

Case study copy, links and spec rows are all data in `content/projects.ts`.
Adding a project means adding an object there and a page under `app/work/`.

## The enquiry form

`POST /api/start` accepts seven fields (`name`, `email`, `company`, `need`,
`budget`, `timeline`, `message`) plus two invisible ones used to reject bots.

- **Honeypot.** `_gotcha` must be empty. If it is filled, the endpoint returns
  success and stores nothing.
- **Timing.** `startedAt` is a client timestamp; submissions faster than three
  seconds are treated as automated and discarded silently.
- **Rate limit.** Three submissions per hour per hashed IP. It lives in process
  memory, so it resets on restart and is correct for one instance only.
- **Storage.** Postgres when `DATABASE_URL` is set, otherwise
  `data/submissions.jsonl`. A failed insert falls back to the file rather than
  losing the lead.
- **Email.** When SMTP is configured, an internal notification and an
  auto-reply both go out. A mail failure does not fail the request — the lead
  is already stored.
- **Privacy.** IPs are never stored raw; they are salted and SHA-256 hashed, and
  the salt comes from `IP_SALT`. **Set `IP_SALT` in production** — the
  development fallback is a public constant.

## Environment

| Variable       | Required | Effect when unset                                  |
| -------------- | -------- | -------------------------------------------------- |
| `DATABASE_URL` | no       | Falls back to `data/submissions.jsonl`             |
| `SMTP_HOST`    | no       | No email sent; submission is logged and stored     |
| `SMTP_PORT`    | no       | Defaults to `465` (implicit TLS)                   |
| `SMTP_USER`    | no       | Also used as the From address and the login        |
| `SMTP_PASS`    | no       | Empty password                                     |
| `MAIL_TO`      | no       | No email sent                                      |
| `IP_SALT`      | in prod  | Falls back to a development salt                   |

## Database

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

The table is created once; the app never runs migrations. Leads are kept for
twelve months per the privacy page, so schedule the cleanup monthly:

```sql
delete from submissions where created_at < now() - interval '12 months';
```

## Deploy

`next.config.ts` sets `output: "standalone"`, so `npm run build` produces a
self-contained server at `.next/standalone/server.js`. Static assets are not
copied into it — move them yourself:

```bash
npm ci
npm run build
cp -r .next/static .next/standalone/.next/static
cp -r public .next/standalone/public     # if public/ exists
node .next/standalone/server.js           # honours PORT and HOSTNAME
```

The intended host is a small VPS behind a reverse proxy (Caddy or nginx) that
terminates TLS and adds `X-Forwarded-For`; the rate limiter keys on that header.
A minimal systemd unit:

```ini
[Unit]
Description=Lumina Webworks
After=network.target

[Service]
WorkingDirectory=/srv/lumina
Environment=PORT=3000
Environment=IP_SALT=<long random string>
ExecStart=/usr/bin/node .next/standalone/server.js
Restart=always
User=lumina

[Install]
WantedBy=multi-user.target
```

No `Dockerfile` or Compose file is committed yet; `PLAN.md` proposes an `infra/`
directory for that if the deployment moves to containers.

Security headers (`nosniff`, `DENY` framing, referrer policy, empty permissions
policy) are set for every route in `next.config.ts`.

## Not done yet

- No test suite. `npm run typecheck` and `npm run build` are the checks.
- No Open Graph image, so links share without a preview card. The favicon is
  `app/icon.svg`.
- No analytics, no sitemap, no `robots.txt` beyond the metadata directive.
- Some public facts on the site are placeholders pending confirmation; they are
  marked `[CONFIRM]` in `PLAN.md`.
