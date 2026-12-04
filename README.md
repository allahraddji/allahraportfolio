# Allahra Dionadji Gilchrist — Portfolio

Editable React + Vite portfolio. Open this folder in VS Code and run `npm install` once, then `npm run dev` to start the local preview. Run `npm run build` to make a production build.

## Edit the site

- `src/App.jsx` contains the page sections, desktop navigation, full-screen menu, footer links, and local detail pages.
- `src/data.js` contains project cards, service details, filter categories, and skills.
- `src/Effects.jsx` contains the cursor follower, scroll reveals, count-up stats, magnetic controls, card tilt/spotlight, scroll progress, and floating contact button.
- `src/styles.css` contains the layout, responsive styles, menu transitions, cursor, hover states, parallax, ticker, and motion preferences.
- `public/assets` and `public/projects` contain images, fonts, and reference site assets.

The navigation includes Accueil, Projets, Services (with all four service pages), Boutique, Ressources, À propos, Coaching privé, Contact, and footer links for Mentions légales, CGV, and Confidentialité. Service and information pages are local React routes so their content can be edited in `src/App.jsx`.

Animations respect the system's reduced-motion setting. The custom cursor runs on mouse/trackpad devices and is hidden on touch screens.
