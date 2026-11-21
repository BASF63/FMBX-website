# fmbx business website starter

A responsive one-page business website for fmbx, built with plain HTML, CSS and JavaScript.

## Run locally
Open this folder in VS Code and launch `index.html` with the Live Server extension.

## Customize before publishing
- Replace `Team Member One/Two/Three` in `index.html` with the real names.
- Replace the three role descriptions with each person's actual role.
- Add portrait photos as `images/team/team-1.jpg`, `team-2.jpg`, and `team-3.jpg` (square or portrait crops work well).
- The supplied FMBX logo is stored locally at `images/fmbx-logo.png` and is used in the header and footer.
- Update `hello@fmbx.de`, the location text and LinkedIn URL if needed.
- Review all English and German wording in `js/script.js` and adjust it to your exact services.
- Hero and banner images currently load from Unsplash and need an internet connection. You can replace the URLs in `index.html` and `css/style.css` with your own images.

## Language switch
The DE/EN button in the header switches all page text between English and German. Edit the `translations` object in `js/script.js` to change translations.

## Notes
This is a static front-end website. The email link opens the visitor's email app; there is no server-side contact form yet. No build step is required. For Cloudflare Pages, use the repository root as the output directory.
