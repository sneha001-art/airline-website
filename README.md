# Airline Website — Landing Page

A static landing page built from the [Figma design](https://www.figma.com/design/L43qkVb8aFWDqx50IVmdSi/airline-website?node-id=389-6303) ("LANDING PAGE-1.1" frame). Recreates the header, flight search widget, COVID info banner, featured-stays carousel, and destinations mosaic, all sourced from the exported Figma layout, colors, type styles, and image/icon assets.

## Stack

Plain HTML, CSS, and vanilla JavaScript — no build step required.

## Structure

```
index.html          Markup for all sections
css/style.css        Design tokens (colors/type) + layout, extracted from Figma
js/script.js          Smooth-scroll nav, drag-to-scroll carousels, search form UX
assets/icons/         SVG icons + logo exported from Figma
assets/images/        Photography exported from Figma
```

## Running locally

Any static file server works, e.g.:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
