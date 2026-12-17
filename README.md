# Seint Seint Thu — Profile

A responsive React + Vite profile and portfolio starter.

## Run locally

```sh
npm install
npm run dev
```

## Customize

- Update the introduction, location, email, social links, and project cards in `src/main.jsx`.
- Edit the original digital pieces in `galleryPaintings` and their SVG scenes in `src/main.jsx`; the gallery is available at `/paint-gallery`.
- Edit personal sayings in `personalQuotes` and selected quotations in `admiredVoiceNotes` in `src/main.jsx`.
- Adjust the color palette and responsive layout in `src/styles.css`.
- Replace the portrait illustration in the hero with a photo or your own artwork when ready.

## Analytics and Tag Manager

Copy `.env.example` to `.env`, set `VITE_GTM_CONTAINER_ID` to your Google Tag Manager Container ID and optionally set `VITE_GA_MEASUREMENT_ID` to your GA4 Measurement ID, then rebuild the site. Analytics stays disabled when both values are empty. If direct GA4 is enabled, do not also add the same GA4 property as a GTM tag or page views will be counted twice.

## Project Brief form

Create an EmailJS service and email template, then set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` in `.env`. The form uses these template variables: `name`, `email`, `service`, `budget`, `timeline`, `details`, `subject`, and `message`. If the values are empty, it falls back to the visitor's email app.
