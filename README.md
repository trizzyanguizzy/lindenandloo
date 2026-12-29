# Linden & Loo website
Prices, phone, email, reviews and the photo list all live in **site.config.mjs**. Words live in `src/pages.mjs`. Every push to `main` tests the prices, builds the site and publishes it.

Run it yourself: `node test.mjs && node build.mjs`, then serve `_site`. There is nothing to install.

## Before you open
1. Fill in `phone`, `email` and `formEndpoint` (a Formspree form address) in `site.config.mjs`.
2. Check every price and promise against your real trailer, insurance and rental agreement.
3. Remove trailers you don't own yet from `trailers`.
4. Set `preLaunch: false`. That removes the yellow strip and lets Google list the site.
5. When you own the domain: change `url`, then add the domain under Settings, Pages, Custom domain.

Fonts: Young Serif and Hanken Grotesk, both SIL Open Font License.

## Cards, signs and ads
`print/make.py` makes them all. Change the name, phone or couple with its options (see the top of the file).
