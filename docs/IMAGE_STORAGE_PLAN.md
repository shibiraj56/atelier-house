# Image storage plan

Future uploads use separate Supabase Storage paths for products, categories, collections, banners and branding. The client will validate type/size, resize, convert to WebP where supported, compress to approximately 100–250 KB where quality permits, preview, upload with unique object names, then persist metadata and alt text. Replacements must be atomic from the user perspective; referenced assets cannot be deleted accidentally. Live uploads are deliberately not implemented in Phase 01.
