# HealthCare+

A Next.js healthcare workflow prototype for exploring patient and clinical-team interfaces with fictional data.

> **Demo only.** Not a clinical service, medical device, emergency resource, or production electronic health record. Do not enter real patient information.

## Live public demo

**[Open HealthCare+](https://omkhalane.github.io/healthcare-plus/)** · [Patient demo](https://omkhalane.github.io/healthcare-plus/#patient/overview) · [Clinical demo](https://omkhalane.github.io/healthcare-plus/#clinical/overview)

No account, access code, API key, or environment setup is needed for the static public demo. Switch freely between fictional workspaces. Create, edit and download sample records; book/cancel appointments with conflict detection; add tasks and users; save fictional clinical notes; exchange messages between demo roles; and simulate call invitation, acceptance and ending with real local camera/microphone controls. Changes persist in browser localStorage across refreshes and synchronize between tabs on the same origin. No demo data is sent to a backend. Use Settings → Reset all demo data to clear the sandbox.

The same public demo is served locally at `/demo/index.html`. The server-powered Next.js workspaces are separate and still require operator-configured access codes.

## Features

| Workspace | Available functionality |
| --- | --- |
| Patient | Sample dashboard, local fictional records, bookings, messages, simulated calls, symptom education |
| Clinical team | Sample overview, persistent demo tasks, scheduling, directory, fictional records and notes, messages and simulated calls |
| Optional AI | Gemini note drafting, symptom education and clinical decision-support experiments; disabled by default |
| Access | Separate operator-configured workspace codes, signed expiring HTTP-only sessions, server-side route and AI action checks |

The public demo does not provide individual accounts, a backend database, real booking, remote messaging, remote video calling, prescriptions, real clinical records, or clinical validation. Messages and call states are shared locally between the two demo roles; camera and microphone are previewed locally only. The private Next.js workspace has separate in-memory sample edits. Clinical-team access includes the simulated user-management screen.

## Run locally

Use Node.js 22 and npm.

```sh
git clone https://github.com/omkhalane/healthcare-plus.git
cd healthcare-plus
npm ci
cp .env.example .env.local
```

Generate three independent values with `openssl rand -hex 32` and assign them to `SESSION_SECRET`, `DEMO_PATIENT_CODE` and `DEMO_CLINICIAN_CODE` in `.env.local`. Both codes must be different and at least 16 characters; the signing secret must be at least 32 characters. The app refuses workspace access without valid configuration.

```sh
npm run dev
```

Open [http://localhost:9002](http://localhost:9002). Select the appropriate workspace and enter its configured code. Optional AI requires `ENABLE_DEMO_AI=true` and a server-only Gemini API key and a model ID that supports structured output for your project, configured through `GEMINI_MODEL`. Do not submit identifying or real medical information to AI.

## Stack

Next.js App Router · TypeScript · React · Tailwind CSS · Radix UI · React Hook Form · Zod · Google Gemini REST API.

```text
public/demo/     Standalone credential-free GitHub Pages demo
src/app/         Landing, access, patient and clinical routes
src/components/  Shared workspace shell, navigation and UI primitives
src/lib/         Session integrity, role checks and request limits
src/ai/          Optional server-side AI flows
tests/           Session and rate-limit regression tests
docs/            Original project blueprint
```

## Verification

```sh
npm test
npm run lint
npm run typecheck
npm run build
npm audit --audit-level=high
```

GitHub Actions runs session and provider-adapter regression tests, linting, type checking, production build, HTTP smoke tests and a dependency audit. Next.js and its lockfile were updated; unused Firebase and Genkit SDK/CLI packages were removed in favor of a bounded server-side Gemini REST adapter. Audit failures must not be ignored.

## Deployment and security

GitHub Pages hosts the static public demo from `public/demo/` using the Pages workflow. It cannot host authentication, server actions or Gemini API calls. The full Next.js app needs a Node.js server for those features. Configure secrets in the host, serve over HTTPS, and restrict demo access. Do not publish the access codes. See [SECURITY.md](SECURITY.md) for limitations and required production work. There is no claim of HIPAA or other regulatory compliance.

[Source repository](https://github.com/omkhalane/healthcare-plus)
