# Planted evidence: TypeScript (TS_NODE22)

All credentials and personal data are fake. The full metric-by-metric mapping (132 taxonomy metrics, expected vs actual) is in the workbook `Evidence_Metric_Mapping_TS_CS.xlsx` on the `main` branch.

| ID | Evidence | Location | Metrics fed |
|---|---|---|---|
| ARCH-1 | circular dependency cycleA -> cycleB -> cycleA. | src/cycleA.ts:1 | 1 |
| AUTH-1 | authorization decided by a client-controlled query flag. | src/accessControl.ts:8 | 2 |
| AUTH-2 | missing authorization check before a destructive action. | src/accessControl.ts:13 | 1 |
| CHURN-1 | this performance module is changed in several commits. | src/perf.ts:4<br>changed again in commits "Document perf loader" and "Tune perf ..." | 6 |
| COV-1 | the "electronics" + coupon branch is never exercised by the tests. | src/pricing.ts:11<br>test/pricing.test.ts:19 | 41 |
| CX-1 | high cyclomatic complexity (about 12 decision points). | src/pricing.ts:10 | 12 |
| DEAD-1 | exported but never imported anywhere (dead code). | src/unused.ts:1 | 11 |
| DEAD-2 | unreachable statement after return, and a constant-false branch. | src/flow.ts:58 | 21 |
| DEP-1 | lodash 4.17.15 merge (prototype pollution, CVE-2020-8203). | src/security.ts:27 | 9 |
| DEP-2 | minimist 1.2.5 (prototype pollution, CVE-2021-44906). | src/index.ts:11 | 9 |
| DEP-3 | Both runtime dependencies are several major/minor versions behind latest; dev dependencies pinned with ^ | package.json | 8 |
| DF-1 | variable defined twice before use (multiple definitions) and a dead definition. | src/flow.ts:64 | 26 |
| DUP-1 | duplicate of formatOrderLines in orders.ts. | src/invoices.ts:1<br>src/orders.ts:1 | 7 |
| FERPA-1 | student records with personal data in source code (fake). | src/students.ts:1 | 1 |
| FLOW-1 | exception path, only the happy path is tested. | src/flow.ts:3 | 20 |
| FLOW-2 | loop with break/continue and boundary conditions (0, max). | src/flow.ts:16 | 23 |
| FLOW-3 | nested conditions four levels deep (deep logic, partial paths). | src/flow.ts:31 | 30 |
| FLOW-4 | null / undefined boundary handling. | src/flow.ts:48 | 37 |
| HIST-1 | Two commits on the branch: baseline, then the discount cap change (0.25 -> 0.30) in pricing | git history (commits "baseline" and "Raise discount cap to 30%") | 12 |
| HISTSECRET-1 | Fake API key and DB password committed and then deleted: present only in git history | config/legacy-deploy.env (added in commit "Add legacy deploy config", removed in "Remove legacy deploy config") | 5 |
| IAC-1 | S3 bucket without encryption, versioning or public access block. | infra/main.tf:1 | 4 |
| IAC-2 | security group open to the world on SSH. | infra/main.tf:6 | 4 |
| IAC-3 | publicly readable bucket. | infra/main.tf:17 | 4 |
| IAC-4 | unencrypted EBS volume. | infra/main.tf:23 | 4 |
| IAC-5 | open firewall for all ports (CIS 5.2 style). | infra/main.tf:30 | 4 |
| INPUT-1 | path traversal (unsanitised file name). | src/accessControl.ts:19 | 2 |
| INPUT-2 | unvalidated redirect target and regex built from input (ReDoS). | src/accessControl.ts:24 | 1 |
| LINT-1 | loose equality and an explicit any. | src/pricing.ts:49 | 9 |
| LINT-2 | unused import | src/flow.ts:1 | 10 |
| MUT-1 | Small arithmetic/branch code with weak tests (untested branches leave surviving mutants) | src/pricing.ts | 12 |
| NAME-1 | naming-convention violations (snake_case function, upper-case local). | src/flow.ts:72 | 10 |
| OTEL-1 | code under test emits a span on every order total. | src/telemetry.ts:3 | 0 |
| PERF-1 | synchronous file I/O inside a loop (N reads per call). | src/perf.ts:3 | 1 |
| PERF-2 | repeated JSON parse / array search inside nested loops (O(n^2)). | src/perf.ts:13 | 1 |
| PERF-3 | N+1 query pattern (one query per order inside a loop). | src/data.ts:5 | 1 |
| PERF-4 | large allocation inside a loop. | src/data.ts:15 | 1 |
| PERF-5 | shared mutable state updated from concurrent async calls (race condition risk). | src/data.ts:25 | 1 |
| PII-1 | Fake customer records: names, emails, phones, SSNs, card numbers | fixtures/customers.json | 1 |
| PIILOG-1 | personal data written to logs (3 statements). | src/logging.ts:1 | 2 |
| PRECOMMIT-1 | pre-commit secret prevention hooks. | .pre-commit-config.yaml:1 | 2 |
| RUN2 | Second run on the same branch provides the coverage baseline for the delta tools | Run the branch twice on dev | 6 |
| SEC-1 | hard-coded credential (fake). | src/security.ts:4 | 6 |
| SEC-2 | SQL built by string concatenation (injection). | src/security.ts:7 | 2 |
| SEC-3 | eval of user input. | src/security.ts:12 | 2 |
| SEC-4 | weak hash (MD5) for passwords. | src/security.ts:17 | 2 |
| SEC-5 | insecure randomness for a token. | src/security.ts:22 | 2 |
| SECRET-1 | fake AWS credentials (AWS documentation example values, not real). | fixtures/app.env.example:1 | 3 |
| SOC2-1 | Repository has no branch protection and no required reviews on any branch (private repo on a personal account) | GitHub repository settings | 1 |
| SOC2-2 | Single owner account with admin rights; no team or role separation | GitHub repository collaborators | 1 |

Total planted evidence items: 49.
