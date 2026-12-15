// Run: node test/next-ride.test.js
const assert = require("node:assert");
const { nextRide, weatherLabel } = require("../js/next-ride.js");

const at = s => new Date(s); // local time
const iso = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()} ${d.getHours()}:${d.getMinutes()}`;

assert.equal(iso(nextRide(at("2026-12-15T12:00"))), "2026-12-20 9:0", "Tuesday -> coming Sunday");
assert.equal(iso(nextRide(at("2026-12-20T08:30"))), "2026-12-20 9:0", "Sunday before 9 -> today");
assert.equal(iso(nextRide(at("2026-12-20T09:00"))), "2026-12-27 9:0", "Sunday at 9 -> next week");
assert.equal(iso(nextRide(at("2026-12-26T23:59"))), "2026-12-27 9:0", "Saturday night -> tomorrow");
assert.equal(iso(nextRide(at("2026-12-31T10:00"))), "2027-1-3 9:0", "crosses the year");
assert.equal(weatherLabel(0)[1], "Céu limpo");
assert.equal(weatherLabel(2)[1], "Pouco nublado");
assert.equal(weatherLabel(63)[1], "Chuva");
assert.equal(weatherLabel(81)[1], "Aguaceiros");
assert.equal(weatherLabel(95)[1], "Trovoada");
console.log("next-ride: ok");
