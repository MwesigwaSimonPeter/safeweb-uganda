/* SafeWeb Uganda progress store.
   Keeps XP, completed activities and badges in this browser only (localStorage).
   Nothing identifies the learner and nothing is sent anywhere. */
(function () {
  "use strict";
  var C = window.SAFEWEB_CONTENT;
  var KEY = "safeweb-progress-v1";
  var state = null;
  var storageOk = true;

  function blank() {
    return { v: 1, xp: 0, lessons: {}, scenarios: {}, checks: {}, badges: {} };
  }

  function load() {
    if (state) return state;
    try {
      var raw = window.localStorage.getItem(KEY);
      state = raw ? Object.assign(blank(), JSON.parse(raw)) : blank();
    } catch (e) {
      storageOk = false;
      state = blank();
    }
    return state;
  }

  function save() {
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (e) { storageOk = false; }
  }

  function unitById(id) {
    for (var i = 0; i < C.units.length; i++) if (C.units[i].id === id) return C.units[i];
    return null;
  }

  function unitsFor(pathway) {
    return C.units.filter(function (u) { return u.pathway === pathway; });
  }

  /* A unit has 5 steps: 3 lessons, 1 scenario, 1 passed check. */
  function unitSteps(unit) {
    var s = load(), done = 0;
    unit.lessons.forEach(function (_, i) { if (s.lessons[unit.id + "-" + (i + 1)]) done++; });
    if (s.scenarios[unit.id]) done++;
    if (s.checks[unit.id] && s.checks[unit.id].passed) done++;
    return { done: done, total: unit.lessons.length + 2 };
  }

  function pathwaySteps(pathway) {
    var d = 0, t = 0;
    unitsFor(pathway).forEach(function (u) { var p = unitSteps(u); d += p.done; t += p.total; });
    return { done: d, total: t };
  }

  function evaluateBadges() {
    var s = load(), earned = [];
    function award(id) { if (!s.badges[id]) { s.badges[id] = true; earned.push(id); } }

    if (Object.keys(s.lessons).length > 0) award("first-lesson");
    C.units.forEach(function (u) {
      if (s.checks[u.id] && s.checks[u.id].passed) award(u.badge);
      if (s.checks[u.id] && s.checks[u.id].best === s.checks[u.id].total) award("sharp-mind");
    });
    var bestCount = 0;
    Object.keys(s.scenarios).forEach(function (k) { if (s.scenarios[k].best) bestCount++; });
    if (bestCount >= 3) award("smart-chooser");
    ["kids", "adults"].forEach(function (p) {
      var ps = pathwaySteps(p);
      if (ps.done === ps.total) award(p === "kids" ? "explorer-grad" : "academy-grad");
    });
    if (earned.length) save();
    return earned;
  }

  /* Each call returns the XP actually added (0 for repeats). */
  function completeLesson(unitId, lessonNo, firstTryCorrect) {
    var s = load(), id = unitId + "-" + lessonNo, gained = 0;
    if (!s.lessons[id]) {
      gained = C.xp.lesson + firstTryCorrect * C.xp.firstTryCorrect;
      s.lessons[id] = { xp: gained };
      s.xp += gained;
      save();
    }
    return { xp: gained, badges: evaluateBadges() };
  }

  function completeScenario(unitId, pickedBest) {
    var s = load(), gained = 0, prev = s.scenarios[unitId];
    if (!prev) {
      s.scenarios[unitId] = { best: !!pickedBest };
      if (pickedBest) gained = C.xp.scenarioBest;
    } else if (!prev.best && pickedBest) {
      prev.best = true;
      gained = C.xp.scenarioBest;
    }
    s.xp += gained;
    save();
    return { xp: gained, badges: evaluateBadges() };
  }

  function recordCheck(unitId, score, total) {
    var s = load(), prev = s.checks[unitId], passed = score >= C.passMark, gained = 0;
    if (!prev) prev = s.checks[unitId] = { best: 0, total: total, passed: false };
    if (score > prev.best) {
      gained += (score - prev.best) * C.xp.checkCorrect;
      prev.best = score;
    }
    if (passed && !prev.passed) { prev.passed = true; gained += C.xp.checkPass; }
    prev.total = total;
    s.xp += gained;
    save();
    return { xp: gained, passed: passed, badges: evaluateBadges() };
  }

  function reset() {
    state = blank();
    try { window.localStorage.removeItem(KEY); } catch (e) { /* storage unavailable */ }
  }

  /* Suggested next activity in a pathway. */
  function nextActivity(pathway) {
    var s = load(), units = unitsFor(pathway);
    for (var i = 0; i < units.length; i++) {
      var u = units[i];
      for (var l = 1; l <= u.lessons.length; l++) {
        if (!s.lessons[u.id + "-" + l]) return { unit: u, type: "lesson", n: l, href: "lesson.html?u=" + u.id + "&l=" + l };
      }
      if (!s.scenarios[u.id]) return { unit: u, type: "scenario", href: "lesson.html?u=" + u.id + "&t=scenario" };
      if (!(s.checks[u.id] && s.checks[u.id].passed)) return { unit: u, type: "check", href: "lesson.html?u=" + u.id + "&t=check" };
    }
    return null;
  }

  window.SafeWebProgress = {
    get: load,
    storageAvailable: function () { load(); return storageOk; },
    unitById: unitById,
    unitsFor: unitsFor,
    unitSteps: unitSteps,
    pathwaySteps: pathwaySteps,
    completeLesson: completeLesson,
    completeScenario: completeScenario,
    recordCheck: recordCheck,
    evaluateBadges: evaluateBadges,
    nextActivity: nextActivity,
    reset: reset
  };
})();
