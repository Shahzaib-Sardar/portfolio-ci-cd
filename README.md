# Shahzaib Sardar: Portfolio with CI/CD

A personal portfolio website, built for a CI/CD lab. Its purpose is to show
automated delivery: a successful update to `main` publishes the site to GitHub
Pages, and a failed check stops the deployment.

- **Repository:** https://github.com/Shahzaib-Sardar/portfolio-ci-cd
- **Public website:** https://shahzaib-sardar.github.io/portfolio-ci-cd/

## Tools used

- HTML, CSS and vanilla JavaScript
- Vite 8 for the production build
- Node.js 24 and its built-in test runner
- GitHub Actions and GitHub Pages
- Claude Code for AI assistance

## Run it locally

You need Node.js 24 and npm.

```bash
git clone https://github.com/Shahzaib-Sardar/portfolio-ci-cd.git
cd portfolio-ci-cd
npm ci
npm run dev
```

Open the URL that Vite prints. To run the same checks as the pipeline:

```bash
npm ci
npm run check
npm run build
npm test
```

The tests read `dist/index.html`, so build before testing. Use
`npm run preview` to view the production build.

## How the pipeline works

The workflow is in [.github/workflows/pages.yml](.github/workflows/pages.yml).

| Event | Build and checks | Deployment |
|---|---|---|
| Push to `main` | Runs | Runs if the build job passes |
| Pull request targeting `main` | Runs | Skipped |
| Manual run on `main` | Runs | Runs if the build job passes |
| Manual run on another branch | Runs | Skipped |

1. The **build** job installs the locked dependencies, checks the JavaScript
   syntax, builds the site and runs the smoke tests. On `main`, it then uploads
   `dist` as a Pages artifact.
2. The **deploy** job publishes that artifact to GitHub Pages. It has
   `needs: build`, so it runs only when every check has passed.

Updates to `main` deploy automatically, with no manual approval step. Pull
request checks do not publish a preview site.

## Checks and their limitations

| Check | Detects | Does not prove |
|---|---|---|
| JavaScript syntax | Syntax errors in `main.js` | That interactions work or that there are no runtime errors |
| Production build | Errors Vite finds while bundling | That every runtime error is caught |
| Metadata test | A missing title, viewport or description | Complete SEO quality |
| Section test | A missing About, Skills, Projects or Contact section ID | That the content is accurate |
| Local asset test | Missing files referenced directly in the HTML, or a wrong base path | That external links work, or that every asset referenced in CSS or JavaScript exists |

These are smoke tests. They are not an accessibility audit, a security review
or a full browser test, so the site still needs manual checks in a browser.

## AI usage

This project was created with help from Claude Code. See
[AI-USAGE.md](AI-USAGE.md) for the prompts and what the AI produced.

## Submission evidence

Entries marked "Pending" will be filled in as each step is completed.

| Evidence item | URL or reference | Commit SHA |
|---|---|---|
| First successful `main` deployment run | Pending | Pending |
| Visible update deployed automatically | Pending | Pending |
| Failed pull request run | Pending | Pending |
| Repaired pull request run | Pending | Pending |
| Successful feature pull request | Pending | Pending |
| Resulting `main` deployment run | Pending | Pending |
| Rollback (reverted and revert commits) | Pending | Pending |
