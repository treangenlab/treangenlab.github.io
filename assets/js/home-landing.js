// Home page: one clock lights one research box at a time, colours the matching headline word,
// and shows a figure from a paper in that research area. Everything reads the same step,
// so the box, the word and the figure cannot drift apart.
(function () {
  var root = document.getElementById("home-landing");
  if (!root) return;
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) return; // the page then shows all four boxes in colour and the first figure

  var STEP_MS = 5000;
  var images = Array.prototype.slice.call(root.querySelectorAll("img.hl-slide"));
  var captions = Array.prototype.slice.call(root.querySelectorAll(".hl-captions > .hl-slide"));
  var areas = root.querySelectorAll(".hl-area").length || 4;
  var byArea = [];
  for (var a = 0; a < areas; a++) byArea.push([]);
  images.forEach(function (img, i) {
    var area = parseInt(img.getAttribute("data-area"), 10);
    if (byArea[area]) byArea[area].push(i);
  });

  // Later figures are not in the page's first download: each is fetched one step before it is shown.
  function fetchFigure(index) {
    var img = images[index];
    if (img && !img.getAttribute("src") && img.getAttribute("data-src")) img.setAttribute("src", img.getAttribute("data-src"));
  }
  function figureAt(s) {
    var list = byArea[s % areas];
    return list.length ? list[Math.floor(s / areas) % list.length] : -1;
  }

  var step = 0;
  function show() {
    var area = step % areas;
    var round = Math.floor(step / areas);
    root.setAttribute("data-lit", String(area));
    var list = byArea[area];
    if (!list.length) return;
    var on = list[round % list.length];
    fetchFigure(on);
    images.forEach(function (el, i) {
      el.classList.toggle("is-on", i === on);
    });
    captions.forEach(function (el, i) {
      el.classList.toggle("is-on", i === on);
    });
    fetchFigure(figureAt(step + 1));
  }

  var timer = null;
  function start() {
    if (timer) return;
    timer = setInterval(function () {
      step += 1;
      show();
    }, STEP_MS);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
  }
  // do not keep stepping while the tab is in the background
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });
  // fetch the second figure once the page itself has finished loading
  if (document.readyState === "complete") fetchFigure(figureAt(1));
  else window.addEventListener("load", function () { fetchFigure(figureAt(1)); });
  start();
})();
