# API Test Case Catalogue

| ID | Area | Scenario | Expected result |
|---|---|---|---|
| API-001 | Health | GET /ping | 201 Created |
| API-002 | Health | Health content type | text/plain |
| API-003 | Auth | Valid credentials | Token returned |
| API-004 | Auth | Invalid password | Bad credentials; no token |
| API-005 | Auth | Invalid username | Bad credentials; no token |
| API-006 | Auth | Empty credentials | No token |
| API-007 | Auth | Missing password | No token |
| API-008 | Read | List booking IDs | Array returned |
| API-009 | Read | Filter first name | Matching ID included |
| API-010 | Read | Filter last name | Array returned |
| API-011 | Read | Retrieve created booking | 200 and valid schema |
| API-012 | Read | Unknown booking ID | 404 |
| API-013 | Read | Non-numeric ID | Client error or not found |
| API-014 | Create | Valid booking | 200 and booking ID |
| API-015 | Create | Retrieve after create | Persisted booking matches |
| API-016 | Create | Empty body | Request rejected |
| API-017 | Create | Invalid content type | Request rejected |
| API-018 | Update | Full update | Updated fields persisted |
| API-019 | Update | Partial update | Supplied field changes only |
| API-020 | Update | Missing authentication | 401/403 |
| API-021 | Update | Invalid token | 401/403 |
| API-022 | Update | Unknown booking ID | Update unsuccessful |
| API-023 | Delete | Delete existing booking | Delete accepted; subsequent GET 404 |
| API-024 | Delete | Missing authentication | 401/403 |
| API-025 | Delete | Invalid token | 401/403 |
| API-026 | Contract | JSON content type | application/json |
| API-027 | Contract | Booking ID type | Positive integer |
| API-028 | Contract | Date fields | YYYY-MM-DD |
| API-029 | Filter | First and last name | Created booking included |
| API-030 | Filter | Check-in date | Array returned |
| API-031 | Filter | Check-out date | Array returned |
| API-032 | Filter | Unmatched name | Empty or valid array |

Note: expected status codes reflect observed/documented Restful-Booker behavior, which is not always identical to conventional REST expectations. The live practice service can change or reset; verify actual results when executing.
