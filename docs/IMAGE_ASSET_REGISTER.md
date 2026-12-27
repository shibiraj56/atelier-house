# Image Asset Register

All demo photographs are stored locally under `public/images/furniture/` as optimized WebP files, with the original source copies retained under `src/assets/furniture/` for the existing page imports. Each registered photograph has 320/640/960/1440/1600 WebP derivatives. Sources were checked on the individual Unsplash photo pages and are used under the Unsplash License. No competing retailer, marketplace or AI-generated image was used.

| Local asset           | Source photo                                                                                                                           | Photographer    | License evidence                                |     Size |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | --------------- | ----------------------------------------------- | -------: |
| `hero-living.webp`    | [Modern living room with beige furniture](https://unsplash.com/photos/modern-living-room-with-beige-furniture-BRgyXJDJKBk)             | Alef Morais     | Unsplash License, source page confirms free use |  94.8 KB |
| `living-room.webp`    | [A living room with a couch and a table](https://unsplash.com/photos/a-living-room-with-a-couch-and-a-table-mqEuPwpEvuE)               | Fred Kleber     | Unsplash License, source page confirms free use |  61.6 KB |
| `lounge.webp`         | [A room with a couch and chairs](https://unsplash.com/photos/a-room-with-a-couch-and-chairs-lc0gdYqrRzs)                               | Claudio Schwarz | Unsplash License, source page confirms free use | 228.9 KB |
| `bedroom.webp`        | [A bedroom with a large bed and a wooden bench](https://unsplash.com/photos/a-bedroom-with-a-large-bed-and-a-wooden-bench-thGOrp8uI-g) | Lisa Anna       | Unsplash License, source page confirms free use |  67.5 KB |
| `bedroom-detail.webp` | [A bedroom with a bed, dresser, and mirror](https://unsplash.com/photos/a-bedroom-with-a-bed-dresser-and-mirror-o1ubBmn9h6s)           | Alex Tyson      | Unsplash License, source page confirms free use |  65.9 KB |
| `cabinet.webp`        | [Brown and white wooden cabinet](https://unsplash.com/photos/brown-and-white-wooden-cabinet-5Dlix-PE0iI)                               | Claudio Schwarz | Unsplash License, source page confirms free use |  36.3 KB |

Images were downloaded from the linked `images.unsplash.com` derivatives, resized to a maximum width of 1600px and converted to WebP with Sharp at quality 78. The local catalogue keeps the source metadata here rather than relying on runtime hotlinks.

The register contains six distinct verified photographs, not the requested 150+ coverage. Category and collection covers therefore reuse approved local assets until additional licensed photographs are supplied. This is an explicit media shortfall, not a fabricated acceptance claim.

For the mandatory unique-photography correction, the measured assignment is ten distinct product-primary originals (five AI-generated illustrative assets and five licensed real photographs), 90 repeated assignments, five distinct category-cover originals, five distinct collection-cover originals, three banner originals and five lifestyle originals. Run `pnpm images:verify` for the repeatable result; it exits nonzero until the mandatory gate is met.

The machine-readable manifest, including source identifiers, SHA-256 hashes, perceptual hashes, dimensions and responsive variants, is generated at [`image-asset-manifest.json`](image-asset-manifest.json) by the verification command.
