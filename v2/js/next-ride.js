// Next Sunday ride at 09:00.
// shortcut: uses the visitor's clock, not Europe/Lisbon; fine while visitors are in Portugal.
function nextRide(now) {
  const d = new Date(now);
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + (7 - d.getDay()) % 7);
  if (d <= now) d.setDate(d.getDate() + 7);
  return d;
}

// WMO weather code -> [emoji, Portuguese label].
function weatherLabel(code) {
  if (code === 0) return ["☀️", "Céu limpo"];
  if (code <= 2) return ["🌤️", "Pouco nublado"];
  if (code === 3) return ["☁️", "Nublado"];
  if (code <= 48) return ["🌫️", "Nevoeiro"];
  if (code <= 57) return ["🌦️", "Chuvisco"];
  if (code <= 67) return ["🌧️", "Chuva"];
  if (code <= 77) return ["❄️", "Neve"];
  if (code <= 82) return ["🌦️", "Aguaceiros"];
  if (code <= 86) return ["❄️", "Neve"];
  return ["⛈️", "Trovoada"];
}
if (typeof module !== "undefined") module.exports = { nextRide, weatherLabel };
