# Security policy

HealthCare+ is a fictional-data demonstration. Never use it for real health records or medical decision-making.

## Safeguards

- Three independent access/signing values, bounded configuration and a server-signed, expiring HTTP-only session; production cookies are secure and same-site strict.
- Server-side role checks for workspace layouts and each public AI server action. AI is disabled by default; input size, request frequency and streamed provider response size are limited. Provider parse diagnostics are not returned to callers.
- Security headers, same-origin resource restrictions, no remote avatars or simulated remote medical calls.
- No real patient storage, upload, or account provisioning.

## Known limitations

- Shared codes are not individual accounts, MFA, clinician identity verification or robust authorization for patient-specific data. Session tokens are stateless, so a stolen valid token remains usable until expiration; rotate the signing secret to invalidate all sessions. Rate limiting is per-process and can be bypassed across instances or exhausted to deny access.
- AI output is unvalidated and may be wrong; no actual clinical recommendations should be followed. Provider data handling must be reviewed before any real-data integration.
- CSP permits inline scripts/styles for framework compatibility; a nonce-based policy is a future improvement.
- Keep dependencies updated and require a clean audit before public deployment. Automated builds and HTTP smoke checks are not substitutes for browser, integration and independent security testing. The optional AI provider has not been clinically validated.
- Production use requires individual identity, authorization and access logs, encrypted storage, appropriate data processing agreements, privacy review, retention/deletion, disaster recovery, abuse protection, revocation, clinical validation and independent security review.

Report vulnerabilities privately to the repository owner; do not publish credentials, personal information or exploit details in public issues.

## Public static demo

The public demo uses fictional sample data and user-entered fictional text stored in a versioned, bounded localStorage record. Both sample roles share the same browser data and can synchronize through storage events. There is no privileged account, backend write, real medical-record service or AI access. Chat and call signaling are local simulations; camera/microphone streams are never transmitted or recorded. The local data is not encrypted, is accessible to scripts on the same origin (including other projects hosted under the same GitHub Pages domain), and must never contain real or identifying medical information. Users can reset sample data in Settings. The private server workspaces retain their independent authorization checks. GitHub Pages deploys only the static demo files.

## Continuous checks and reporting

GitHub Actions runs Gitleaks against reachable history and the working tree, with findings redacted, alongside npm dependency audits and route/browser tests. The Pages build uses read-only permissions; only the deployment job receives Pages publishing and OIDC permissions. These checks cannot prove that credentials were never exposed in deleted refs, external logs, screenshots, forks, or provider accounts. If a real credential is discovered, revoke and rotate it at the provider immediately; removing it from a commit alone is insufficient.

Private server access codes must be independent of the signing secret. Generate high-entropy values separately, store them only in the host environment and rotate the signing secret when changing access codes or revoking sessions.
