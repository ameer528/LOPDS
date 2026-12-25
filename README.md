# LOP Department Store — Phase 1

A responsive React + Vite storefront foundation for LOP Department Store.

## Included in Phase 1
- Quiet-luxury visual direction with black, white and neutral tones
- Responsive desktop and mobile navigation
- Homepage hero and introduction
- Department cards
- Demonstration product grid
- Brand discovery section
- Editorial section
- Newsletter UI placeholder
- Footer
- NGN/USD display toggle (presentation-only in this phase)

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Create a production build
```bash
npm run build
```

## Important notes
- Product names, brands, images and prices are demonstration placeholders.
- The currency toggle changes the displayed sample prices only. Live currency configuration and exchange-rate management will be implemented with the backend.
- Search, account, wishlist, cart, newsletter persistence, payments and WhatsApp order creation are UI placeholders for later phases.
- Images currently load from Unsplash and require an internet connection.
- Replace the placeholder campaign imagery and sample catalogue with LOP-approved assets before launch.
- Do not add payment secrets to frontend environment variables. Payment operations must be handled server-side.
