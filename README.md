# Mars Stone website (Angular + Tailwind)

```bash
npm install
npm start        # http://localhost:4200
npm run build    # output: dist/mars-stone/browser
npm test
```

- **Images:** replace the files in `public/images` (keep the same names).
- **Products, projects, phones, address:** `src/app/core/data.ts`.
- **Colors:** `src/styles.css`.
- **Before launch:** the projects are samples; add the real ones. Confirm the product list with the client.

- **Hero photo:** `public/images/hero.jpg`, cropped from the approved mockup (low resolution). Replace with a high-resolution original.
- **Stone textures** in `public/images` are computer-generated, not photos of the company's stock.
- **Catalogue:** `/catalog` prints itself to PDF, so it follows `data.ts` and your photos.
- **Colour filter:** each product has a `color` in `data.ts`; confirm them against the real slabs.
- **Room preview:** `/visualizer` uses the product image as the stone surface.

## Photos
Photo slots are empty on purpose. Put a file at the path listed in `src/app/core/data.ts` (or `public/images/about.jpg`, `public/images/factory/*.jpg`) and it appears with the watermark.
