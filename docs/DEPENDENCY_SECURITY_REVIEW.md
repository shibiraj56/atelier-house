# Dependency security review

Latest command: `pnpm audit --audit-level high`

Result: **zero high or critical vulnerabilities; zero known vulnerabilities after remediation**.

| Advisory            | Package/path                | Previous status                                      | Remediation                                         | Exposure              |
| ------------------- | --------------------------- | ---------------------------------------------------- | --------------------------------------------------- | --------------------- |
| GHSA-82fw-gwwq-j7x9 | `vitest` / `@vitest/mocker` | Moderate; path traversal / arbitrary file read       | Updated Vitest from 3.2.7 to 4.1.12                 | Development/test only |
| GHSA-qxg6-89mg-rqv8 | `@vitest/mocker`            | Moderate; unauthenticated manual mock code injection | Updated Vitest to 4.1.12                            | Development/test only |
| GHSA-wp8c-jm64-5g84 | `jsdom` → `parse5`          | High before override; low-surrogate parsing DoS      | Kept compatible `parse5 >=8.1.1` workspace override | Development/test only |

The obsolete `tinypool` override was removed after the Vitest upgrade. The remaining `parse5` override is retained because the project still uses jsdom 26 and the patched parser is compatible with the test environment. No production dependency is affected by these advisories.
