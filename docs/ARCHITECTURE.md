# Framework Architecture

```mermaid
flowchart TD
  A[Playwright test specs] --> B[Custom API fixtures]
  B --> C[API client classes]
  C --> D[Playwright APIRequestContext]
  D --> E[Restful-Booker API]
  A --> F[Zod response schemas]
  A --> G[Assertions]
  G --> H[HTML and JSON reports]
```

## Design
- **Tests:** business-readable scenarios grouped by endpoint/domain.
- **Fixtures:** construct reusable API clients, acquire auth tokens and create isolated bookings.
- **Clients:** encapsulate HTTP routes and headers; tests assert behavior rather than assemble URLs repeatedly.
- **Data:** factory creates unique booking payloads; credentials are environment-configurable.
- **Schemas:** Zod validates response shape and key data types at runtime.
- **Configuration:** central base URL, timeouts, retries, workers and reporters.

## Execution lifecycle
1. Playwright creates the request context.
2. Fixtures instantiate API clients.
3. Tests call endpoint methods.
4. Assertions validate status, headers, body, schema and persisted state.
5. Playwright writes HTML and JSON results.

## Reliability considerations
The target is a shared public demo API. It resets data periodically and can be unavailable or rate-limited. The framework generates unique records and avoids assumptions about seeded IDs. It does not run destructive tests against production systems.
