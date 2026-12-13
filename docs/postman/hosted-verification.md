# Hosted Data API verification

Ran the Postman collection with Newman against the CampusStore development project using the publishable key.

| Request | HTTP status | Response summary |
| --- | --- | --- |
| List categories | 200 | 5 rows |
| List products | 200 | 15 rows |
| Products in the selected category | 200 | 3 rows |
| Products under ₹100 by price | 200 | 8 rows |
| Guest must be denied a no-op price update | 401 | PostgreSQL code 42501 |
| Price remains unchanged | 200 | 1 rows, price ₹89 |

All six assertions passed. The guest PATCH sent the price captured by the original read and was denied. The final GET confirmed the original price.
