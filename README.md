# Mobi Store

A React and TypeScript storefront for a men’s clothing shop in Nyamirambo, Biryogo Kukagari, Kigali. The catalog, prices, size measurements, delivery fees and return terms are sample data.

## Run locally

Requires Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Use `npm run build` for the type-checked production bundle in `dist/`, and `npm run preview` to serve that bundle locally. When hosting the bundle, configure the static host to serve `index.html` for client-side routes such as `/shop` and `/products/heavyweight-hoodie`.

## Project structure

| Folder | Contents |
| --- | --- |
| `src/app` | Route composition, shared store layout and base styles |
| `src/features/home` | New arrivals, Shop All, T-shirts and the category directory |
| `src/features/catalog` | Mock products, cards, search, filters, sorting and item detail |
| `src/features/bag` | Bag state and quantity controls |
| `src/features/saved` | Saved items and state |
| `src/features/checkout` | Guest checkout, demo confirmation and delivery fee calculation |
| `src/features/info` | Store information, size guide and missing-page state |
| `src/shared` | Currency formatting and browser storage |
| `public/images` | Catalog photography and original campaign artwork |

Bag contents and saved items persist in browser storage. Guest checkout validates sample details, calculates a total and creates a test reference in memory. It performs no network requests and retains no contact or delivery details.

The store location and contact numbers are in `src/shared/storeDetails.ts`. The WhatsApp shortcut uses the first delivery number and the [Simple Icons WhatsApp glyph](https://github.com/simple-icons/simple-icons/blob/develop/icons/whatsapp.svg).

## Design references

- [Wikipedia’s Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) informed the short, concrete merchandise copy. [Sitepeel’s survey of AI website patterns](https://sitepeel.dev/reports/ai-slop-websites-2026/) informed the use of a solid palette, straightforward controls and photography in place of decorative effects.
- [Nielsen Norman Group’s usability heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/) informed consistent navigation, inline feedback and clear recovery from empty states. [Baymard’s product list and filtering research](https://baymard.com/research-articles/current-state-product-list-and-filtering) informed the size, color and price filters and the removable filter summary.
- [Thinking in React](https://react.dev/learn/thinking-in-react) informed component composition and state ownership. [The Redux style guide’s feature-folder guidance](https://redux.js.org/style-guide/#structure-files-as-feature-folders-with-single-file-logic) informed how the code is grouped.

## Demo image assets

The images were created with the built-in image generation tool and saved as JPEGs under `public/images`.

- Campaign prompt for `kigali-menswear.jpg`. Two adult Rwandan men in a burgundy pullover hoodie, straight-fit pants, an ivory T-shirt and an olive cap. Wide editorial crop beside a terracotta wall with a Kigali hillside in the background, directional afternoon light and no lettering.
- Catalog prompt for the eight product JPEGs. A four-by-two studio contact sheet on warm off-white backgrounds with adult East African male models and standalone accessories. The tiles feature an ivory T-shirt, burgundy hoodie, charcoal chinos, cream sneakers, dark denim, washed black T-shirt, olive cap and dark brown leather belt. Each tile was cropped into its own product image.
- T-shirt prompt for `boxy-cotton-tee.jpg` and `striped-crew-neck-tee.jpg`. A two-photo studio diptych on warm beige with adult East African male models, featuring a plain olive boxy cotton T-shirt and a charcoal and ivory striped crew neck. Each portrait was cropped into its own product image.
# mobi-store
