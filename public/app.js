// Interaktive Karte von Rügen mit Leaflet und OpenStreetMap

// Ausdehnung der Insel Rügen (Südwest- und Nordost-Ecke).
// Beim Laden wird die Karte so eingestellt, dass die ganze Insel zentriert zu sehen ist –
// auf dem Smartphone genauso wie am großen Bildschirm.
const RUEGEN_BOUNDS = [
  [54.22, 13.1], // Südwesten
  [54.69, 13.76] // Nordosten
];

const map = L.map("map");

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-Mitwirkende'
}).addTo(map);

map.fitBounds(RUEGEN_BOUNDS);
