# Security status

**Checked:** 2026-12-22 (Eastern)

**Revision reviewed:** `main@5d7729b2cfa2153244c33fb4c0ec0dbac8676aa0`

Gitleaks reported no candidates in the default-branch history scanned. Semgrep covered 33 files and flagged six unpinned GitHub Actions references for hardening. npm audit reported no advisories across 84 currently resolved dependencies, including development dependencies; no lockfile is committed. Trivy reported no advisories across 72 packages in the isolated Alpine runtime.

No running instance was changed or deployed.
