(function () {
  "use strict";
  var WA_NUMBER = "919658015596";
  var EMAIL = "operations@katakacranes.com";

  /* ---------- Dropdown menus ---------- */
  var desktop = window.matchMedia("(min-width: 1021px)");
  var items = Array.prototype.slice.call(document.querySelectorAll(".has-dropdown"));

  function closeAll(except) {
    items.forEach(function (li) {
      if (li !== except) {
        li.classList.remove("open");
        var b = li.querySelector(".nav-link");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });
  }

  items.forEach(function (li) {
    var btn = li.querySelector(".nav-link");
    var menu = li.querySelector(".dropdown");
    var timer;
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = !li.classList.contains("open");
      closeAll(li);
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
    li.addEventListener("mouseenter", function () {
      if (!desktop.matches) return;
      clearTimeout(timer);
      closeAll(li);
      li.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    });
    li.addEventListener("mouseleave", function () {
      if (!desktop.matches) return;
      timer = setTimeout(function () {
        li.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }, 160);
    });
    li.addEventListener("keydown", function (e) {
      var links = Array.prototype.slice.call(menu.querySelectorAll("a"));
      var i = links.indexOf(document.activeElement);
      if (e.key === "Escape") {
        li.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.focus();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        li.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        (links[i + 1] || links[0]).focus();
      } else if (e.key === "ArrowUp" && i > -1) {
        e.preventDefault();
        (links[i - 1] || btn).focus();
      }
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-dropdown")) closeAll(null);
  });

  /* ---------- Mobile menu ---------- */
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".menu-toggle");
  var closeBtn = document.querySelector(".nav-close");
  var scrim = document.querySelector(".scrim");
  function setMenu(open) {
    if (!nav) return;
    nav.classList.toggle("open", open);
    if (scrim) scrim.classList.toggle("show", open);
    if (toggle) toggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
    if (!open && toggle) toggle.focus();
  }
  if (toggle) toggle.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  if (scrim) scrim.addEventListener("click", function () { setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("open")) setMenu(false);
  });
  if (nav) nav.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (a && !desktop.matches && a.getAttribute("href").indexOf("#") > -1) setMenu(false);
  });

  /* ---------- Enquiry forms ---------- */
  function val(form, name) {
    var el = form.elements[name];
    return el ? String(el.value || "").trim() : "";
  }
  function buildMessage(form) {
    var lines = ["Hello Kataka Cranes, I'd like a quote."];
    var map = [
      ["service", "Requirement"],
      ["load", "Load weight (tonnes)"],
      ["height", "Lift height (m)"],
      ["site", "Site location"],
      ["date", "Required date"],
      ["duration", "Hire duration"],
      ["details", "Details"],
      ["name", "Name"],
      ["company", "Company"],
      ["phone", "Phone"]
    ];
    map.forEach(function (m) {
      var v = val(form, m[0]);
      if (v) lines.push(m[1] + ": " + v);
    });
    return lines.join("\n");
  }
  function check(form) {
    var err = form.querySelector(".form-error");
    var missing = [];
    Array.prototype.forEach.call(form.querySelectorAll("[required]"), function (el) {
      if (!String(el.value || "").trim()) missing.push(el);
    });
    if (missing.length) {
      if (err) {
        err.textContent = "Add the " + missing.map(function (el) {
          return (form.querySelector('label[for="' + el.id + '"]') || {}).textContent || el.name;
        }).join(", ").toLowerCase() + " so we can quote accurately.";
        err.classList.add("show");
      }
      missing[0].focus();
      return false;
    }
    if (err) err.classList.remove("show");
    return true;
  }
  Array.prototype.forEach.call(document.querySelectorAll("form[data-enquiry]"), function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!check(form)) return;
      var via = (e.submitter && e.submitter.value) || "whatsapp";
      var msg = buildMessage(form);
      if (via === "email") {
        var subject = "Enquiry: " + (val(form, "service") || "Crane hire") + (val(form, "site") ? " at " + val(form, "site") : "");
        window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(msg);
      } else {
        window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg), "_blank", "noopener");
      }
    });
  });

  /* Preselect service from ?service= on the contact page */
  var params = new URLSearchParams(window.location.search);
  var svc = params.get("service");
  if (svc) {
    var sel = document.querySelector('select[name="service"]');
    if (sel) Array.prototype.forEach.call(sel.options, function (o) { if (o.value === svc) sel.value = svc; });
  }

  /* Footer year */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
