# सामाजिक समरसता महायज्ञ — सहभागिता पंजीकरण

राष्ट्रीय हिन्दू रक्षा परिषद के सामाजिक समरसता महायज्ञ, 24 जनवरी 2027, लखनऊ के लिए हिंदी में तैयार responsive landing page.

## Run locally

Requires Node.js 18 or later. No package installation is needed.

```sh
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173).

Set `PORT` to choose a different local port.

## Files

- `index.html` — page content and form
- `styles.css` — responsive visual styles
- `brand.css` — RHRP website color palette and brand mark styling
- `assets/rhrp-logo.png` — official logo from [rhrp.in](https://www.rhrp.in/logo.png)
- `app.js` — form validation, participant card generation/download, and WhatsApp share link
- `server.js` — minimal Node.js static server

## Registration behavior

The current page creates a card in the participant's browser. It does not send or persist registrations to an organization database. A registration API and storage service must be connected before using the page to collect live participant records. WhatsApp opens with a prepared message; the participant chooses the recipient and attaches the downloaded card.

