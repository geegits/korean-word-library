/* ---------- counting visits ---------- */
// Cloudflare Web Analytics counts visits without cookies. The token isn't secret. Previews and copies aren't counted.
if (location.hostname === "www.missleesgames.com") {
  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = JSON.stringify({ token: "2ed0939afa124417a4215780d879b661" });
  document.head.append(beacon);
}
