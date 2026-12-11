# Security Policy

## Supported Versions

Security updates are applied to the `main` branch of `Zektopic/portfolio-manupa`.

## Reporting a Vulnerability

If you discover a security vulnerability in this portfolio application or its configuration, please report it responsibly rather than opening a public issue:

1. Use GitHub's private vulnerability reporting feature (**Security** -> **Advisories** -> **Report a vulnerability**) on `Zektopic/portfolio-manupa`, or contact the maintainer via the links listed on the portfolio profile.
2. Include a clear description of the issue, steps to reproduce, and any potential impact.
3. Allow reasonable time for triage and remediation before public disclosure.

## Security Practices

- Static assets and HTML routes are served with explicit security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`) configured in `next.config.ts`.
- Dependencies are monitored with Dependabot and verified via lockfile audits.
