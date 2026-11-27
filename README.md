# Elektro Edi

Faqe prezantuese në shqip për instalime elektrike dhe pajisje sanitare, e ndërtuar me React dhe Vite.

## Zhvillimi

Përdor Node.js 22.12 ose një version më të ri.

```sh
npm ci
npm run dev
npm run build
```

Kategoritë, përshkrimet dhe fotografitë e katalogut përcaktohen në `src/catalog.js`. Fotografitë ruhen në `public/foto`. Fotografitë e punimeve vijnë nga galeria e Edison Ismajlit. Imazhi kryesor dhe shembujt e lavamanit dhe tualetit janë pamje ilustruese dhe shënohen si të tilla në faqe.

## Publikimi

Importo depon në Netlify dhe zgjidh degën `main`. Skedari `netlify.toml` përcakton komandën e ndërtimit, dosjen `dist` dhe hapjen direkte të rrugës `/produktet`.
