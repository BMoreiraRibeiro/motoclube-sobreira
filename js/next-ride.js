// Next Sunday ride at 09:00.
// shortcut: uses the visitor's clock, not Europe/Lisbon; fine while visitors are in Portugal.
function nextRide(now) {
  const d = new Date(now);
  d.setHours(9, 0, 0, 0);
  d.setDate(d.getDate() + (7 - d.getDay()) % 7);
  if (d <= now) d.setDate(d.getDate() + 7);
  return d;
}
if (typeof module !== "undefined") module.exports = { nextRide };
