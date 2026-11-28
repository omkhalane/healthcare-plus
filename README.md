<div align="center">
  <img src="public/demo/icon.svg" alt="HealthCare+ logo" width="76" height="76">

  # HealthCare+

  **An interactive healthcare workflow prototype**

  Explore patient and clinical-team workflows with fictional data, browser-local persistence, and no account or backend setup required.

  [Live demo](https://omkhalane.github.io/healthcare-plus/) · [Patient workspace](https://omkhalane.github.io/healthcare-plus/#patient/overview) · [Clinical workspace](https://omkhalane.github.io/healthcare-plus/#clinical/overview)

  [![Build & tests](https://github.com/omkhalane/healthcare-plus/actions/workflows/ci.yml/badge.svg)](https://github.com/omkhalane/healthcare-plus/actions/workflows/ci.yml)
  [![Deploy](https://github.com/omkhalane/healthcare-plus/actions/workflows/pages.yml/badge.svg)](https://github.com/omkhalane/healthcare-plus/actions/workflows/pages.yml)
  [![Secret scanning](https://github.com/omkhalane/healthcare-plus/actions/workflows/secrets.yml/badge.svg)](https://github.com/omkhalane/healthcare-plus/actions/workflows/secrets.yml)

</div>

> **Educational prototype.** All data must be fictional. This project is not a medical service, electronic health record, medical device, or emergency resource.

## Overview

HealthCare+ brings together common healthcare interface patterns in two connected demo workspaces. The public website is a fully client-side sandbox; appointments, sample records, messages, users and notes can be created and modified without sending them to a backend. The separate Next.js application demonstrates server-protected workspaces and optional Gemini experiments.

## Explore the demo

| Feature | Patient | Clinical team |
| :--- | :---: | :---: |
| Dashboard and sample appointments | ✓ | ✓ |
| Booking, cancellation and conflict detection | ✓ | ✓ |
| Create, edit, download and delete fictional records | ✓ | ✓ |
| Local two-role messaging | ✓ | ✓ |
| Simulated call invitations and local device preview | ✓ | ✓ |
| Symptom discussion checklist | ✓ | — |
| Task and demo user management | — | ✓ |
| Clinical note drafts and SOAP template | — | ✓ |
| Decision-support discussion checklist | — | ✓ |
| Reset local demo data | ✓ | ✓ |

**Try a complete workflow:** open the patient workspace, create a fictional record or send a message, then open the clinical workspace in another tab. Changes synchronize between tabs on the same browser and origin. Refresh the page to verify persistence. In Virtual visit, invite from one role and accept from the other; camera and microphone preview remain local.

### Where is data stored?

The public demo uses a versioned, bounded `localStorage` entry, not cookies, a database or an application backend. No registration or API credentials are required. Both roles intentionally share the same sandbox. Clear it under **Settings → Reset all demo data**. Browser storage is unencrypted, origin-scoped and is not a security boundary; never enter real patient or identifying information.

## Architecture

```mermaid
flowchart LR
    P[Patient demo] --> S[Browser-local state]
    C[Clinical demo] --> S
    S --> L[localStorage]
    S --> T[Same-origin tab synchronization]
    P --> M[Local camera / microphone]
    C --> M
    subgraph Public GitHub Pages
      P
      C
      S
      L
      T
      M
    end
    N[Separate Next.js server] --> A[Signed sessions and role checks]
    A --> G[Optional Gemini REST adapter]
```

| Component | Technology |
| --- | --- |
| Public demo | HTML, CSS, JavaScript, Web Storage, MediaDevices |
| Server prototype | Next.js App Router, React, TypeScript |
| Design system | Tailwind CSS, Radix UI, Lucide |
| Validation | Zod, bounded browser state validation |
| Automation | GitHub Actions, Chrome browser tests, npm audit, Gitleaks |

## Local development

Requirements: Node.js 22 and npm.

```sh
git clone https://github.com/omkhalane/healthcare-plus.git
cd healthcare-plus
npm ci
npm run dev
```

Open [localhost:9002](http://localhost:9002) for the landing page, or [localhost:9002/demo/index.html](http://localhost:9002/demo/index.html) for the public demo. No environment variables are needed for the public demo.

### Optional private Next.js workspace

Copy `.env.example` to `.env.local`. Generate three independent random values using `openssl rand -hex 32` and configure:

| Variable | Purpose |
| --- | --- |
| `SESSION_SECRET` | Server-only signing secret, at least 32 characters |
| `DEMO_PATIENT_CODE` | Private patient workspace code, at least 16 characters |
| `DEMO_CLINICIAN_CODE` | Distinct clinical workspace code, at least 16 characters |
| `ENABLE_DEMO_AI` | Defaults to false |
| `GEMINI_API_KEY` | Optional server-only provider credential |
| `GEMINI_MODEL` | Optional supported Gemini model ID |

All three access/signing values must differ and must not exceed 256 characters. Keep them private. Restart the server after changes. Use the private workspace link on the home page, enter the corresponding code, and use fictional data only. The private Next.js screens have separate in-memory data; they do not share the public demo's browser storage. AI calls are optional, role-checked and disabled by default.

## Repository layout

```text
public/demo/      Static public website and browser state store
src/app/          Next.js landing, access and role-protected routes
src/components/   Shared UI and local device preview
src/lib/          Session integrity, role authorization and rate limits
src/ai/           Optional server-side Gemini REST adapter
tests/            Unit, HTTP smoke and Chrome interaction tests
.github/workflows/ Verification, secret scanning and Pages deployment
docs/             Original project blueprint
```

## Quality checks

```sh
npm test
node --test tests/public-demo.test.cjs
npm run lint
npm run typecheck
npm run build
npm audit --audit-level=low
```

GitHub Actions additionally verifies production route authorization, demo persistence, cross-tab records and messages, appointment conflicts, simulated calls, device controls and reset behavior. Gitleaks scans reachable Git history and current files with secret output redacted.

## Deployment

The [public website](https://omkhalane.github.io/healthcare-plus/) is deployed from `main` through GitHub Actions. The workflow tests the demo and uploads only an explicit allowlist of static assets from `public/demo/`. The build job has read-only permissions; only the deployment job can publish to Pages.

For self-hosting the separate Next.js app, use a Node.js host over HTTPS and inject secrets through its environment configuration. GitHub Pages cannot run server actions or the Gemini adapter.

## Security and limitations

- Public demo: no backend writes, no remote call transport, no real identity or clinical records.
- Private prototype: signed expiring HttpOnly sessions, server-side role checks, bounded inputs, limited provider requests and security headers.
- Local storage is unencrypted and shared on the same origin. Do not enter private or medical information.
- No claim of clinical validation, HIPAA compliance, production-grade identity, or real telehealth functionality.

See [SECURITY.md](SECURITY.md) for reporting and deployment limitations. Never commit API keys, passwords, access codes or private records.

---

Built as an educational software engineering project. [View source](https://github.com/omkhalane/healthcare-plus) · [Report an issue](https://github.com/omkhalane/healthcare-plus/issues)
