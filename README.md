# SafeWeb Uganda

A gamified child online protection and digital safety learning website for children and adults.
Static HTML, CSS and JavaScript. No accounts, cookies, analytics or server.

- `index.html` home page and "safe or suspicious?" demo
- `kids.html` Young Digital Explorers dashboard (3 units)
- `adults.html` Parent and Guardian Academy dashboard (3 units)
- `lesson.html` reusable lesson, scenario and knowledge-check player
- `progress.html` XP, badges and unit progress
- `resources.html` help lines, reporting channels and learning resources
- `js/content.js` all lesson content (18 lessons, 6 scenarios, 6 checks)
- `js/progress.js` progress, XP and badge logic (browser localStorage only)

Run locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
Deploy: push to GitHub and enable GitHub Pages (branch `main`, folder `/root`).

Student project for SYE3104 Software Project Management, Uganda Christian University, 2026.
