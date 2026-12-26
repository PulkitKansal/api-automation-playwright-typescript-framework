# API Automation Framework | Playwright + TypeScript

[![Playwright](https://img.shields.io/badge/Playwright-API%20Testing-2EAD33?logo=playwright)](https://playwright.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-Strict-blue?logo=typescript)](https://www.typescriptlang.org/) [![CI](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions)](https://github.com/features/actions)

A portfolio-oriented API test automation framework built with Playwright's `APIRequestContext` and TypeScript. It exercises authentication, booking CRUD operations, filtering, negative paths and response contracts against the public [Restful-Booker API](https://restful-booker.herokuapp.com/apidoc/index.html).

## Highlights
- API client abstraction for authentication and booking endpoints
- Reusable fixtures for API clients, tokens and isolated test bookings
- Positive and negative scenarios
- Runtime response validation with Zod
- Environment-based configuration
- HTML and JSON reports
- GitHub Actions CI workflow
- Test plan, architecture and execution documentation

## Tech stack
| Technology | Purpose |
|---|---|
| Playwright Test | HTTP requests, test runner, assertions and reports |
| TypeScript | Strict typing and maintainable test code |
| Zod | Runtime response contract validation |
| dotenv | Environment configuration |
| GitHub Actions | CI execution |

## Project structure
```text
api-automation-playwright-typescript/
├── .github/workflows/api-tests.yml
├── docs/                       # Test plan, catalogue, architecture, guide
├── src/
│   ├── clients/                # Auth and booking API clients
│   ├── data/                   # Booking data factory and credentials
│   ├── fixtures/               # Shared API fixtures
│   └── schemas/                # Zod response schemas
├── tests/                      # Health, auth, booking and filter specs
├── .env.example
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Quick start (Windows PowerShell)
```powershell
npm install
Copy-Item .env.example .env
npm run typecheck
npm test
```

## Available commands
| Command | Purpose |
|---|---|
| `npm test` | Run all API tests |
| `npm run test:smoke` | Run smoke-tagged tests |
| `npm run test:auth` | Run authentication tests |
| `npm run test:booking` | Run booking tests |
| `npm run test:negative` | Run negative tests |
| `npm run typecheck` | TypeScript compile check |
| `npm run report` | Open the HTML report |

## API coverage
`GET /ping`, `POST /auth`, `GET /booking`, `GET /booking/{id}`, `POST /booking`, `PUT /booking/{id}`, `PATCH /booking/{id}`, and `DELETE /booking/{id}`.

## CI
GitHub Actions runs type checking and the API suite on pushes and pull requests. See `.github/workflows/api-tests.yml`.

## Important notes
Restful-Booker is a shared demo service. It resets seeded records periodically and may occasionally be unavailable or rate-limited. The tests create their own bookings and should be treated as practice/portfolio automation, not production monitoring. Some error responses are non-standard; expected behavior is documented in `docs/TEST_CASES.md`.

## Documentation
- [Test plan](docs/TEST_PLAN.md)
- [Test cases](docs/TEST_CASES.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Execution guide](docs/EXECUTION_GUIDE.md)

## Related portfolio
This API project complements a browser UI automation portfolio. Keep API and UI frameworks in separate repositories so each has a clear purpose and CI history.

## Author
**Pulkit Kansal**
