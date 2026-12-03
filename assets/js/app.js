/* Interactive CV — renders everything from content.js. No libraries, no tracking. */
(function () {
  "use strict";

  var ALL = window.CV_CONTENT || {};
  if (!ALL.en) return;
  var LANGS = Object.keys(ALL);
  var langParam = (location.search.match(/[?&]lang=([a-z]{2})/) || [])[1];
  var LANG = langParam && ALL[langParam] ? langParam : "en";

  /* Missing translations fall back to English; lists are matched by position. */
  function merge(base, over) {
    if (over === undefined) return base;
    if (Array.isArray(base) && Array.isArray(over)) {
      return base.map(function (b, i) { return merge(b, over[i]); });
    }
    if (base && over && typeof base === "object" && typeof over === "object" && !Array.isArray(over)) {
      var out = {}, k;
      for (k in base) out[k] = merge(base[k], over[k]);
      for (k in over) if (!(k in base)) out[k] = over[k];
      return out;
    }
    return over;
  }
  var C = LANG === "en" ? ALL.en : merge(ALL.en, ALL[LANG]);
  document.documentElement.lang = LANG;
  var UI = C.ui || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  var ICONS = {
    pin: '<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>',
    mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H4v.9l8 5.5 8-5.5V7h-.4L12 12.2z"/>',
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3V9.5zm7 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5z"/>',
    download: '<path d="M11 3h2v9.6l3.3-3.3 1.4 1.4L12 16.4l-5.7-5.7 1.4-1.4 3.3 3.3V3zM4 19h16v2H4v-2z"/>',
    link: '<path d="M10.6 13.4a1 1 0 0 1 0-1.4l3.4-3.4a1 1 0 1 1 1.4 1.4L12 13.4a1 1 0 0 1-1.4 0zM7.8 20a4.8 4.8 0 0 1-3.4-8.2l2.8-2.8 1.4 1.4-2.8 2.8a2.8 2.8 0 1 0 4 4l2.8-2.8 1.4 1.4-2.8 2.8A4.8 4.8 0 0 1 7.8 20zm9-5.6-1.4-1.4 2.8-2.8a2.8 2.8 0 1 0-4-4l-2.8 2.8L10 7.6l2.8-2.8a4.8 4.8 0 0 1 6.8 6.8l-2.8 2.8z"/>',
    chevron: '<path d="M12 15.4 5.3 8.7l1.4-1.4 5.3 5.3 5.3-5.3 1.4 1.4z"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ICONS[name] + "</svg>";
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  var GLOSSARY = C.glossary || null;
  var termRe = GLOSSARY ? new RegExp("\\b(" + Object.keys(GLOSSARY).join("|") + ")(s?)\\b", "g") : null;
  var tipCount = 0;
  /* Escaped text with glossary abbreviations turned into accessible tooltips */
  function terms(s) {
    var html = esc(s);
    if (!termRe) return html;
    return html.replace(termRe, function (m, abbr, plural) {
      var id = "tip-" + (++tipCount);
      return '<span class="term"><button type="button" class="term-btn" aria-expanded="false" aria-describedby="' + id + '">' + abbr + plural + "</button>" +
        '<span class="term-tip" role="tooltip" id="' + id + '">' + esc(GLOSSARY[abbr]) + "</span></span>";
    });
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function linkedinUrl() { return "https://www." + C.contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""); }
  function t(key, fallback) { return UI[key] != null ? UI[key] : fallback; }

  /* ---------- Simple text fields ---------- */
  $$("[data-field]").forEach(function (el) {
    var v = C[el.getAttribute("data-field")];
    if (typeof v === "string") el.textContent = v;
  });
  $$("[data-ui]").forEach(function (el) {
    var v = UI[el.getAttribute("data-ui")];
    if (typeof v === "string") el.textContent = v;
  });
  $$("[data-ui-label]").forEach(function (el) {
    var v = UI[el.getAttribute("data-ui-label")];
    if (typeof v === "string") el.setAttribute("aria-label", v);
  });
  $$("[data-section-title]").forEach(function (el) {
    var v = C.sections && C.sections[el.getAttribute("data-section-title")];
    if (v) el.textContent = v;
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
    "<li>" + icon("mail") + '<a href="mailto:' + esc(C.contact.email) + '">' + esc(C.contact.email) + "</a></li>" +
    "<li>" + icon("linkedin") + '<a href="' + esc(linkedinUrl()) + '" target="_blank" rel="noopener noreferrer">' + esc(C.contact.linkedin) + "</a></li>";

  /* ---------- Languages & skills ---------- */
  $("#languages-list").innerHTML = C.languages.map(function (l) {
    return "<li>" + esc(l.name) + " (" + esc(l.level) + ")</li>";
  }).join("");

  $("#skills-list").innerHTML = C.skills.map(function (g) {
    return '<div class="skill-group"><h3>' + esc(g.group) + "</h3><p>" + esc(g.items) + "</p></div>";
  }).join("");

  /* Skills start collapsed on phones (summary stays tappable), open on desktop */
  var skillsDetails = $("#skills-details");
  var narrow = window.matchMedia("(max-width: 900px)");
  if (skillsDetails) {
    skillsDetails.open = !narrow.matches;
    var onWidth = function () { if (!narrow.matches) skillsDetails.open = true; };
    if (narrow.addEventListener) narrow.addEventListener("change", onWidth);
    window.addEventListener("beforeprint", function () { skillsDetails.open = true; });
  }

  /* ---------- Action buttons ---------- */
  $("#actions").innerHTML =
    '<a class="btn btn-primary" href="' + esc(C.cvPdf) + '" download>' + icon("download") + esc(t("downloadCv", "Download CV (PDF)")) + "</a>" +
    '<button type="button" class="btn" id="copy-link">' + icon("link") + "<span>" + esc(t("copyLink", "Copy link")) + "</span></button>" +
    '<a class="btn" href="mailto:' + esc(C.contact.email) + '">' + icon("mail") + esc(t("emailMe", "Email me")) + "</a>" +
    '<a class="btn" href="' + esc(linkedinUrl()) + '" target="_blank" rel="noopener noreferrer">' + icon("linkedin") + esc(t("linkedin", "LinkedIn")) + "</a>" +
    '<span class="visually-hidden" role="status" aria-live="polite" id="copy-status"></span>';

  $("#copy-link").addEventListener("click", function () {
    var label = this.querySelector("span");
    var url = location.href.split("#")[0];
    function done(ok) {
      label.textContent = ok ? t("linkCopied", "Link copied") : t("copyFailed", "Copy failed");
      $("#copy-status").textContent = label.textContent;
      setTimeout(function () { label.textContent = t("copyLink", "Copy link"); }, 2000);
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

  /* ---------- Key numbers ---------- */
  function formatNumber(n, decimals) {
    return n.toLocaleString(C.locale || "en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }
  var numbersList = $("#numbers-list");
  if (numbersList && C.keyNumbers) {
    numbersList.innerHTML = C.keyNumbers.map(function (k, i) {
      var finalText = (k.prefix || "") + formatNumber(k.value, k.decimals || 0) + (k.suffix || "");
      return '<li><a class="number-card" href="#role-' + esc(k.role) + '" data-role="' + esc(k.role) + '">' +
        '<span class="visually-hidden">' + esc(finalText) + " " + esc(k.label) + "</span>" +
        '<span class="number-value" aria-hidden="true" data-index="' + i + '">' + esc(finalText) + "</span>" +
        '<span class="number-label" aria-hidden="true">' + esc(k.label) + "</span>" +
        '<span class="number-link" aria-hidden="true">' + esc(t("seeRole", "See role")) + " →</span>" +
        "</a></li>";
    }).join("");

    var animateCounters = function () {
      $$(".number-value", numbersList).forEach(function (el) {
        var k = C.keyNumbers[+el.getAttribute("data-index")];
        var start = null, duration = 1300;
        function frame(ts) {
          if (start === null) start = ts;
          var p = Math.min(1, (ts - start) / duration);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (k.prefix || "") + formatNumber(k.value * eased, k.decimals || 0) + (k.suffix || "");
          if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
      });
    };
    if (!reduceMotion.matches && "IntersectionObserver" in window) {
      $$(".number-value", numbersList).forEach(function (el) {
        var k = C.keyNumbers[+el.getAttribute("data-index")];
        el.textContent = (k.prefix || "") + formatNumber(0, k.decimals || 0) + (k.suffix || "");
      });
      var counterObserver = new IntersectionObserver(function (entries) {
        if (entries.some(function (e) { return e.isIntersecting; })) {
          counterObserver.disconnect();
          animateCounters();
        }
      }, { threshold: 0.35 });
      counterObserver.observe(numbersList);
    }
  }

  /* ---------- Experience (expand / collapse) ---------- */
  $("#experience-list").innerHTML = C.experience.map(function (r, i) {
    var open = i === 0;
    return '<article class="role' + (open ? " open settled" : "") + '" id="role-' + esc(r.id) + '">' +
      '<p class="role-meta"><span>' + esc(r.dates) + "</span><span>" + esc(r.location) + "</span></p>" +
      '<div class="role-body">' +
        '<h3 class="role-title"><button type="button" class="role-toggle" aria-expanded="' + open + '" aria-controls="panel-' + esc(r.id) + '">' +
          '<span class="role-title-text">' + esc(r.title) + "</span>" +
          '<span class="chevron">' + icon("chevron") + "</span>" +
        "</button></h3>" +
        '<p class="role-company">' + esc(r.company) + " | " + esc(r.industry) + "</p>" +
        '<div class="role-panel" id="panel-' + esc(r.id) + '"><div class="role-panel-inner">' +
          '<ul class="bullets">' + r.bullets.map(function (b) {
            return '<li data-tags="' + esc((b.tags || []).join(" ")) + '">' + terms(b.text) + "</li>";
          }).join("") + "</ul>" +
        "</div></div>" +
      "</div></article>";
  }).join("");

  var expandAllBtn = $("#expand-all");
  function setRole(role, open) {
    role.classList.toggle("open", open);
    clearTimeout(role._settle);
    if (!open) role.classList.remove("settled");
    else role._settle = setTimeout(function () { role.classList.add("settled"); }, reduceMotion.matches ? 0 : 260);
    $(".role-toggle", role).setAttribute("aria-expanded", String(open));
  }
  function syncExpandAll() {
    var roles = $$(".role");
    var allOpen = roles.every(function (r) { return r.classList.contains("open"); });
    expandAllBtn.textContent = allOpen ? t("collapseAll", "Collapse all") : t("expandAll", "Expand all");
    expandAllBtn.setAttribute("aria-pressed", String(allOpen));
  }
  $("#experience-list").addEventListener("click", function (e) {
    var btn = e.target.closest(".role-toggle");
    if (!btn) return;
    var role = btn.closest(".role");
    setRole(role, !role.classList.contains("open"));
    syncExpandAll();
  });
  expandAllBtn.addEventListener("click", function () {
    var open = expandAllBtn.getAttribute("aria-pressed") !== "true";
    $$(".role").forEach(function (r) { setRole(r, open); });
    syncExpandAll();
  });
  syncExpandAll();

  /* ---------- Skill filter ---------- */
  var activeTags = [];
  var filterTags = $("#filter-tags"), filterClear = $("#filter-clear"), filterStatus = $("#filter-status");
  $("#filter-label").textContent = t("filterLabel", "Highlight by skill:");
  filterClear.textContent = t("clearFilter", "Clear");
  filterTags.innerHTML = (C.skillFilters || []).map(function (f) {
    return '<button type="button" class="chip" aria-pressed="false" data-tag="' + esc(f.tag) + '">' + esc(f.label) + "</button>";
  }).join("");

  function applyFilter() {
    var exp = $("#experience");
    var on = activeTags.length > 0;
    exp.classList.toggle("filtering", on);
    filterClear.hidden = !on;
    var count = 0;
    $$(".role").forEach(function (role) {
      var any = false;
      $$(".bullets li", role).forEach(function (li) {
        var tags = (li.getAttribute("data-tags") || "").split(" ");
        var match = on && activeTags.some(function (tag) { return tags.indexOf(tag) !== -1; });
        li.classList.toggle("match", match);
        if (match) { any = true; count++; }
      });
      role.classList.toggle("no-match", on && !any);
      if (on && any) setRole(role, true);
    });
    syncExpandAll();
    filterStatus.textContent = on ? t("filterStatus", "{n} matching bullets highlighted").replace("{n}", count) : t("filterNone", "Filter cleared");
  }
  filterTags.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    var tag = chip.getAttribute("data-tag");
    var pressed = chip.getAttribute("aria-pressed") === "true";
    chip.setAttribute("aria-pressed", String(!pressed));
    if (pressed) activeTags = activeTags.filter(function (x) { return x !== tag; });
    else activeTags.push(tag);
    applyFilter();
  });
  filterClear.addEventListener("click", function () {
    activeTags = [];
    $$(".chip", filterTags).forEach(function (c) { c.setAttribute("aria-pressed", "false"); });
    applyFilter();
    var first = $(".chip", filterTags);
    if (first) first.focus();
  });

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

  /* ---------- Day-one plan (tabs) ---------- */
  var plan = C.plan;
  if (plan && $("#plan-tabs")) {
    $("#plan-note").textContent = plan.note;
    var tabsEl = $("#plan-tabs");
    tabsEl.innerHTML =
      '<div class="tab-list" role="tablist" aria-labelledby="h-plan">' +
      plan.tabs.map(function (tab, i) {
        return '<button type="button" role="tab" class="tab" id="tab-' + i + '" aria-controls="tabpanel-' + i + '" aria-selected="' + (i === 0) + '"' + (i === 0 ? "" : ' tabindex="-1"') + ">" +
          '<span class="tab-num" aria-hidden="true">' + (i + 1) + "</span>" + esc(tab.label) + "</button>";
      }).join("") + "</div>" +
      plan.tabs.map(function (tab, i) {
        return '<div class="tab-panel" role="tabpanel" id="tabpanel-' + i + '" aria-labelledby="tab-' + i + '" tabindex="0"' + (i === 0 ? "" : " hidden") + ">" +
          '<ul class="bullets">' + tab.points.map(function (p) { return "<li>" + terms(p) + "</li>"; }).join("") + "</ul></div>";
      }).join("");
    var tabs = $$(".tab", tabsEl), panels = $$(".tab-panel", tabsEl);
    function selectTab(i, focus) {
      tabs.forEach(function (tb, j) {
        var on = i === j;
        tb.setAttribute("aria-selected", on);
        if (on) tb.removeAttribute("tabindex"); else tb.setAttribute("tabindex", "-1");
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (tb, i) {
      tb.addEventListener("click", function () { selectTab(i); });
      tb.addEventListener("keydown", function (e) {
        var n = tabs.length, k = null;
        if (e.key === "ArrowRight" || e.key === "ArrowDown") k = (i + 1) % n;
        else if (e.key === "ArrowLeft" || e.key === "ArrowUp") k = (i - 1 + n) % n;
        else if (e.key === "Home") k = 0;
        else if (e.key === "End") k = n - 1;
        if (k !== null) { e.preventDefault(); selectTab(k, true); }
      });
    });
  }

  /* ---------- ROI calculator ---------- */
  var roi = C.roi;
  if (roi && $("#roi-form")) {
    var FIELDS = [
      { key: "cost", max: 10000000, step: 500 },
      { key: "attendees", max: 100000, step: 1 },
      { key: "targetPct", max: 100, step: 1 },
      { key: "oppPct", max: 100, step: 1 },
      { key: "oppValue", max: 10000000, step: 1000 }
    ];
    var METRICS = [
      { key: "pipeline", fmt: eur },
      { key: "pipelinePerEur", fmt: function (v) { return eur(v, 2); } },
      { key: "costPerOpp", fmt: eur, lowerIsBetter: true }
    ];
    var metric = "pipeline";
    var nf = function (v, d) { return v.toLocaleString(C.locale || "en-US", { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }); };
    function eur(v, d) {
      return isFinite(v) ? v.toLocaleString(C.locale || "en-US", { style: "currency", currency: "EUR", minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }) : "–";
    }
    function calc(f) {
      var target = f.attendees * f.targetPct / 100;
      var opps = target * f.oppPct / 100;
      var pipeline = opps * f.oppValue;
      return {
        targetAttendees: target,
        opps: opps,
        pipeline: pipeline,
        pipelinePerEur: f.cost > 0 ? pipeline / f.cost : NaN,
        costPerOpp: opps > 0 ? f.cost / opps : NaN
      };
    }
    var state = [];
    function resetState() { state = roi.formats.map(function (f) { var o = {}; for (var k in f) o[k] = f[k]; return o; }); }
    resetState();
    var form = $("#roi-form");
    function renderForm() {
      form.innerHTML = state.map(function (f, i) {
        return '<fieldset class="roi-card"><legend>' + esc(f.name) + "</legend>" +
          FIELDS.map(function (fd) {
            var id = "roi-" + i + "-" + fd.key;
            return '<div class="roi-field"><label for="' + id + '">' + esc(roi.inputs[fd.key]) + "</label>" +
              '<input id="' + id + '" type="number" inputmode="decimal" min="0" max="' + fd.max + '" step="' + fd.step + '" value="' + f[fd.key] + '" data-i="' + i + '" data-k="' + fd.key + '"></div>';
          }).join("") +
          '<dl class="roi-out" id="roi-out-' + i + '"></dl></fieldset>';
      }).join("");
    }
    function renderOutputs() {
      var results = state.map(calc);
      results.forEach(function (r, i) {
        $("#roi-out-" + i).innerHTML =
          "<div><dt>" + esc(roi.outputs.targetAttendees) + "</dt><dd>" + nf(r.targetAttendees, 1) + "</dd></div>" +
          "<div><dt>" + esc(roi.outputs.opps) + "</dt><dd>" + nf(r.opps, 1) + "</dd></div>" +
          '<div class="roi-key"><dt>' + esc(roi.outputs.pipeline) + "</dt><dd>" + eur(r.pipeline) + "</dd></div>" +
          "<div><dt>" + esc(roi.outputs.pipelinePerEur) + "</dt><dd>" + eur(r.pipelinePerEur, 2) + "</dd></div>" +
          "<div><dt>" + esc(roi.outputs.costPerOpp) + "</dt><dd>" + eur(r.costPerOpp) + "</dd></div>";
      });
      var m = METRICS.filter(function (x) { return x.key === metric; })[0];
      var vals = results.map(function (r) { return isFinite(r[metric]) ? r[metric] : 0; });
      var max = Math.max.apply(null, vals) || 1;
      var best = m.lowerIsBetter
        ? Math.min.apply(null, vals.filter(function (v) { return v > 0; }))
        : max;
      $("#roi-chart").innerHTML = '<p class="sr-only">' + esc(roi.outputs[metric]) + "</p>" +
        '<ul class="bars">' + results.map(function (r, i) {
          var v = vals[i], w = Math.max(0, Math.min(100, v / max * 100));
          return '<li class="bar-row' + (v > 0 && v === best ? " best" : "") + '">' +
            '<span class="bar-label">' + esc(state[i].name) + "</span>" +
            '<span class="bar-track"><span class="bar-fill" style="width:' + w.toFixed(1) + '%"></span></span>' +
            '<span class="bar-value">' + m.fmt(r[metric]) + "</span></li>";
        }).join("") + "</ul>";
    }
    $("#roi-banner").textContent = roi.banner;
    $("#roi-intro").textContent = roi.intro;
    $("#roi-chart-title").textContent = roi.chartTitle;
    $("#roi-metric-label").textContent = roi.chartMetricLabel;
    $("#roi-reset").textContent = roi.reset;
    var metricWrap = $("#roi-metric-buttons");
    metricWrap.innerHTML = METRICS.map(function (m) {
      return '<button type="button" class="chip" data-metric="' + m.key + '" aria-pressed="' + (m.key === metric) + '">' + esc(roi.outputs[m.key]) + "</button>";
    }).join("");
    metricWrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-metric]");
      if (!b) return;
      metric = b.getAttribute("data-metric");
      $$("[data-metric]", metricWrap).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      renderOutputs();
    });
    form.addEventListener("input", function (e) {
      var inp = e.target;
      if (!inp.hasAttribute("data-k")) return;
      var v = parseFloat(inp.value);
      var max = parseFloat(inp.max);
      if (!isFinite(v) || v < 0) v = 0;
      if (v > max) v = max;
      state[+inp.getAttribute("data-i")][inp.getAttribute("data-k")] = v;
      renderOutputs();
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    $("#roi-reset").addEventListener("click", function () { resetState(); renderForm(); renderOutputs(); });
    renderForm();
    renderOutputs();
  }

  /* ---------- Ask about Lucia ---------- */
  var ask = C.ask;
  if (ask && $("#ask-chips")) {
    $("#ask-intro").textContent = ask.intro;
    var chipsEl = $("#ask-chips"), answerEl = $("#ask-answer");
    chipsEl.innerHTML = ask.questions.map(function (q, i) {
      return '<button type="button" class="chip ask-chip" data-q="' + i + '" aria-pressed="false" aria-controls="ask-answer">' + esc(q.q) + "</button>";
    }).join("");
    chipsEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-q]");
      if (!b) return;
      var q = ask.questions[+b.getAttribute("data-q")];
      $$("[data-q]", chipsEl).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      answerEl.hidden = false;
      answerEl.innerHTML =
        '<p class="ask-q">' + esc(q.q) + (q.draft ? ' <span class="draft-badge">' + esc(t("draft", "Draft")) + "</span>" : "") + "</p>" +
        '<p class="ask-a">' + terms(q.a) + "</p>" +
        (q.link ? '<p><a class="text-link" href="' + esc(q.link.href) + '">' + esc(q.link.label) + " →</a></p>" : "");
      answerEl.classList.remove("flash"); void answerEl.offsetWidth; answerEl.classList.add("flash");
    });
  }

  /* ---------- Built with Devin ---------- */
  var dv = C.devin;
  if (dv && $("#devin-steps")) {
    $("#devin-intro").textContent = dv.intro;
    $("#devin-steps").innerHTML = dv.steps.map(function (st, i) {
      return '<li class="step"><span class="step-num" aria-hidden="true">' + (i + 1) + "</span>" +
        '<div><h3 class="step-title">' + esc(st.title) + "</h3><p>" + esc(st.text) + "</p></div></li>";
    }).join("");
    $("#devin-links").innerHTML = dv.links.map(function (l) {
      return "<li>" + (l.url
        ? '<a class="text-link" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + " →</a>"
        : '<span class="link-placeholder">' + esc(l.label) + ": " + esc(dv.linkPlaceholder) + "</span>") + "</li>";
    }).join("");
    $("#devin-learned-title").innerHTML = esc(dv.learnedTitle) +
      (dv.learnedDraft ? ' <span class="draft-badge">' + esc(t("draft", "Draft")) + "</span>" : "");
    $("#devin-learned").innerHTML = dv.learned.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("");
  }

  /* ---------- Cover letter ---------- */
  if (C.letter && $("#letter-body")) {
    $("#letter-body").innerHTML = C.letter.map(function (p) { return "<p>" + terms(p) + "</p>"; }).join("");
  } else if ($("#letter")) $("#letter").remove();

  /* ---------- Glossary list (footer) ---------- */
  if (GLOSSARY && $("#glossary-list")) {
    $("#glossary-list").innerHTML = Object.keys(GLOSSARY).map(function (k) {
      return "<div><dt>" + esc(k) + "</dt><dd>" + esc(GLOSSARY[k]) + "</dd></div>";
    }).join("");
  }

  /* ---------- Glossary tooltips ---------- */
  function placeTip(term) {
    var tip = $(".term-tip", term);
    if (!tip) return;
    tip.style.setProperty("--shift", "0px");
    var r = tip.getBoundingClientRect(), pad = 8, shift = 0, vw = document.documentElement.clientWidth;
    if (r.left < pad) shift = pad - r.left;
    else if (r.right > vw - pad) shift = vw - pad - r.right;
    tip.style.setProperty("--shift", shift + "px");
  }
  function closeTips(except) {
    $$(".term.pinned").forEach(function (x) {
      if (x !== except) { x.classList.remove("pinned"); $(".term-btn", x).setAttribute("aria-expanded", "false"); }
    });
  }
  document.addEventListener("mouseover", function (e) {
    var term = e.target.closest && e.target.closest(".term");
    if (term) { term.classList.remove("dismissed"); placeTip(term); }
  });
  document.addEventListener("focusin", function (e) {
    var term = e.target.closest && e.target.closest(".term");
    if (term) { term.classList.remove("dismissed"); placeTip(term); }
  });
  document.addEventListener("focusout", function (e) {
    var term = e.target.closest && e.target.closest(".term");
    if (term && !term.contains(e.relatedTarget)) { term.classList.remove("pinned"); $(".term-btn", term).setAttribute("aria-expanded", "false"); }
  });
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".term-btn");
    if (!btn) { closeTips(); return; }
    var term = btn.parentNode, on = !term.classList.contains("pinned");
    closeTips(term);
    term.classList.toggle("pinned", on);
    term.classList.remove("dismissed");
    btn.setAttribute("aria-expanded", String(on));
    placeTip(term);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    $$(".term").forEach(function (x) { x.classList.add("dismissed"); });
    closeTips();
  });

  /* ---------- Language switch ---------- */
  if (LANGS.length > 1 && $("#lang-switch")) {
    var sw = $("#lang-switch");
    sw.setAttribute("aria-label", t("langLabel", "Language"));
    sw.innerHTML = LANGS.map(function (l) {
      var href = l === "en" ? location.pathname : location.pathname + "?lang=" + l;
      return '<a href="' + esc(href) + '" hreflang="' + l + '" lang="' + l + '"' + (l === LANG ? ' aria-current="true"' : "") + ">" + l.toUpperCase() + "</a>";
    }).join("");
  } else if ($("#lang-switch")) $("#lang-switch").remove();
  if (UI.draftNotice) {
    var dn = $("#draft-notice");
    dn.textContent = UI.draftNotice;
    dn.hidden = false;
  }

  /* ---------- Jump to a section or role ---------- */
  function jumpTo(id) {
    var target = document.getElementById(id);
    if (!target) return;
    if (target.classList.contains("role")) { setRole(target, true); syncExpandAll(); }
    target.scrollIntoView({ behavior: reduceMotion.matches ? "auto" : "smooth", block: "start" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
    var focusEl = target.classList.contains("role") ? $(".role-toggle", target) : target.querySelector("h2");
    if (focusEl) {
      if (!focusEl.hasAttribute("tabindex") && focusEl.tagName === "H2") focusEl.setAttribute("tabindex", "-1");
      focusEl.focus({ preventScroll: true });
    }
    target.classList.remove("flash"); void target.offsetWidth; target.classList.add("flash");
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || a.classList.contains("skip-link")) return;
    var id = a.getAttribute("href").slice(1);
    if (!id || !document.getElementById(id)) return;
    e.preventDefault();
    jumpTo(id);
  });

  /* ---------- Sticky section navigation ---------- */
  var navSections = $$("section[data-nav]");
  var navList = $("#section-nav-list");
  $("#section-nav").setAttribute("aria-label", t("navLabel", "Sections"));
  navList.innerHTML = navSections.map(function (s) {
    var h = $("h2", s);
    var label = (C.navLabels && C.navLabels[s.id]) || (h ? h.textContent : s.id);
    return '<li><a href="#' + s.id + '">' + esc(label) + "</a></li>";
  }).join("");
  var navLinks = $$("a", navList);
  function setCurrent(id) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === "#" + id;
      if (on) {
        a.setAttribute("aria-current", "true");
        var ul = navList, left = a.offsetLeft - 16;
        if (left < ul.scrollLeft || a.offsetLeft + a.offsetWidth > ul.scrollLeft + ul.clientWidth) ul.scrollLeft = left;
      } else a.removeAttribute("aria-current");
    });
  }
  function updateCurrent() {
    var navH = $("#section-nav").offsetHeight + 24;
    var current = navSections[0] && navSections[0].id;
    navSections.forEach(function (s) { if (s.getBoundingClientRect().top - navH <= 0) current = s.id; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && navSections.length) current = navSections[navSections.length - 1].id;
    setCurrent(current);
  }
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; updateCurrent(); }); }
  }, { passive: true });
  updateCurrent();

  /* ---------- Command palette (Ctrl/Cmd + K or "/") ---------- */
  var palette = $("#palette"), pInput = $("#palette-input"), pList = $("#palette-list");
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  $("#search-kbd").textContent = isMac ? "⌘K" : "Ctrl K";
  $(".search-label").textContent = t("search", "Search");
  $("#palette-title").textContent = t("searchTitle", "Jump to a section or role");
  pInput.placeholder = t("searchPlaceholder", "Type to search sections and roles…");
  pInput.setAttribute("aria-label", t("searchTitle", "Jump to a section or role"));
  $("#palette-hint").textContent = t("searchHint", "Use ↑ ↓ to move, Enter to open, Esc to close");

  function paletteItems() {
    var items = navSections.map(function (s) {
      var h = $("h2", s);
      return { id: s.id, label: h ? h.textContent : s.id, sub: "", group: t("groupSections", "Sections") };
    });
    C.experience.forEach(function (r) {
      items.push({ id: "role-" + r.id, label: r.title, sub: r.company + " · " + r.dates, group: t("groupRoles", "Roles") });
    });
    return items;
  }
  var results = [], selected = 0, lastFocus = null;
  function renderPalette() {
    var q = pInput.value.trim().toLowerCase();
    results = paletteItems().filter(function (it) {
      return !q || (it.label + " " + it.sub).toLowerCase().indexOf(q) !== -1;
    });
    if (selected >= results.length) selected = Math.max(0, results.length - 1);
    if (!results.length) {
      pList.innerHTML = '<li class="palette-empty" role="presentation">' + esc(t("noResults", "No matches")) + "</li>";
      pInput.removeAttribute("aria-activedescendant");
      return;
    }
    var html = "", group = null;
    results.forEach(function (it, i) {
      if (it.group !== group) { group = it.group; html += '<li class="palette-group" role="presentation">' + esc(group) + "</li>"; }
      html += '<li class="palette-item" role="option" id="pi-' + i + '" data-i="' + i + '" aria-selected="' + (i === selected) + '">' +
        "<span>" + esc(it.label) + "</span>" + (it.sub ? "<small>" + esc(it.sub) + "</small>" : "") + "</li>";
    });
    pList.innerHTML = html;
    pInput.setAttribute("aria-activedescendant", "pi-" + selected);
    var sel = document.getElementById("pi-" + selected);
    if (sel && sel.scrollIntoView) sel.scrollIntoView({ block: "nearest" });
  }
  function openPalette() {
    if (palette.open) return;
    lastFocus = document.activeElement;
    pInput.value = ""; selected = 0; renderPalette();
    if (palette.showModal) palette.showModal(); else palette.setAttribute("open", "");
    pInput.focus();
  }
  function closePalette(restoreFocus) {
    if (!palette.open) return;
    if (palette.close) palette.close(); else palette.removeAttribute("open");
    if (restoreFocus !== false && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function choose(i) {
    var it = results[i];
    if (!it) return;
    closePalette(false);
    jumpTo(it.id);
  }
  $("#open-palette").addEventListener("click", openPalette);
  $("#palette-close").addEventListener("click", function () { closePalette(); });
  palette.addEventListener("click", function (e) { if (e.target === palette) closePalette(); });
  palette.addEventListener("cancel", function (e) { e.preventDefault(); closePalette(); });
  pInput.addEventListener("input", function () { selected = 0; renderPalette(); });
  pInput.addEventListener("keydown", function (e) {
    if (e.key === "ArrowDown") { e.preventDefault(); selected = (selected + 1) % Math.max(1, results.length); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); selected = (selected - 1 + results.length) % Math.max(1, results.length); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); choose(selected); }
    else if (e.key === "Escape") { e.preventDefault(); closePalette(); }
  });
  pList.addEventListener("click", function (e) {
    var li = e.target.closest(".palette-item");
    if (li) choose(+li.getAttribute("data-i"));
  });
  pList.addEventListener("mousemove", function (e) {
    var li = e.target.closest(".palette-item");
    if (li && +li.getAttribute("data-i") !== selected) { selected = +li.getAttribute("data-i"); renderPalette(); }
  });
  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    var typing = tag === "input" || tag === "textarea" || tag === "select" || e.target.isContentEditable;
    if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (palette.open) closePalette(); else openPalette();
    } else if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
      e.preventDefault();
      openPalette();
    }
  });

  /* Open the right role if the page is loaded with a #role-… link */
  if (location.hash && document.getElementById(location.hash.slice(1))) {
    var initial = document.getElementById(location.hash.slice(1));
    if (initial.classList.contains("role")) { setRole(initial, true); syncExpandAll(); }
    setTimeout(function () { initial.scrollIntoView(); }, 0);
  }
})();
