// "Most read" strip on /blogs/. Data: GET https://views.yourspraveen.com/top (workers/views).
// Titles come from the post cards already on the page, so only posts in this build show.
// Hidden unless the top post has at least data-min-views views; any failure keeps it hidden.
(function () {
  var API = "https://views.yourspraveen.com";
  var box = document.getElementById("most-read");
  if (!box || !window.fetch) return;
  var min = parseInt(box.getAttribute("data-min-views"), 10) || 0;

  var titles = {};
  document.querySelectorAll(".blog-card .blog-card-link").forEach(function (a) {
    var t = a.querySelector(".blog-card-title");
    if (t) titles[new URL(a.href, location.href).pathname] = { href: a.getAttribute("href"), title: t.textContent.trim() };
  });

  fetch(API + "/top?n=3")
    .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
    .then(function (d) {
      var top = (d && d.top || []).filter(function (p) { return titles[p.path] && p.views > 0; });
      if (!top.length || top[0].views < min) return;
      var list = box.querySelector(".most-read-list");
      list.textContent = "";
      top.forEach(function (p) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = titles[p.path].href;
        a.textContent = titles[p.path].title;
        var v = document.createElement("span");
        v.className = "most-read-views";
        v.textContent = p.views.toLocaleString() + (p.views === 1 ? " view" : " views");
        li.appendChild(a);
        li.appendChild(v);
        list.appendChild(li);
      });
      box.hidden = false;
    })
    .catch(function () {});
})();
