# API Test Plan

## Objective
Validate the public Restful-Booker API's health, authentication, booking CRUD operations, filters, response contracts and common negative paths.

## Scope
- `GET /ping`
- `POST /auth`
- `GET /booking` with name/date filters
- `GET /booking/{id}`
- `POST /booking`
- `PUT /booking/{id}`
- `PATCH /booking/{id}`
- `DELETE /booking/{id}`

## Test types
Smoke, functional, negative, boundary-oriented input checks, response contract/schema, header and end-to-end lifecycle checks.

## Test data and isolation
Tests create uniquely named bookings through a fixture. Mutating operations use a fresh token. The public service is shared and resets periodically; tests must not rely on pre-seeded IDs or persistent data. The service may be rate-limited or temporarily unavailable.

## Entry / exit criteria
Entry: Node.js LTS installed, dependencies installed, API reachable. Exit: typecheck succeeds and all applicable tests pass; failures caused by public service instability are investigated rather than silently ignored.

## Out of scope
Load/performance testing, security penetration testing, and testing the API's internal implementation.
