/* SafeWeb Uganda page logic: header XP, home demo, dashboards and progress page. */
(function () {
  "use strict";
  var C = window.SAFEWEB_CONTENT;
  var P = window.SafeWebProgress;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* Width bars are set through the CSSOM so the strict CSP needs no inline styles. */
  function applyBars(root) {
    (root || document).querySelectorAll("[data-w]").forEach(function (el) {
      el.style.width = el.getAttribute("data-w") + "%";
    });
  }
  function pct(d, t) { return t ? Math.round((d / t) * 100) : 0; }

  /* ---------- Header ---------- */
  function renderHeader() {
    var s = P.get();
    document.querySelectorAll("[data-xp]").forEach(function (el) { el.textContent = s.xp + " XP"; });
  }

  function initHeader() {
    renderHeader();
    var page = document.body.getAttribute("data-page");
    document.querySelectorAll(".site-nav a").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) a.setAttribute("aria-current", "page");
    });
    var toggle = $(".nav-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var open = toggle.getAttribute("aria-expanded") === "true";
        toggle.setAttribute("aria-expanded", String(!open));
        document.body.classList.toggle("nav-open", !open);
      });
    }
    if (!P.storageAvailable()) {
      var note = document.createElement("p");
      note.className = "storage-note";
      note.textContent = "This browser is blocking storage, so your progress will reset when you close the page.";
      var main = $("main");
      if (main) main.insertBefore(note, main.firstChild);
    }
  }

  /* ---------- Home demo: safe or suspicious? ---------- */
  var DEMO = [
    { from: "+256 7XX XXX XXX", text: "CONGRATULATIONS!! You have won a smartphone. Click bit.ly/fr33-ph0ne and send your mum's mobile money PIN to claim.", safe: false,
      why: "Suspicious. A prize you never entered, a strange link and a request for a PIN: three warning signs in one message." },
    { from: "P5 class group (Teacher Ruth)", text: "Good evening class. Homework for Monday is page 24 in the maths book.", safe: true,
      why: "This looks normal. It comes from a group you know and asks for no links, secrets or money. If you are ever unsure, ask an adult." },
    { from: "GameMaster_Official", text: "Your account will be DELETED in 10 minutes! Send your password now to keep it.", safe: false,
      why: "Suspicious. It rushes you and asks for your password. Real game staff never ask for passwords." }
  ];

  function initDemo() {
    var box = $("#demo");
    if (!box) return;
    var i = 0;
    var from = $("#demo-from", box), text = $("#demo-text", box), fb = $("#demo-feedback", box);
    var btns = box.querySelectorAll("[data-answer]"), next = $("#demo-next", box);
    function show() {
      var m = DEMO[i];
      from.textContent = m.from;
      text.textContent = m.text;
      fb.textContent = "";
      fb.className = "demo-feedback";
      btns.forEach(function (b) { b.disabled = false; b.classList.remove("picked"); });
      next.hidden = true;
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var m = DEMO[i], saidSafe = b.getAttribute("data-answer") === "safe";
        var right = saidSafe === m.safe;
        b.classList.add("picked");
        btns.forEach(function (x) { x.disabled = true; });
        fb.className = "demo-feedback " + (right ? "is-right" : "is-wrong");
        fb.textContent = (right ? "Well spotted. " : "Look again. ") + m.why;
        next.hidden = false;
        next.focus();
      });
    });
    next.addEventListener("click", function () { i = (i + 1) % DEMO.length; show(); btns[0].focus(); });
    show();
  }

  /* ---------- Dashboards ---------- */
  function stopState(done, isNext) { return done ? "done" : (isNext ? "next" : "todo"); }
  function stateWord(st) { return st === "done" ? "Completed" : (st === "next" ? "Up next" : "Not started"); }

  function renderDashboard() {
    var root = $("#dashboard");
    if (!root) return;
    var pathway = root.getAttribute("data-pathway");
    var s = P.get();
    var next = P.nextActivity(pathway);
    var ps = P.pathwaySteps(pathway);
    var units = P.unitsFor(pathway);
    var pathBadges = C.badges.filter(function (b) {
      return units.some(function (u) { return u.badge === b.id; });
    });

    var html = "";
    html += '<section class="summary" aria-labelledby="summary-h">';
    html += '<h2 id="summary-h" class="visually-hidden">Your progress</h2>';
    html += '<div class="summary-stats">';
    html += '<p class="stat"><span class="stat-num">' + s.xp + '</span> <span class="stat-label">XP earned</span></p>';
    html += '<p class="stat"><span class="stat-num">' + ps.done + "/" + ps.total + '</span> <span class="stat-label">activities done</span></p>';
    html += "</div>";
    html += '<div class="bar" role="progressbar" aria-label="Pathway progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct(ps.done, ps.total) + '"><span data-w="' + pct(ps.done, ps.total) + '"></span></div>';
    html += '<ul class="mini-badges" aria-label="Unit badges">';
    pathBadges.forEach(function (b) {
      var got = !!s.badges[b.id];
      html += '<li class="' + (got ? "got" : "locked") + '" title="' + esc(b.name + (got ? " (earned)" : " (not earned yet)")) + '"><span aria-hidden="true">' + b.icon + '</span><span class="visually-hidden">' + esc(b.name) + (got ? ", earned" : ", not earned yet") + "</span></li>";
    });
    html += "</ul>";
    if (next) {
      var label = next.type === "lesson" ? next.unit.lessons[next.n - 1].title :
        (next.type === "scenario" ? "Scenario: " + next.unit.scenario.title : "Unit " + next.unit.number + " knowledge check");
      html += '<a class="btn btn-go" href="' + next.href + '">' + (ps.done ? "Continue: " : "Start: ") + esc(label) + "</a>";
    } else {
      html += '<p class="all-done">You have finished this pathway. Well done! <a href="progress.html">See your badges</a>.</p>';
    }
    html += "</section>";

    var foundNext = false;
    units.forEach(function (u) {
      var us = P.unitSteps(u);
      html += '<section class="unit" aria-labelledby="unit-' + u.id + '">';
      html += '<header class="unit-head"><p class="unit-no">Unit ' + u.number + '</p><h2 id="unit-' + u.id + '">' + esc(u.title) + "</h2>";
      html += '<p class="unit-summary">' + esc(u.summary) + "</p>";
      html += '<div class="unit-meter"><div class="bar bar-sm" role="progressbar" aria-label="Unit ' + u.number + ' progress" aria-valuemin="0" aria-valuemax="' + us.total + '" aria-valuenow="' + us.done + '"><span data-w="' + pct(us.done, us.total) + '"></span></div><span class="unit-count">' + us.done + " of " + us.total + "</span></div></header>";
      html += '<ol class="stops">';
      var items = [];
      u.lessons.forEach(function (l, i) {
        items.push({ kind: "lesson", label: "Lesson " + (i + 1), title: l.title, meta: l.minutes + " min", done: !!s.lessons[u.id + "-" + (i + 1)], href: "lesson.html?u=" + u.id + "&l=" + (i + 1) });
      });
      items.push({ kind: "scenario", label: "Scenario challenge", title: u.scenario.title, meta: "Choose wisely", done: !!s.scenarios[u.id], href: "lesson.html?u=" + u.id + "&t=scenario" });
      var ck = s.checks[u.id];
      items.push({ kind: "check", label: "Knowledge check", title: "4 questions", meta: ck ? "Best " + ck.best + "/" + ck.total : "Pass with 3/4", done: !!(ck && ck.passed), href: "lesson.html?u=" + u.id + "&t=check" });
      items.forEach(function (it) {
        var isNext = !foundNext && !it.done && next && next.href === it.href;
        if (isNext) foundNext = true;
        var st = stopState(it.done, isNext);
        html += '<li class="stop stop-' + it.kind + " is-" + st + '"><a href="' + it.href + '">';
        html += '<span class="stone" aria-hidden="true">' + (it.done ? "✓" : (it.kind === "lesson" ? it.label.slice(-1) : (it.kind === "scenario" ? "?" : "★"))) + "</span>";
        html += '<span class="stop-text"><span class="stop-label">' + esc(it.label) + '</span><span class="stop-title">' + esc(it.title) + '</span><span class="stop-meta">' + esc(it.meta) + ' <span class="visually-hidden">, ' + stateWord(st) + "</span></span></span>";
        html += "</a></li>";
      });
      html += "</ol></section>";
    });
    root.innerHTML = html;
    applyBars(root);
  }

  /* ---------- Progress and achievements page ---------- */
  function renderProgressPage() {
    var root = $("#progress-page");
    if (!root) return;
    var s = P.get();
    P.evaluateBadges();
    var lessonsDone = Object.keys(s.lessons).length;
    var scen = Object.keys(s.scenarios).length;
    var checks = Object.keys(s.checks).filter(function (k) { return s.checks[k].passed; }).length;
    var totalLessons = 0;
    C.units.forEach(function (u) { totalLessons += u.lessons.length; });
    var earned = C.badges.filter(function (b) { return s.badges[b.id]; }).length;

    var html = '<section class="stats-grid" aria-label="Totals">';
    [[s.xp, "XP earned"], [lessonsDone + "/" + totalLessons, "lessons"], [scen + "/" + C.units.length, "scenarios"],
     [checks + "/" + C.units.length, "checks passed"], [earned + "/" + C.badges.length, "badges"]].forEach(function (x) {
      html += '<p class="stat"><span class="stat-num">' + x[0] + '</span> <span class="stat-label">' + x[1] + "</span></p>";
    });
    html += "</section>";

    html += '<section aria-labelledby="badges-h"><h2 id="badges-h">Badges</h2><ul class="badge-grid">';
    C.badges.forEach(function (b) {
      var got = !!s.badges[b.id];
      html += '<li class="badge ' + (got ? "got" : "locked") + '"><span class="badge-icon" aria-hidden="true">' + b.icon + '</span><span class="badge-name">' + esc(b.name) + '</span><span class="badge-desc">' + esc(b.desc) + '</span><span class="badge-state">' + (got ? "Earned" : "Not earned yet") + "</span></li>";
    });
    html += "</ul></section>";

    ["kids", "adults"].forEach(function (p) {
      var path = C.pathways[p];
      html += '<section aria-labelledby="pp-' + p + '"><h2 id="pp-' + p + '">' + esc(path.name) + '</h2><ul class="unit-progress">';
      P.unitsFor(p).forEach(function (u) {
        var us = P.unitSteps(u);
        html += '<li><span class="up-title">Unit ' + u.number + ": " + esc(u.title) + '</span><div class="bar bar-sm" role="progressbar" aria-label="Unit ' + u.number + ' progress" aria-valuemin="0" aria-valuemax="' + us.total + '" aria-valuenow="' + us.done + '"><span data-w="' + pct(us.done, us.total) + '"></span></div><span class="unit-count">' + us.done + " of " + us.total + "</span></li>";
      });
      html += '</ul><a class="btn btn-quiet" href="' + path.page + '">Open ' + esc(path.short) + "</a></section>";
    });

    html += '<section class="reset" aria-labelledby="reset-h"><h2 id="reset-h">Start again</h2>';
    html += "<p>Your progress lives only in this browser. Resetting clears XP, badges and completed activities on this device.</p>";
    html += '<button type="button" class="btn btn-danger" id="reset-btn">Reset my progress</button> <span id="reset-msg" role="status"></span></section>';
    root.innerHTML = html;
    applyBars(root);

    var btn = $("#reset-btn"), armed = false;
    btn.addEventListener("click", function () {
      if (!armed) {
        armed = true;
        btn.textContent = "Press again to confirm reset";
        $("#reset-msg").textContent = "This cannot be undone.";
        return;
      }
      P.reset();
      renderProgressPage();
      renderHeader();
      $("#reset-msg").textContent = "Progress cleared.";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initDemo();
    renderDashboard();
    renderProgressPage();
    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  });

  window.SafeWebUI = { esc: esc, applyBars: applyBars, renderHeader: renderHeader };
})();
