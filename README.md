# CryptoTrack — Live Crypto Prices Dashboard

A clean, real-time cryptocurrency price tracker built with **Node.js**, **Express**, **EJS**, and the **CoinGecko API**. Displays the top 20 coins by market cap with live prices, 24h changes, and aggregate market stats.


## Features

- **Live Data** — Fetches top 20 cryptocurrencies from the CoinGecko API (free, no key required)
- **Stats Bar** — Total market cap, 24h trading volume, coins tracked, and last updated timestamp
- **Price Table** — Rank, coin logo, name, symbol, USD price, 24h change (color-coded), and market cap
- **Auto-Refresh** — Page refreshes every 60 seconds to keep data current
- **Error Handling** — Graceful fallback UI when the API is unreachable
- **Responsive** — Mobile-friendly layout that hides less important columns on small screens
- **Dark Theme** — Cyberpunk-inspired dark UI with grid texture background and smooth animations

---

## Tech Stack

| Layer      | Technology                     |
|------------|--------------------------------|
| Server     | Node.js + Express 5            |
| Templating | EJS (with partials)            |
| HTTP Client| Axios                          |
| API        | CoinGecko (free, no API key)   |
| Styling    | Custom CSS (CSS Variables, Grid, Flexbox) |
| Fonts      | Google Fonts (Syne, Space Mono)|

---

## Project Structure

```
Crypto Website/
├── index.js                  # Express server & API logic
├── package.json
├── public/
│   └── css/
│       └── style.css         # All styles
└── views/
    ├── index.ejs             # Main page template
    └── partials/
        ├── header.ejs        # <head>, meta tags, font & CSS imports
        └── footer.ejs        # Footer markup
```
