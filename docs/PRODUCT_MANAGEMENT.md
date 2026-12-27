# Product Management

Products support database-backed search, status and availability filters, stable pagination, editing, draft saving and publication transitions. Regular and sale prices respect visible/request-quote mode. Duplicate SKU and slug errors are surfaced from database constraints. An `updated_at` equality check prevents a stale editor from silently overwriting a newer change.
