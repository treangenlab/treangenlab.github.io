// Home page: progress bar for the current year, one step per completed day.
// Days are counted in Houston time (America/Chicago): on January 1 the bar reads 0,
// and it moves to 1 at midnight that night. The page re-checks once a minute, so an open tab rolls over too.
// Add ?day=N to the address to preview the bar as if N days were completed.
(function () {
  var fill = document.getElementById("hl-year-fill");
  var bar = document.getElementById("hl-year-bar");
  var count = document.getElementById("hl-year-count");
  var name = document.getElementById("hl-year-name");
  if (!fill || !bar || !count || !name) return;

  function today() {
    // Year, month and day as they are in Houston right now.
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", year: "numeric", month: "numeric", day: "numeric" }).formatToParts(new Date());
      var got = {};
      parts.forEach(function (p) {
        got[p.type] = parseInt(p.value, 10);
      });
      if (got.year && got.month && got.day) return got;
    } catch (e) {}
    var d = new Date(); // very old browsers: fall back to the visitor's own clock
    return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
  }

  function update() {
    var t = today();
    var leap = (t.year % 4 === 0 && t.year % 100 !== 0) || t.year % 400 === 0;
    var total = leap ? 366 : 365;
    var dayOfYear = Math.round((Date.UTC(t.year, t.month - 1, t.day) - Date.UTC(t.year, 0, 1)) / 86400000) + 1;
    var done = dayOfYear - 1; // days that have fully passed
    var preview = /[?&]day=(\d+)/.exec(window.location.search);
    if (preview) done = Math.min(total, parseInt(preview[1], 10));
    var text = done + " of " + total + " days completed";
    name.textContent = t.year;
    count.textContent = text;
    fill.style.setProperty("--done", ((done / total) * 100).toFixed(3) + "%");
    fill.classList.toggle("is-empty", done === 0);
    bar.setAttribute("aria-valuemax", total);
    bar.setAttribute("aria-valuenow", done);
    bar.setAttribute("aria-valuetext", text);
  }

  update();
  setInterval(update, 60000);
})();
