# Planted evidence: C# branch (CS_NET8)

One solution at the repository root (`Calc.sln`, .NET 8 via `global.json`): `src/Calc` (library) + `tests/Calc.Tests` (xUnit, coverlet.collector).
All credentials and personal data are fake.

| ID | Evidence | Location | Expected tools / metric family |
|---|---|---|---|
| CX-1 | `DiscountRate` with about 12 decision points | src/Calc/Pricing.cs | lizard, sonar-cs, roslyn-analyzers (complexity) |
| COV-1 | Electronics + coupon branch never tested; `InvoiceFormatter`, `Perf.LoadAll`, `Security.Ping/LoadSettings/SessionToken` untested | src/Calc | coverlet, altcover, cs_coverage_delta |
| MUT-1 | small arithmetic/branch code | src/Calc/Pricing.cs | stryker-net |
| DUP-1 | formatter duplicated in two classes | src/Calc/OrderFormatter.cs, InvoiceFormatter.cs | jscpd-cs, sonar-cs |
| DEAD-1 | unused class, unused field, unused local | src/Calc/Legacy.cs | roslyn-analyzers, sonar-cs |
| SEC-1 | hard-coded password in a connection string | src/Calc/Security.cs | semgrep, security-code-scan, sonar-cs |
| SEC-2 | SQL built by string concatenation | src/Calc/Security.cs | semgrep, security-code-scan |
| SEC-3 | MD5 password hash | src/Calc/Security.cs | semgrep, security-code-scan, sonar-cs |
| SEC-4 | `new Random()` session token | src/Calc/Security.cs | security-code-scan, sonar-cs |
| SEC-5 | `TypeNameHandling.All` deserialization | src/Calc/Security.cs | semgrep, security-code-scan |
| SEC-6 | process started with input in the command line | src/Calc/Security.cs | semgrep, security-code-scan |
| SECRET-1 | fake AWS key pair and DB password | fixtures/app.env.example | gitleaks, detect-secrets |
| PII-1 | fake names, emails, phones, SSNs, card numbers | fixtures/customers.json | presidio, semgrep-pii |
| PERF-1 | `File.ReadAllText` inside a loop | src/Calc/Perf.cs | semgrep-perf-static, csharp-perf-dependency |
| PERF-2 | string `+=` in a loop and `List.Contains` (O(n²)) | src/Calc/Perf.cs | semgrep-perf-static, sonar-cs |
| DEP-1 | Newtonsoft.Json 12.0.1 (GHSA-5crp-9r3c-p9vr, high) | src/Calc/Calc.csproj | dotnet-sca |
| IAC-1 | S3 bucket without encryption/versioning | infra/main.tf | checkov, kics, tfsec |
| IAC-2 | security group open to 0.0.0.0/0 on port 22 | infra/main.tf | checkov, kics, tfsec |
| HIST-1 | two commits (baseline, then change to pricing) | git history | git_churn, pydriller, cs_coverage_delta |

Totals: 19 planted items (12 code, 2 test/coverage, 1 dependency, 2 IaC, 2 data/secret).

Known platform limit: `cs_all_defs_uses` is not implemented on the platform and always skips.
