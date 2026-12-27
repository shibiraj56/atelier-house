# Collection Management

Collections can be created and edited from `/admin/collections`. The editor validates names, slugs, status and display order, searches database-backed products and persists selected membership through `admin_replace_collection_products` in one database transaction. The function rejects duplicate product ids, checks the collection timestamp and records an audit event. Image upload remains deferred to Phase 06.
