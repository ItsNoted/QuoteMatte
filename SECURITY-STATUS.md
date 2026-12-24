# Security status

**Checked:** 2026-12-24 (Eastern)

**Revision reviewed:** `main@c072ad89b3bbd22dc2b6ec6a64ffd191758d1d30`

Gitleaks 8.30.1 found zero candidates. Semgrep 1.190.0 scanned 35 files with six existing signals and zero parser diagnostics. An isolated dependency resolution, npm audit and Trivy 0.77.0 (fresh December 24 database) covered 84 npm dependencies with zero vulnerabilities. Trivy scanned the upstream nginx:alpine base (72 packages, 19 package/advisory entries with fixes available); official Alpine indexes contain the fixed versions and the existing Dockerfile upgrades packages. No Docker runtime was available to verify an exact rebuilt application image. No new source patch was confirmed.

No running instance was changed or deployed.
