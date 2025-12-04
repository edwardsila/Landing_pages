Wi‑Fi Login Page — simple static scaffold

Files:
- `index.html` — login page
- `styles.css` — styling
- `script.js` — simple form handling
- `success.html` — post-login success page


Open locally

- Option 1: Open `index.html` directly in your browser (works for static usage).
- Option 2: Run a simple static server (recommended so redirects work). In PowerShell run:

```powershell
cd "c:\Users\Administrator\Documents\Landing_pages\wifi-login"
python -m http.server 8000; Start-Process "http://localhost:8000"
```

Then open `http://localhost:8000` in your browser.

Notes about the current layout

- The login UI now places the Wi‑Fi logo above the card and the form only asks for a **password**.
- The flow is client-side only: entering any non-empty password will simulate a connection and redirect to `success.html`.
- To plug into a real authentication backend replace the simulation in `script.js` with a fetch/XHR POST to your server and handle the response.

Customization

- Change the network name inside `index.html` (`Guest_WiFi`).
- Replace the SVG logo in `index.html` with your branding.

License

- This scaffold is permissive — feel free to adapt for your landing/captive portal.
