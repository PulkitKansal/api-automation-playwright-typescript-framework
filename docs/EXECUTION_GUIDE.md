# Execution Guide (Windows PowerShell)

## Prerequisites
- Node.js 20+ (Node.js 22 LTS recommended)
- npm
- VS Code (optional)
- Internet access to the public Restful-Booker API

## Setup
```powershell
npm install
Copy-Item .env.example .env
```
Edit `.env` only if you need to change the base URL or credentials. The default demo credentials are for the public practice service, not a private account.

## Run
```powershell
npm run typecheck
npm test
npm run test:smoke
npm run test:auth
npm run test:booking
npm run test:negative
```

## Reports
```powershell
npm run report
```
HTML report: `playwright-report/index.html`  
JSON report: `test-results/results.json`

## Troubleshooting
- **Timeout / connection error:** check internet access and API availability.
- **401/403:** confirm auth credentials and that token fixtures are being used.
- **Unexpected status from negative test:** inspect the live API response; this is a practice API with some non-standard behavior.
- **TypeScript error:** run `npm run typecheck` and fix compile errors before committing.

The public API may reset its sample data every few minutes. Tests should create their own records and should not assume that a previous run's booking IDs remain valid.
