# TODO: Implement Redis Caching for Invoice Data

## Overview
Implement Redis caching for invoice data in the BillGenie backend to improve performance by reducing database queries for frequently accessed invoices.

## Steps
- [x] Modify `getById` in `invoiceController.js` to check Redis cache first, then DB if not cached, and cache the result.
- [x] Modify `getAll` in `invoiceController.js` to cache paginated results where possible (e.g., for common filters).
- [x] Modify `update` in `invoiceController.js` to invalidate cache for the updated invoice.
- [x] Modify `deleteInvoice` in `invoiceController.js` to invalidate cache for the deleted invoice.
- [x] Add cache expiration (e.g., 1 hour) to prevent stale data.
- [x] Test caching functionality by running the server and making requests.
- [x] Ensure Redis is running locally or in environment.

## Notes
- Redis client is already set up in `index.js` as `global.redisClient`.
- Use JSON.stringify/parse for storing/retrieving objects in Redis.
- Handle cache misses gracefully.
