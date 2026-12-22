// Per-post view count next to "min read". Backend: workers/views (Cloudflare Worker + D1).
// Counts once per tab (sessionStorage); localStorage.noViewCount = 1 reads without counting.
// Any failure leaves the counter hidden, so a blocked request never shows "0 views".
(function () {
  var API = "https://views.yourspraveen.com";
  var el = document.querySelector(".post-views[data-path]");
  if (!el || !window.fetch) return;
  var path = el.getAttribute("data-path");
  var key = "pv:" + path;
  var readOnly = false;
  try {
    readOnly = localStorage.getItem("noViewCount") === "1" || sessionStorage.getItem(key) === "1";
  } catch (e) { /* storage blocked: count normally */ }

  var req = readOnly
    ? fetch(API + "/views?path=" + encodeURIComponent(path))
    // text/plain keeps this a simple CORS request (no preflight).
    : fetch(API + "/hit", { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify({ path: path }) });

  req.then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (d) {
      if (!readOnly) { try { sessionStorage.setItem(key, "1"); } catch (e) {} }
      var n = d && d.views;
      if (!(n > 0)) return;
      el.querySelector(".post-views-n").textContent = n.toLocaleString() + (n === 1 ? " view" : " views");
      el.hidden = false;
    })
    .catch(function () {});
})();
