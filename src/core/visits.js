/* ---------- counting visits ---------- */
// Cloudflare Web Analytics counts visits without cookies. The token isn't secret. Previews and copies aren't counted.
// spa: false keeps it to one count each time the website is opened, not one for every page of it.
if (location.hostname === "www.missleesgames.com") {
  const beacon = document.createElement("script");
  beacon.type = "module";
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.dataset.cfBeacon = JSON.stringify({ token: "2ed0939afa124417a4215780d879b661", spa: false });
  document.head.append(beacon);
}
