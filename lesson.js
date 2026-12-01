/* SafeWeb Uganda lesson player.
   One reusable template for lessons, scenario challenges and knowledge checks.
   URL: lesson.html?u=k1&l=2  |  lesson.html?u=k1&t=scenario  |  lesson.html?u=k1&t=check */
(function () {
  "use strict";
  var C = window.SAFEWEB_CONTENT;
  var P = window.SafeWebProgress;

  function $(sel) { return document.querySelector(sel); }
  function esc(s) { return window.SafeWebUI.esc(s); }

  var params = new URLSearchParams(window.location.search);
  var unit = P.unitById(params.get("u") || "");
  var type = params.get("t") || "lesson";
  var lessonNo = parseInt(params.get("l") || "1", 10);

  var stage, feedback, cont, bar, closeLink;
  var steps = [], idx = 0, answered = false;
  var firstTry = 0, checkScore = 0;

  function dashboardHref() {
    return unit ? C.pathways[unit.pathway].page : "index.html";
  }

  function setBar() {
    var p = Math.round((idx / (steps.length - 1)) * 100);
    bar.querySelector("span").style.width = p + "%";
    bar.setAttribute("aria-valuenow", String(p));
  }

  function setFeedback(kind, html) {
    feedback.className = "feedback" + (kind ? " is-" + kind : "");
    feedback.innerHTML = html || "";
  }

  function go(i) {
    idx = i;
    answered = false;
    setFeedback("", "");
    var step = steps[idx];
    stage.innerHTML = "";
    step.render(stage);
    cont.hidden = !!step.final;
    cont.disabled = !!step.gate;
    cont.textContent = idx === steps.length - 2 ? "Finish" : "Continue";
    setBar();
    var h = stage.querySelector("h1, h2");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: false }); }
    window.scrollTo(0, 0);
  }

  /* Shared multiple-choice renderer. onPick(option, index) returns {kind, html}. */
  function renderChoices(container, options, onPick, markField) {
    var list = document.createElement("div");
    list.className = "choices";
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", "Answer options");
    options.forEach(function (o, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "choice";
      b.innerHTML = '<span class="choice-mark" aria-hidden="true"></span><span class="choice-text">' + esc(o.t) + "</span>";
      b.addEventListener("click", function () {
        if (answered) return;
        answered = true;
        var right = !!o[markField];
        list.querySelectorAll(".choice").forEach(function (x, j) {
          x.disabled = true;
          x.setAttribute("aria-disabled", "true");
          if (options[j][markField]) x.classList.add("is-correct");
        });
        b.classList.add(right ? "is-correct" : "is-wrong", "is-picked");
        b.setAttribute("aria-pressed", "true");
        var fb = onPick(o, i, right);
        setFeedback(fb.kind, fb.html);
        cont.disabled = false;
        cont.focus();
      });
      list.appendChild(b);
    });
    container.appendChild(list);
  }

  function headerBlock(kicker, title) {
    return '<p class="kicker">' + esc(kicker) + '</p><h1 class="step-title">' + esc(title) + "</h1>";
  }

  function listsHtml(lists) {
    var h = "";
    (lists || []).forEach(function (l) {
      var tag = l.ordered ? "ol" : "ul";
      h += '<div class="learn-list"><h2 class="list-h">' + esc(l.heading) + "</h2><" + tag + ">";
      l.items.forEach(function (it) { h += "<li>" + esc(it) + "</li>"; });
      h += "</" + tag + "></div>";
    });
    return h;
  }

  function badgeHtml(ids) {
    if (!ids || !ids.length) return "";
    var h = '<div class="new-badges"><h2>New badge' + (ids.length > 1 ? "s" : "") + "!</h2><ul>";
    ids.forEach(function (id) {
      var b = C.badges.filter(function (x) { return x.id === id; })[0];
      if (b) h += '<li><span class="badge-icon" aria-hidden="true">' + b.icon + "</span> <strong>" + esc(b.name) + "</strong>: " + esc(b.desc) + "</li>";
    });
    return h + "</ul></div>";
  }

  function doneScreen(title, result, extraHtml) {
    var next = P.nextActivity(unit.pathway);
    var h = '<div class="done">';
    h += '<p class="done-burst" aria-hidden="true">' + (result.xp > 0 ? "🎉" : "✅") + "</p>";
    h += '<h1 class="step-title">' + esc(title) + "</h1>";
    h += '<p class="done-xp">' + (result.xp > 0 ? "+" + result.xp + " XP" : "No new XP this time") + "</p>";
    h += extraHtml || "";
    h += badgeHtml(result.badges);
    h += '<div class="done-actions">';
    if (next) h += '<a class="btn btn-go" href="' + next.href + '">Next activity</a>';
    h += '<a class="btn btn-quiet" href="' + dashboardHref() + '">Back to dashboard</a>';
    h += '<a class="btn btn-quiet" href="progress.html">My progress</a>';
    h += "</div></div>";
    window.SafeWebUI.renderHeader();
    return h;
  }

  /* ---------- Build steps ---------- */
  function buildLesson() {
    var lesson = unit.lessons[lessonNo - 1];
    if (!lesson) return false;
    var kicker = "Unit " + unit.number + ", lesson " + lessonNo + " of " + unit.lessons.length;
    document.title = lesson.title + " | SafeWeb Uganda";

    steps.push({ render: function (el) {
      var h = headerBlock(kicker, lesson.title);
      h += '<p class="minutes">About ' + lesson.minutes + " minutes</p>";
      lesson.learn.forEach(function (p) { h += '<p class="learn-p">' + esc(p) + "</p>"; });
      h += listsHtml(lesson.lists);
      el.innerHTML = h;
    } });

    steps.push({ render: function (el) {
      el.innerHTML = headerBlock("Example", lesson.example.title) +
        '<div class="story"><p>' + esc(lesson.example.text) + "</p></div>";
    } });

    lesson.questions.forEach(function (q, qi) {
      steps.push({ gate: true, render: function (el) {
        el.innerHTML = headerBlock("Question " + (qi + 1) + " of " + lesson.questions.length, q.q);
        renderChoices(el, q.options, function (o, i, right) {
          if (right) firstTry++;
          return { kind: right ? "right" : "wrong",
            html: "<strong>" + (right ? "Correct! " : "Not quite. ") + "</strong>" + esc(o.why || "") };
        }, "ok");
      } });
    });

    steps.push({ final: true, render: function (el) {
      var r = P.completeLesson(unit.id, lessonNo, firstTry);
      el.innerHTML = doneScreen("Lesson complete!", r,
        '<p class="done-note">You answered ' + firstTry + " of " + lesson.questions.length + " questions right first time.</p>");
    } });
    return true;
  }

  function buildScenario() {
    var sc = unit.scenario;
    var pickedBest = false;
    document.title = "Scenario: " + sc.title + " | SafeWeb Uganda";
    steps.push({ gate: true, render: function (el) {
      var h = headerBlock("Unit " + unit.number + ", scenario challenge", sc.title);
      h += '<div class="phone" aria-label="Pretend message conversation"><p class="phone-from">' + esc(sc.from) + '</p><div class="bubbles">';
      sc.messages.forEach(function (m) { h += '<p class="bubble">' + esc(m) + "</p>"; });
      h += '</div><p class="phone-note">This is a made-up example for practice.</p></div>';
      h += '<h2 class="prompt">' + esc(sc.prompt) + "</h2>";
      el.innerHTML = h;
      renderChoices(el, sc.choices, function (o, i, best) {
        pickedBest = best;
        return { kind: best ? "right" : "wrong",
          html: "<strong>" + (best ? "Safest choice! " : "Not the safest choice. ") + "</strong>" + esc(o.why) +
            (best ? "" : " The safest choice is highlighted in green.") };
      }, "best");
    } });
    steps.push({ final: true, render: function (el) {
      var r = P.completeScenario(unit.id, pickedBest);
      el.innerHTML = doneScreen("Scenario complete!", r,
        pickedBest ? '<p class="done-note">You chose the safest response.</p>' :
          '<p class="done-note">You can try this scenario again any time to earn the XP.</p>');
    } });
    return true;
  }

  function buildCheck() {
    var qs = unit.check.questions;
    document.title = "Unit " + unit.number + " knowledge check | SafeWeb Uganda";
    qs.forEach(function (q, qi) {
      steps.push({ gate: true, render: function (el) {
        el.innerHTML = headerBlock("Unit " + unit.number + " knowledge check, question " + (qi + 1) + " of " + qs.length, q.q);
        renderChoices(el, q.options, function (o, i, right) {
          if (right) checkScore++;
          var correct = q.options.filter(function (x) { return x.ok; })[0];
          return { kind: right ? "right" : "wrong",
            html: "<strong>" + (right ? "Correct! " : "Not quite. The answer is: " + esc(correct.t) + ". ") + "</strong>" + esc(q.why) };
        }, "ok");
      } });
    });
    steps.push({ final: true, render: function (el) {
      var r = P.recordCheck(unit.id, checkScore, qs.length);
      var passed = r.passed;
      var extra = '<p class="score">You scored <strong>' + checkScore + " out of " + qs.length + "</strong>.</p>";
      extra += passed ? '<p class="done-note">You passed this unit’s check.</p>' :
        '<p class="done-note">You need ' + C.passMark + " out of " + qs.length + ' to pass. Review the lessons and try again.</p><p><a class="btn btn-go" href="lesson.html?u=' + unit.id + '&t=check">Try the check again</a></p>';
      el.innerHTML = doneScreen(passed ? "Check passed!" : "Good try!", r, extra);
    } });
    return true;
  }

  document.addEventListener("DOMContentLoaded", function () {
    stage = $("#stage");
    feedback = $("#feedback");
    cont = $("#continue");
    bar = $("#player-bar");
    closeLink = $("#player-close");

    var ok = false;
    if (unit) {
      closeLink.href = dashboardHref();
      document.body.classList.add("theme-" + unit.pathway);
      ok = type === "scenario" ? buildScenario() : (type === "check" ? buildCheck() : buildLesson());
    }
    if (!ok) {
      stage.innerHTML = '<h1 class="step-title">We could not find that activity</h1><p>The link may be incomplete. Choose a pathway to pick an activity.</p><p><a class="btn btn-go" href="kids.html">Young Digital Explorers</a> <a class="btn btn-quiet" href="adults.html">Parent and Guardian Academy</a></p>';
      cont.hidden = true;
      return;
    }
    cont.addEventListener("click", function () { if (idx < steps.length - 1) go(idx + 1); });
    go(0);
  });
})();
