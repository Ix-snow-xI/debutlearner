# Security Architecture & OWASP Top 10 Coverage

Chess Lab is a **100% client-side, local-first PWA** (React + IndexedDB via Dexie + Stockfish WASM) with no backend server, no authentication, and no shared multi-tenant database.

## OWASP Top 10 (2021) Mapping

| OWASP Category | Status | Controls in Chess Lab |
| :--- | :--- | :--- |
| **A01: Broken Access Control (IDOR / BOLA)** | **N/A (local-only)** + local integrity | No multi-user backend or server-side object store exists, so cross-user IDOR cannot occur today. Local `BackupPayloadSchema` still enforces referential integrity (`node.repertoireId` must exist in imported `repertoires`) and fails closed on tampered backups. See the backend checklist below if cloud sync is ever added. |
| **A02: Cryptographic Failures** | **N/A (local-only)** | No passwords, tokens, or PII secrets are stored or transmitted. All outbound API calls (Chess.com, Lichess) use `https://` exclusively. |
| **A03: Injection & XSS** | **Enforced** | 1. Strict production Content-Security-Policy (`script-src 'self' 'wasm-unsafe-eval'`, no `'unsafe-inline'` or `'unsafe-eval'`).<br>2. React auto-escaping with zero `dangerouslySetInnerHTML` / `innerHTML` sinks.<br>3. External game URLs (`href` & `MistakeMeta.gameUrl`) allowlisted strictly to `https://` on `chess.com` / `lichess.org` (`sanitizeGameUrl` / `isAllowedGameUrl`) with `rel="noopener noreferrer"`.<br>4. UCI command-injection guard (`assertSafeUciFen`) and clamped `depth`/`multiPv` before `worker.postMessage`. |
| **A04: Insecure Design** | **Enforced** | Resource bounds on untrusted inputs: PGN size (`512 KB`), nesting depth (`32`), max nodes (`5,000`), comment length (`4,000`), backup JSON size (`10 MB`), and fetch timeouts (`15s`) + response byte caps (`5 MB`). |
| **A05: Security Misconfiguration** | **Enforced** | `<meta name="referrer" content="no-referrer">`, build-injected `<meta http-equiv="Content-Security-Policy">`, Vite `server.headers` / `preview.headers`, and static-host `public/_headers` (`Content-Security-Policy` with `frame-ancestors 'none'`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, and `Strict-Transport-Security`). |
| **A06: Vulnerable & Outdated Components** | **Audited** | Audited via `npm audit --audit-level=moderate`. |
| **A07: Identification & Authentication Failures** | **N/A (local-only)** | No login or session layer. |
| **A08: Software & Data Integrity Failures** | **Enforced** | Fail-closed `importBackupJson`: size limit, prototype-pollution-safe `safeJsonParse` (rejects `__proto__`, `constructor`, `prototype`), strict Zod string/array/index bounds, and referential integrity checks. |
| **A09: Security Logging & Monitoring** | **Minimal (client-only)** | No server logs; client errors stay local via `ErrorBoundary`. |
| **A10: SSRF (Client-Side URL Following)** | **Enforced** | Chess.com archive sub-fetches are strictly allowlisted to `https://api.chess.com/pub/player/<user>/games/YYYY/MM`; usernames validated against `^[A-Za-z0-9_-]{1,50}$`; CSP `connect-src` restricts outbound requests to `'self'`, `https://api.chess.com`, and `https://lichess.org`. |

## Future Backend Checklist (If Cloud Sync Is Added)

If Chess Lab ever adds user accounts or a sync API, implement the following before shipping:

1. **IDOR / BOLA Prevention**: Scope every query and mutation by the authenticated server-side `userId` (`WHERE id = $1 AND user_id = $2`). Never trust a `userId` or `repertoireId` from the request body without verifying ownership.
2. **Non-Guessable Identifiers**: Use cryptographically random UUIDv4/ULIDs for all server-side resources.
3. **Authentication & Session Security**: `HttpOnly`, `Secure`, `SameSite=Lax` cookies (or short-lived tokens), CSRF protection on state-changing routes, and per-user rate limiting.
4. **Authorization Tests**: Add automated negative tests proving User B receives `403`/`404` when requesting or mutating User A's repertoires, nodes, or cards.
