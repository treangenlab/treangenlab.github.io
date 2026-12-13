// Home page calendar of doors: each door opens at its own date and time (_data/advent.yml) and stays open.
// Doors whose time has passed are open when the page loads; the newest one swings open once it is in view.
// The clock is checked every minute, so a door opens on a page that is left open. No door opens without JavaScript.
(function () {
  var root = document.getElementById("hl-advent");
  if (!root) return;
  var end = Date.parse(root.getAttribute("data-end"));
  var cells = Array.prototype.slice.call(root.querySelectorAll(".hl-advent-cell"));
  var count = document.getElementById("hl-advent-count");
  if (!cells.length) return;
  var times = cells.map(function (cell) {
    return Date.parse(cell.getAttribute("data-open"));
  });

  // ?advent=5 previews the calendar with five doors open (for checking the page before the day comes)
  var preview = /[?&]advent=(\d+)/.exec(window.location.search);
  var shown = -1; // how many doors the page currently shows open
  var seen = false; // the calendar has scrolled into view

  function due() {
    if (preview) return Math.min(cells.length, parseInt(preview[1], 10));
    var now = Date.now(),
      n = 0;
    while (n < times.length && times[n] <= now) n++; // doors are in date order
    return n;
  }
  function open(cell, label) {
    cell.classList.add("is-open");
    cell.classList.remove("is-today");
    cell.removeAttribute("role"); // closed doors are announced as pictures; an open one is a link
    var href = cell.getAttribute("data-href");
    if (href) cell.setAttribute("href", href);
    cell.setAttribute("aria-label", label);
  }
  function render() {
    if (!preview && !isNaN(end) && Date.now() > end) {
      root.hidden = true;
      return;
    }
    var n = due();
    if (n === shown) return;
    cells.forEach(function (cell, i) {
      var name = cell.querySelector(".hl-advent-name").textContent;
      var line = cell.querySelector(".hl-advent-line").textContent;
      if (i < n - 1) open(cell, name + ": " + line);
      else if (i === n - 1) {
        // the newest door waits, pulsing, until the calendar is on screen, then opens
        cell.classList.add("is-today");
        if (seen) later(cell, name + ": " + line);
      }
    });
    shown = n;
    if (count) {
      count.textContent = n === 0 ? "" : n + " of " + cells.length + " open";
    }
  }
  function later(cell, label) {
    window.setTimeout(function () {
      open(cell, label);
    }, 1100);
  }
  function onSeen() {
    if (seen) return;
    seen = true;
    var today = root.querySelector(".hl-advent-cell.is-today");
    if (today) later(today, today.querySelector(".hl-advent-name").textContent + ": " + today.querySelector(".hl-advent-line").textContent);
  }

  render();
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        if (entries[0].isIntersecting) {
          onSeen();
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(root);
  } else onSeen();
  if (!preview) window.setInterval(render, 60000);
})();
