# Planted evidence: TypeScript branch (TS_NODE22)

One npm project at the repository root (Node 22, `.nvmrc` = 22, npm `package-lock.json`).
All credentials and personal data are fake.

| ID | Evidence | Location | Expected tools / metric family |
|---|---|---|---|
| CX-1 | `discountRate` with about 12 decision points | src/pricing.ts | lizard, typhonjs-escomplex, ts-eslint-sonarjs (complexity) |
| COV-1 | electronics + coupon branch never tested; `invoices.ts` mostly untested | src/pricing.ts, src/invoices.ts | vitest-coverage, nyc-mocha, ts-path-coverage, ts-condition-probe, supercov, ts-all-defs-uses |
| PBT-1 | property-based test of `lineTotal` | test/pricing.test.ts | fast-check |
| OTEL-1 | span `pricing.orderTotal` emitted by code under test | src/telemetry.ts | opentelemetry-spans |
| MUT-1 | small arithmetic/branch code (~40 mutable lines) | src/pricing.ts | stryker-ts |
| DUP-1 | 15-line block duplicated in two files | src/orders.ts, src/invoices.ts | jscpd-ts |
| LINT-1 | loose equality `==` and explicit `any` | src/pricing.ts | biome, oxlint, ts-eslint-sonarjs, tsc (strict) |
| DEAD-1 | exported function never imported, unused local | src/unused.ts | knip, ts-prune, biome |
| ARCH-1 | circular import cycleA ↔ cycleB | src/cycleA.ts, src/cycleB.ts | dependency-cruiser-ts, typescript-perf-dependency |
| SEC-1 | hard-coded password | src/security.ts | semgrep, ts-eslint-security |
| SEC-2 | SQL built by string concatenation | src/security.ts | semgrep, ts-eslint-security |
| SEC-3 | `eval` of input | src/security.ts | semgrep, ts-eslint-security, oxlint |
| SEC-4 | MD5 password hash | src/security.ts | semgrep |
| SEC-5 | `Math.random` session token | src/security.ts | semgrep, ts-eslint-security |
| SECRET-1 | fake AWS key pair and DB password | fixtures/app.env.example | gitleaks, detect-secrets |
| PII-1 | fake names, emails, phones, SSNs, card numbers | fixtures/customers.json | presidio, semgrep-pii |
| PERF-1 | `readFileSync` inside a loop | src/perf.ts | semgrep-perf-static |
| PERF-2 | nested loops re-parsing JSON, `indexOf` in loop (O(n²)) | src/perf.ts | semgrep-perf-static |
| DEP-1 | lodash 4.17.15 (CVE-2020-8203) | package.json | osv-scanner-ts, pnpm-audit, grype, cve-lite-cli, cdxgen |
| DEP-2 | minimist 1.2.5 (CVE-2021-44906) | package.json | osv-scanner-ts, pnpm-audit, grype, cve-lite-cli |
| DEP-3 | outdated pinned dependencies | package.json | ncu, github-vitality, license-checker-ts |
| IAC-1 | S3 bucket without encryption/versioning | infra/main.tf | checkov, kics, tfsec |
| IAC-2 | security group open to 0.0.0.0/0 on port 22 | infra/main.tf | checkov, kics, tfsec |
| HIST-1 | two commits (baseline, then change to pricing) | git history | git-churn, pydriller, ts-coverage-delta |

Totals: 24 planted items (14 code, 3 test/coverage, 3 dependency, 2 IaC, 2 data/secret).
