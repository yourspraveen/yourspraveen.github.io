// Tap or click a post image to open it full size. Diagrams carry labels that
// are small on a phone; the browser's own image view lets the reader zoom.
// Images already inside a link keep that link.
(function () {
  var imgs = document.querySelectorAll(".blog-post img");
  for (var i = 0; i < imgs.length; i++) {
    var img = imgs[i];
    if (img.closest("a")) continue;
    var a = document.createElement("a");
    a.href = img.currentSrc || img.src;
    a.className = "post-figure";
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("aria-label", "Open image full size: " + (img.alt || "figure"));
    img.parentNode.insertBefore(a, img);
    a.appendChild(img);
  }
})();
