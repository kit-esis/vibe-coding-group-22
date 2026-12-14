const path = require("path");
const express = require("express");

const app = express();
app.set("view engine", "ejs");

// Eigene Dateien für den Browser (CSS, JavaScript, Logo) aus dem Ordner "public"
app.use(express.static(path.join(__dirname, "public")));
// Kartenbibliothek Leaflet direkt aus dem installierten npm-Paket ausliefern
app.use("/leaflet", express.static(path.join(__dirname, "node_modules", "leaflet", "dist")));

app.get("/", (req, res) => {
  res.render("index", {
    title: "Rügen – StadtApp",
    city: "Rügen"
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log(`Server läuft auf Port 3000`);
});
