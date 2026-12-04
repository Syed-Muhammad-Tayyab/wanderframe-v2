<div align="center">

**Developed by Syed Muhammad Tayyab**

# Security policy

</div>

Wanderframe is a static frontend: it has no server, database or user accounts. The only data that leaves the browser is a contact or newsletter form submission, sent to the form endpoint you configure.

## Reporting a vulnerability

Please don't open a public issue. Send a private message to [@Syed-Muhammad-Tayyab](https://github.com/Syed-Muhammad-Tayyab) with steps to reproduce. You'll get a reply within a week.

## Notes for deployers

- Variables prefixed `VITE_` are bundled into the public JavaScript. Only put public form endpoints there, never secrets.
- Keep `.env` out of git (it's already in `.gitignore`).

<div align="center"><sub>Developed by Syed Muhammad Tayyab</sub></div>
