# WAVMerlaud website

Source for https://wavmerlaud.com (Vite + React, server-rendered by Express).

- Hosting: Railway project "Websites", service `wavmerlaud`. Pushes to `main` deploy automatically.
- Build: `npm install && npm run build`. Start: `npm start`. Health check: `/api/health`.
- Analytics: self-hosted Umami (cookie-free).
- Site-assessment form: emails leads via SMTP. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `LEADS_TO`, `LEADS_FROM` in Railway (see `env.example`).
- Images under `/airo-assets/*` are served by the app from `airo-media.json` and `public/assets`.
