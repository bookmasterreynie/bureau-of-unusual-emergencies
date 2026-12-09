/*
 * Optional Cloudflare Web Analytics loader.
 * It does nothing until the owner supplies a site token in config.js.
 * This works on GitHub Pages; it does not require Cloudflare proxy/DNS hosting.
 */
(function () {
  "use strict";

  var settings = window.BUREAU_CONFIG || {};
  var token = typeof settings.cloudflareBeaconToken === "string"
    ? settings.cloudflareBeaconToken.trim()
    : "";

  if (!token) return;

  // Avoid accidentally loading the beacon twice if this file is included twice.
  if (document.querySelector('script[data-bue-cloudflare-beacon="true"]')) return;

  var beacon = document.createElement("script");
  beacon.defer = true;
  beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
  beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: token }));
  beacon.setAttribute("data-bue-cloudflare-beacon", "true");
  beacon.crossOrigin = "anonymous";
  document.head.appendChild(beacon);
})();
