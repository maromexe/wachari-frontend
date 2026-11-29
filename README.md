# Wachari — Frontend

Movie recommendation platform (frontend part).

Current stage: university lab works
- Lab 1 - semantic HTML structure
- Lab 2 - CSS styling
- Lab 3 - positioning, Flexbox/Grid, JS libraries (jQuery, Knockout, RequireJS)
- Lab 4 - responsive design, animations, Bootstrap, Sass, form validation

## Structure
- `index.html` - home page (catalog, news, reviews carousel)
- `pages/` - other pages (details, login, register, contact, survey)
  - `news.html` - page built with Bootstrap 5
  - `invitation.html` - printable invitation and envelope, styled with Sass
- `css/` - styles (`invitation.css` is compiled from Sass, don't edit it by hand)
- `scss/` - Sass sources
- `js/` - RequireJS modules
- `assets/` - images, video, audio
- `docs/` - documentation and reports

## Sass
```bash
npm install          # installs the sass compiler
npm run sass         # scss/invitation.scss -> css/invitation.css
npm run sass:watch   # recompile on every save
```
