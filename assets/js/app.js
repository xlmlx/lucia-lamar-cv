/* Interactive CV — renders everything from content.js. No libraries, no tracking. */
(function () {
  "use strict";

  var C = window.CV_CONTENT && window.CV_CONTENT.en;
  if (!C) return;

  var ICONS = {
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H4v.9l8 5.5 8-5.5V7h-.4L12 12.2z"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5z"/>',
    download: '<path d="M11 3h2v9.6l3.3-3.3 1.4 1.4L12 16.4l-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 19h16v2H4v-2z"/>',
    link: '<path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.4-3.4a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM7.8 20a4.8 4.8 0 0 1-3.4-8.2l2.8-2.8 1.4 1.4-2.8 2.8a2.8 2.8 0 1 0 4 4l2.8-2.8 1.4 1.4-2.8 2.8A4.8 4.8 0 0 1 7.8 20zm9-5.6-1.4-1.4 2.8-2.8a2.8 2.8 0 1 0-4-4l-2.8 2.8L10 7.6l2.8-2.8a4.8 4.8 0 0 1 6.8 6.8l-2.8 2.8z"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function linkedinUrl() { return "https://www." + C.contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""); }

  /* ---------- Simple text fields ---------- */
  document.querySelectorAll("[data-field]").forEach(function (el) {
    var v = C[el.getAttribute("data-field")];
    if (typeof v === "string") el.textContent = v;
  });

  /* ---------- Photo ---------- */
  var img = $("#photo"), webp = $("#photo-webp");
  if (C.photo) {
    img.src = C.photo.jpg;
    img.alt = C.photo.alt;
    if (C.photo.webp) webp.srcset = C.photo.webp; else webp.remove();
  }

  /* ---------- Contact ---------- */
  $("#contact-list").innerHTML =
    "<li>" + icon("pin") + "<span>" + esc(C.contact.location) + "</span></li>" +
    '<li>' + icon("mail") + '<a href="mailto:' + esc(C.contact.email) + '">' + esc(C.contact.email) + "</a></li>" +
    '<li>' + icon("linkedin") + '<a href="' + esc(linkedinUrl()) + '" target="_blank" rel="noopener noreferrer">' + esc(C.contact.linkedin) + "</a></li>";

  /* ---------- Languages & skills ---------- */
  $("#languages-list").innerHTML = C.languages.map(function (l) {
    return "<li>" + esc(l.name) + " (" + esc(l.level) + ")</li>";
  }).join("");

  $("#skills-list").innerHTML = C.skills.map(function (g) {
    return '<div class="skill-group"><h3>' + esc(g.group) + "</h3><p>" + esc(g.items) + "</p></div>";
  }).join("");

  /* ---------- Action buttons ---------- */
  $("#actions").innerHTML =
    '<a class="btn btn-primary" href="' + esc(C.cvPdf) + '" download>' + icon("download") + "Download CV (PDF)</a>" +
    '<button type="button" class="btn" id="copy-link">' + icon("link") + '<span>Copy link</span></button>' +
    '<a class="btn" href="mailto:' + esc(C.contact.email) + '">' + icon("mail") + "Email me</a>" +
    '<a class="btn" href="' + esc(linkedinUrl()) + '" target="_blank" rel="noopener noreferrer">' + icon("linkedin") + "LinkedIn</a>" +
    '<span class="visually-hidden" role="status" aria-live="polite" id="copy-status"></span>';

  $("#copy-link").addEventListener("click", function () {
    var btn = this, label = btn.querySelector("span");
    var url = location.href.split("#")[0];
    function done(ok) {
      label.textContent = ok ? "Link copied" : "Copy failed";
      $("#copy-status").textContent = ok ? "Link copied to clipboard" : "Could not copy the link";
      setTimeout(function () { label.textContent = "Copy link"; }, 2000);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, function () { done(false); });
    } else {
      var ta = document.createElement("textarea");
      ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "absolute"; ta.style.left = "-9999px";
      document.body.appendChild(ta); ta.select();
      try { done(document.execCommand("copy")); } catch (e) { done(false); }
      ta.remove();
    }
  });

  /* ---------- Experience ---------- */
  $("#experience-list").innerHTML = C.experience.map(function (r) {
    return '<article class="role" id="role-' + esc(r.id) + '">' +
      '<p class="role-meta"><span>' + esc(r.dates) + "</span><span>" + esc(r.location) + "</span></p>" +
      '<div class="role-body">' +
        '<h3 class="role-title">' + esc(r.title) + "</h3>" +
        '<p class="role-company">' + esc(r.company) + " | " + esc(r.industry) + "</p>" +
        '<ul class="bullets">' + r.bullets.map(function (b) {
          return '<li data-tags="' + esc((b.tags || []).join(" ")) + '">' + esc(b.text) + "</li>";
        }).join("") + "</ul>" +
      "</div></article>";
  }).join("");

  /* ---------- Education ---------- */
  $("#education-list").innerHTML = C.education.map(function (e) {
    return '<article class="edu">' +
      '<p class="role-meta"><span>' + esc(e.dates) + "</span><span>" + esc(e.location) + "</span></p>" +
      '<div class="role-body">' +
        '<h3 class="role-title">' + esc(e.degree) + "</h3>" +
        '<p class="role-company">' + esc(e.school) + "</p>" +
        '<ul class="bullets"><li>' + esc(e.note) + "</li></ul>" +
      "</div></article>";
  }).join("");
})();
