# Planted evidence: C# (CS_NET8)

All credentials and personal data are fake. The full metric-by-metric mapping (132 taxonomy metrics, expected vs actual) is in the workbook `Evidence_Metric_Mapping_TS_CS.xlsx` on the `main` branch.

| ID | Evidence | Location | Metrics fed |
|---|---|---|---|
| AUTH-1 | authorization decided by a client-controlled flag. | src/Calc/AccessControl.cs:7 | 2 |
| AUTH-2 | destructive action without an authorization check. | src/Calc/AccessControl.cs:12 | 1 |
| CHURN-1 | this performance module is changed in several commits. | src/Calc/Perf.cs:6<br>changed again in commits "Document perf loader" and "Tune perf ..." | 6 |
| COV-1 | the Electronics + coupon branch is never exercised by the tests. | src/Calc/Pricing.cs:10<br>tests/Calc.Tests/PricingTests.cs:27 | 41 |
| CX-1 | high cyclomatic complexity (about 12 decision points). | src/Calc/Pricing.cs:9 | 12 |
| DEAD-1 | unused class with an unused private field and local. | src/Calc/Legacy.cs:3 | 11 |
| DEAD-2 | unreachable code after return. | src/Calc/Flow.cs:71 | 21 |
| DEP-1 | Newtonsoft.Json 12.0.1 (GHSA-5crp-9r3c-p9vr, high) | src/Calc/Calc.csproj | 9 |
| DEP-3 | Newtonsoft.Json 12.0.1 is several major versions behind 13.x; test packages from the dotnet 8 template (older than latest) | src/Calc/Calc.csproj, tests/Calc.Tests/Calc.Tests.csproj | 8 |
| DF-1 | multiple definitions before use and a dead definition. | src/Calc/Flow.cs:81 | 26 |
| DUP-1 | this formatter is duplicated between OrderFormatter and InvoiceFormatter. | src/Calc/InvoiceFormatter.cs:5<br>src/Calc/OrderFormatter.cs:5 | 7 |
| FERPA-1 | student records with personal data in source code (fake). | src/Calc/Students.cs:3 | 1 |
| FLOW-1 | exception path, only the happy path is tested. | src/Calc/Flow.cs:7 | 20 |
| FLOW-2 | loop with break/continue and boundary conditions. | src/Calc/Flow.cs:20 | 23 |
| FLOW-3 | nested conditions four levels deep. | src/Calc/Flow.cs:39 | 30 |
| FLOW-4 | null boundary handling. | src/Calc/Flow.cs:61 | 37 |
| HIST-1 | Two commits on the branch: baseline, then the discount cap change (0.25 -> 0.30) in pricing | git history (commits "baseline" and "Raise discount cap to 30%") | 12 |
| HISTSECRET-1 | Fake API key and DB password committed and then deleted: present only in git history | config/legacy-deploy.env (added in commit "Add legacy deploy config", removed in "Remove legacy deploy config") | 5 |
| IAC-1 | S3 bucket without encryption, versioning or public access block. | infra/main.tf:1 | 4 |
| IAC-2 | security group open to the world on SSH. | infra/main.tf:6 | 4 |
| IAC-3 | publicly readable bucket. | infra/main.tf:17 | 4 |
| IAC-4 | unencrypted EBS volume. | infra/main.tf:23 | 4 |
| IAC-5 | open firewall for all ports (CIS 5.2 style). | infra/main.tf:30 | 4 |
| INPUT-1 | path traversal (unsanitised file name). | src/Calc/AccessControl.cs:16 | 2 |
| INPUT-2 | regex built from input (ReDoS) and open redirect target. | src/Calc/AccessControl.cs:19 | 1 |
| LINT-2 | unused using directive | src/Calc/Flow.cs:1 | 10 |
| MUT-1 | Small arithmetic/branch code with weak tests (untested branches leave surviving mutants) | src/Calc/Pricing.cs | 12 |
| NAME-1 | naming-convention violations. | src/Calc/Flow.cs:90 | 10 |
| PERF-1 | synchronous file I/O inside a loop. | src/Calc/Perf.cs:5 | 1 |
| PERF-2 | string concatenation in a loop and O(n^2) Contains on a list. | src/Calc/Perf.cs:17 | 1 |
| PERF-3 | N+1 query pattern. | src/Calc/Data.cs:10 | 1 |
| PERF-4 | large allocation inside a loop. | src/Calc/Data.cs:21 | 1 |
| PERF-5 | shared static state mutated from parallel threads without a lock (race). | src/Calc/Data.cs:33 | 1 |
| PII-1 | Fake customer records: names, emails, phones, SSNs, card numbers | fixtures/customers.json | 1 |
| PIILOG-1 | personal data written to logs (3 statements). | src/Calc/AuditLog.cs:3 | 2 |
| PRECOMMIT-1 | pre-commit secret prevention hooks. | .pre-commit-config.yaml:1 | 2 |
| RUN2 | Second run on the same branch provides the coverage baseline for the delta tools | Run the branch twice on dev | 6 |
| SEC-1 | hard-coded credential (fake). | src/Calc/Security.cs:10 | 6 |
| SEC-2 | SQL built by string concatenation (injection). | src/Calc/Security.cs:13 | 2 |
| SEC-3 | weak hash (MD5) for passwords. | src/Calc/Security.cs:17 | 2 |
| SEC-4 | insecure randomness for a token. | src/Calc/Security.cs:24 | 2 |
| SEC-5 | insecure deserialization (TypeNameHandling.All) on Newtonsoft.Json 12.0.1. | src/Calc/Security.cs:27 | 2 |
| SEC-6 | command built from input (command injection). | src/Calc/Security.cs:31 | 2 |
| SECRET-1 | fake AWS credentials (AWS documentation example values, not real). | fixtures/app.env.example:1 | 3 |
| SOC2-1 | Repository has no branch protection and no required reviews on any branch (private repo on a personal account) | GitHub repository settings | 1 |
| SOC2-2 | Single owner account with admin rights; no team or role separation | GitHub repository collaborators | 1 |

Total planted evidence items: 46.
