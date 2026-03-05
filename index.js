import express from "express";
import axios from "axios";

const app = express();
const port = 3000;

app.use(express.static("public"));

// Helper: format large numbers
function formatNumber(num) {
  if (num >= 1e12) return "$" + (num / 1e12).toFixed(2) + "T";
  if (num >= 1e9)  return "$" + (num / 1e9).toFixed(2) + "B";
  if (num >= 1e6)  return "$" + (num / 1e6).toFixed(2) + "M";
  return "$" + num.toLocaleString();
}

app.get("/", async (req, res) => {
  try {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets",
      {
        params: {
          vs_currency: "usd",
          order: "market_cap_desc",
          per_page: 20,
          page: 1,
          sparkline: false,
        },
      }
    );

    const cryptos = response.data;

    // Compute stats
    const totalMarketCap = cryptos.reduce((sum, c) => sum + (c.market_cap || 0), 0);
    const totalVolume = cryptos.reduce((sum, c) => sum + (c.total_volume || 0), 0);

    res.render("index.ejs", {
      cryptos,
      stats: {
        coinsTracked: cryptos.length,
        marketCap: formatNumber(totalMarketCap),
        volume24h: formatNumber(totalVolume),
        lastUpdated: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
      },
      error: null,
    });
  } catch (error) {
    console.error("Failed to make request:", error.message);
    res.render("index.ejs", {
      cryptos: [],
      stats: {
        coinsTracked: 0,
        marketCap: "—",
        volume24h: "—",
        lastUpdated: "—",
      },
      error: "Unable to fetch data. Please try again later.",
    });
  }
});

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});