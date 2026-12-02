# Security and privacy baseline

The site is statically generated and has no accounts, database, server processing or secret-bearing runtime.

- Avoid committing secrets.
- Keep dependencies limited and reviewed.
- Use HTTPS and configure hosting/DNS deliberately.
- Avoid tracking and third-party scripts by default.
- Reassess before adding forms or server-side features.
- The GitHub repository is currently public; treat all committed files as publicly visible. Repository visibility was not changed during this work.

## Dependency review

The 2 December 2026 CI audit initially found five advisories in the Astro 5 dependency tree (one critical, three high and one low). Astro and its RSS integration were upgraded to patched releases; subsequent CI audits reported zero known vulnerabilities. CI records an audit summary on each build. This is a point-in-time check, not a guarantee, and dependencies should be reviewed again when changed.

## Deployment workflow credentials

The Pages workflow uses the automatically issued GitHub Actions token with read-only repository contents permission to fetch the SHA-256 repository. The authenticated remote URL is reset immediately after the fetch so the token is not retained in the local Git configuration used by later build steps.
