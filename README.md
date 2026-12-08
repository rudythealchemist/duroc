# Hard Knock Duroc

React, TypeScript, Vite, and Tailwind CSS website for Hard Knock Duroc Home Renovation Inc.

## Local development

Install dependencies and make a local environment file:

```sh
npm install
cp .env.example .env.local
```

Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `QUOTE_TO_EMAIL` in `.env.local`. The sender address must be verified with Resend. Keep the API key server-side; do not rename it to a `VITE_` variable.

Run the site and `/api/quote` function together with Vercel's local runtime:

```sh
npm run dev
```

The dev script uses `npx` to run Vercel's CLI, which serves both the Vite frontend and the email function.

## Test quote email requests

Automated tests mock Resend and verify successful sends, invalid input, missing configuration, and provider failures:

```sh
npm test
```

To test actual email delivery locally, run `npx vercel dev`, submit the estimate form, confirm `POST /api/quote` succeeds in the browser's Network panel, and verify delivery in the configured inbox and Resend dashboard. Do not use a real client's personal information for test submissions.

## Production

Deploy to Vercel and add the three email environment variables in the project's settings. Ensure the sender domain is verified with Resend before accepting live quote requests.
