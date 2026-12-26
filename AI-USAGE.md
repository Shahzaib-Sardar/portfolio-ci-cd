# AI usage

- **Tool:** Claude Code (model: Claude Opus 5.6)
- **Date:** 26 December 2026

## Main prompt

I gave the tool the lab manual (`Portfolio_CICD_Lab.pdf`) and asked it to:

> Create a folder portfolio-ci-cd and do all work inside it. Complete Sections
> 3 to 7 only, following its file names, scripts, versions and tests exactly.

The prompt included my name, role, education, experience, skills, projects,
certifications and public contact links. It also said:

> Do not include a phone number or address. Do not invent anything. Do not
> create GitHub Actions files, and do not commit or push. Run npm ci, npm run
> check, npm run build and npm test, fix failures, and show me the results.

## Follow-up prompt

> Create .github/workflows/pages.yml exactly as in Section 10 of the manual,
> and README.md as Sections 8, 21 and 22 describe. Do not commit or push.

## What the AI produced

- `index.html`, `style.css` and `main.js`: the portfolio page
- `vite.config.js`, `.gitignore` and `tests/site.test.mjs`: copied from the manual
- `package.json` and `package-lock.json`: created with the manual's npm commands
- `.github/workflows/pages.yml`: copied from the manual
- `README.md` and this file

## Key changes I made

TODO: list the changes you made after reviewing the page.

## Problems corrected

TODO: list any problems you found and how they were fixed.
