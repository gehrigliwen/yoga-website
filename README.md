# Pankaj Sharma Yoga Studio Website (Static)

Static HTML/CSS/JS website with:

- `index.html` (landing)
- `classes.html` (Momoyoga schedule integration via JavaScript, no iframe)
- `prices.html` (price overview + Momoyoga pricing CTA)

## Files

- `index.html`
- `classes.html`
- `prices.html`
- `assets/css/styles.css`
- `assets/js/main.js`
- `README.md`

## Run locally

Open any page directly in the browser, for example:

- `index.html`

Or use a local server (recommended), e.g. VS Code Live Server.

## Connect Momoyoga (important)

Momoyoga does **not** support iframe embeds for the schedule on websites.
Use the **JavaScript integration** provided by Momoyoga.

### 1) Get your Momoyoga links

In Momoyoga, get your unique links (for example from settings/share links / schedule registration links):

- your public booking calendar URL
- your pricing / passes purchase URL

### 2) Replace placeholders in `assets/js/main.js`

Replace these placeholders:

- `BOOKING_CALENDAR_URL_PLACEHOLDER`
- `PRICING_URL_PLACEHOLDER`
- `MOMOYOGA_JS_EMBED_SNIPPET_PLACEHOLDER`

The config object in `assets/js/main.js` contains:

- `BOOKING_CALENDAR_URL`
- `PRICING_URL`
- `MOMOYOGA_SCHEDULE_SCRIPT_URL`

### 3) Paste the official Momoyoga JavaScript schedule integration snippet

In `assets/js/main.js`, find:

- `MOMOYOGA_JS_EMBED_SNIPPET_PLACEHOLDER`

Paste the official Momoyoga JavaScript schedule integration snippet there (or adapt the `loadMomoyogaSchedule()` function with the exact script URL + initialization code from Momoyoga).

## Fallback behavior

If Momoyoga is not connected yet (placeholder values still present), the Classes page shows a fallback card:

- “Booking calendar will appear here once Momoyoga is connected.”
- button linking to `BOOKING_CALENDAR_URL_PLACEHOLDER`

## Notes

- Default language is EN (`EN/DE` toggle stored in `localStorage`)
- Responsive header with mobile hamburger menu
- Active nav item is underlined
