/* ==========================================================
   Chill Coffee, Referenzseite von SamTech
   1. Öffnungsstatus und heutiger Wochentag
   2. Filter für die Karte
   3. Jahreszahl im Fußbereich
   ========================================================== */
(function () {
  "use strict";

  /* ---------- 1. Öffnungszeiten ----------
     Schlüssel: 0 = Sonntag, 1 = Montag ... 6 = Samstag
     Werte: [Öffnung, Schluss] in vollen Stunden */
  var OPENING_HOURS = {
    0: [10, 17],
    1: [8, 18],
    2: [8, 18],
    3: [8, 18],
    4: [8, 18],
    5: [8, 18],
    6: [9, 18]
  };

  function formatHour(hour) {
    return (hour < 10 ? "0" : "") + hour + ":00";
  }

  function getStatus(now) {
    var day = now.getDay();
    var hour = now.getHours() + now.getMinutes() / 60;
    var today = OPENING_HOURS[day];

    if (hour >= today[0] && hour < today[1]) {
      return {
        state: "open",
        text: "Gerade geöffnet bis " + formatHour(today[1]) + " Uhr"
      };
    }

    if (hour < today[0]) {
      return {
        state: "closed",
        text: "Gerade geschlossen, wir öffnen heute um " + formatHour(today[0]) + " Uhr"
      };
    }

    var tomorrow = OPENING_HOURS[(day + 1) % 7];
    return {
      state: "closed",
      text: "Gerade geschlossen, wir öffnen morgen um " + formatHour(tomorrow[0]) + " Uhr"
    };
  }

  function updateOpenStatus() {
    var now = new Date();
    var statusEl = document.getElementById("open-status");
    var rows = document.querySelectorAll(".hours__row");
    var status = getStatus(now);

    if (statusEl) {
      statusEl.textContent = status.text;
      statusEl.setAttribute("data-state", status.state);
    }

    // Heutige Zeile in der Tabelle hervorheben
    for (var i = 0; i < rows.length; i++) {
      var isToday = Number(rows[i].getAttribute("data-day")) === now.getDay();
      rows[i].classList.toggle("hours__row--today", isToday);
      if (isToday) {
        rows[i].setAttribute("aria-current", "date");
      } else {
        rows[i].removeAttribute("aria-current");
      }
    }
  }

  updateOpenStatus();
  setInterval(updateOpenStatus, 60 * 1000);

  /* ---------- 2. Kartenfilter ---------- */
  var filterButtons = document.querySelectorAll(".filter__btn");
  var menuItems = document.querySelectorAll(".menu__item");

  function applyFilter(category) {
    for (var i = 0; i < menuItems.length; i++) {
      var matches = category === "alle" || menuItems[i].getAttribute("data-cat") === category;
      menuItems[i].hidden = !matches;
    }

    for (var j = 0; j < filterButtons.length; j++) {
      var active = filterButtons[j].getAttribute("data-filter") === category;
      filterButtons[j].setAttribute("aria-pressed", active ? "true" : "false");
    }
  }

  for (var k = 0; k < filterButtons.length; k++) {
    filterButtons[k].addEventListener("click", function (event) {
      applyFilter(event.currentTarget.getAttribute("data-filter"));
    });
  }

  /* ---------- 3. Jahreszahl ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
