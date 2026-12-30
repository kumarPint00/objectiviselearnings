(() => {
  const { modules, lessons, quizzes } = window.LEARNING_DATA;
  const STORE_KEY = "objective-learning-state-v1";
  const defaultState = { completed: [], bookmarks: [], notes: {}, quizScores: {}, activity: [], theme: "dark", activeDay: 1 };
  let state = loadState();
  let activeFilter = "all";
  let activeQuiz = null;
  let timerInterval = null;
  let timerSeconds = 60 * 60;

  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const moduleById = id => modules.find(module => module.id === id);
  const lessonById = id => lessons.find(lesson => lesson.id === Number(id));
  const escapeHtml = value => String(value ?? "").replace(/[&<>'"]/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", "'":"&#39;", '"':"&quot;" }[char]));

  function loadState() {
    try { return { ...defaultState, ...JSON.parse(localStorage.getItem(STORE_KEY) || "{}") }; }
    catch { return { ...defaultState }; }
  }
  function saveState(activityLabel) {
    if (activityLabel) {
      state.activity = [{ label: activityLabel, at: new Date().toISOString() }, ...state.activity].slice(0, 12);
    }
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
    updateGlobalProgress();
  }
  function updateGlobalProgress() {
    const value = Math.round(state.completed.length / lessons.length * 100);
    $("#sidebarRing").style.setProperty("--p", value);
    $("#sidebarRing span").textContent = `${value}%`;
    $("#sidebarProgress").textContent = `${state.completed.length} of 60 complete`;
  }
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove("show"), 2600);
  }
  function moduleProgress(id) {
    const ids = lessons.filter(lesson => lesson.module === id).map(lesson => lesson.id);
    return ids.filter(id => state.completed.includes(id)).length;
  }
  function currentStreak() {
    const days = [...new Set(state.activity.map(item => item.at.slice(0,10)))].sort().reverse();
    if (!days.length) return 0;
    const cursor = new Date();
    const today = cursor.toISOString().slice(0,10);
    const yesterday = new Date(cursor.setDate(cursor.getDate() - 1)).toISOString().slice(0,10);
    if (days[0] !== today && days[0] !== yesterday) return 0;
    let streak = 1;
    for (let index = 1; index < days.length; index++) {
      const previous = new Date(`${days[index-1]}T00:00:00`);
      const current = new Date(`${days[index]}T00:00:00`);
      if ((previous - current) / 86400000 === 1) streak += 1; else break;
    }
    return streak;
  }
  function nextLesson() {
    return lessons.find(lesson => !state.completed.includes(lesson.id)) || lessons[lessons.length - 1];
  }

  function renderDashboard() {
    const next = nextLesson();
    const nextModule = moduleById(next.module);
    const percent = Math.round(state.completed.length / 60 * 100);
    const avgQuiz = Object.values(state.quizScores).length ? Math.round(Object.values(state.quizScores).reduce((sum, score) => sum + score, 0) / Object.values(state.quizScores).length) : 0;
    $("#dashboardView").innerHTML = `
      <div class="hero">
        <div class="hero-content">
          <span class="eyebrow">A PRACTICAL 60-DAY JOURNEY</span>
          <h1>Think clearly.<br><em>Build deliberately.</em></h1>
          <p>Master the mental models behind sound judgment, financial resilience, valuable products, ethical influence, and India's economic transformations.</p>
          <div class="hero-actions">
            <button class="btn primary" data-start-day="${next.id}">Continue day ${next.id} <span>→</span></button>
            <a class="btn ghost" href="#roadmap">Explore roadmap</a>
          </div>
        </div>
        <div class="hero-metric"><strong>${percent}%</strong><span>${state.completed.length} lessons finished · ${60-state.completed.length} remaining</span></div>
      </div>
      <div class="stats">
        <div class="stat-card"><span>Lessons complete</span><strong>${state.completed.length}<small> / 60</small></strong></div>
        <div class="stat-card"><span>Current streak</span><strong>${currentStreak()} <small>days</small></strong></div>
        <div class="stat-card"><span>Reflection notes</span><strong>${Object.values(state.notes).filter(Boolean).length}</strong></div>
        <div class="stat-card"><span>Quiz average</span><strong>${avgQuiz}<small>%</small></strong></div>
      </div>
      <div class="section-head"><div><span class="eyebrow">SIX CONNECTED DOMAINS</span><h2>Your learning path</h2><p>Each phase turns an idea into evidence, a decision, or a reusable system.</p></div><a class="text-link" href="#learn">View all 60 lessons →</a></div>
      <div class="module-grid">${modules.map(moduleCard).join("")}</div>
      <div class="dashboard-bottom">
        <div class="panel"><span class="eyebrow">NEXT SESSION</span><div class="continue-card"><div class="day-badge">DAY<br>${next.id}</div><div><h4>${escapeHtml(next.title)}</h4><p>${escapeHtml(nextModule.name)} · 60-minute practical session</p></div><button class="btn primary" data-start-day="${next.id}">Begin session</button></div></div>
        <div class="panel"><h3>Recent activity</h3><div class="activity-list">${state.activity.length ? state.activity.slice(0,4).map(item => `<div class="activity-row"><i></i><span>${escapeHtml(item.label)}</span></div>`).join("") : '<div class="activity-row"><span>Complete a lesson or save a note to begin your record.</span></div>'}</div></div>
      </div>`;
    bindSharedActions($("#dashboardView"));
  }

  function moduleCard(module) {
    const done = moduleProgress(module.id);
    return `<article class="module-card" style="--module-color:${module.color}" data-module="${module.id}">
      <div class="module-icon">${module.icon}</div><h3>${escapeHtml(module.name)}</h3><p>${escapeHtml(module.short)}</p>
      <div class="progress-line"><span style="--value:${done*10}%"></span></div><div class="module-foot"><span>${done}/10 complete</span><span>Days ${(module.order-1)*10+1}–${module.order*10}</span></div>
    </article>`;
  }

  function renderLearn(query = "") {
    const lower = query.trim().toLowerCase();
    const filtered = lessons.filter(lesson => (activeFilter === "all" || lesson.module === activeFilter) && (!lower || `${lesson.title} ${lesson.summary} ${lesson.example}`.toLowerCase().includes(lower)));
    $("#learnView").innerHTML = `
      <div class="page-head"><div><span class="eyebrow">THE COMPLETE LIBRARY</span><h1>60 ideas worth using</h1><p>Search, bookmark, study, and apply each idea to a decision that matters.</p></div></div>
      <div class="filters">
        <button class="filter-btn ${activeFilter === "all" ? "active" : ""}" data-filter="all">All 60</button>
        ${modules.map(module => `<button class="filter-btn ${activeFilter === module.id ? "active" : ""}" data-filter="${module.id}">${module.name}</button>`).join("")}
        <label class="inline-search"><span>⌕</span><input id="lessonSearch" value="${escapeHtml(query)}" type="search" placeholder="Search lessons" aria-label="Search lessons"></label>
      </div>
      <div class="lesson-grid">${filtered.length ? filtered.map(lessonCard).join("") : '<div class="empty">No lessons match this search.</div>'}</div>`;
    $$("[data-filter]").forEach(button => button.addEventListener("click", () => { activeFilter = button.dataset.filter; renderLearn($("#lessonSearch")?.value || ""); }));
    $("#lessonSearch")?.addEventListener("input", event => renderLearn(event.target.value));
    bindSharedActions($("#learnView"));
  }

  function lessonCard(lesson) {
    const module = moduleById(lesson.module);
    const complete = state.completed.includes(lesson.id);
    const bookmarked = state.bookmarks.includes(lesson.id);
    return `<article class="lesson-card" style="--module-color:${module.color}"><div class="lesson-top"><span class="lesson-number">DAY ${String(lesson.id).padStart(2,"0")} · ${escapeHtml(module.name.toUpperCase())}</span><button class="bookmark ${bookmarked ? "active" : ""}" data-bookmark="${lesson.id}" aria-label="${bookmarked ? "Remove bookmark" : "Bookmark lesson"}">${bookmarked ? "★" : "☆"}</button></div><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.summary)}</p><div class="card-actions"><span class="status ${complete ? "complete" : ""}">${complete ? "✓ Completed" : "60 min session"}</span><button class="text-link" data-open-lesson="${lesson.id}">Study →</button></div></article>`;
  }

  function renderPractice(day = state.activeDay || nextLesson().id) {
    const lesson = lessonById(day) || lessons[0];
    state.activeDay = lesson.id;
    saveState();
    const module = moduleById(lesson.module);
    const note = state.notes[lesson.id] || "";
    const complete = state.completed.includes(lesson.id);
    $("#practiceView").innerHTML = `
      <div class="page-head"><div><span class="eyebrow">DAILY PRACTICE</span><h1>Turn insight into action</h1><p>One focused hour. One practical output. One reflection you can reuse.</p></div><select id="dayPicker" class="btn" aria-label="Choose day">${lessons.map(item => `<option value="${item.id}" ${item.id === lesson.id ? "selected" : ""}>Day ${item.id}: ${escapeHtml(item.title)}</option>`).join("")}</select></div>
      <div class="practice-layout" style="--module-color:${module.color}">
        <article class="practice-card">
          <div class="practice-head"><span class="practice-day">DAY ${String(lesson.id).padStart(2,"0")} · ${escapeHtml(module.name.toUpperCase())}</span><h1>${escapeHtml(lesson.title)}</h1><p>${escapeHtml(lesson.summary)}</p></div>
          <div class="practice-body">
            <div class="learning-block"><h3>Real-world lens</h3><p>${escapeHtml(lesson.example)}</p></div>
            <div class="learning-block"><h3>Actionable exercise</h3><p>${escapeHtml(lesson.exercise)}</p></div>
            <div class="learning-block"><h3>Reflection prompt</h3><p>${escapeHtml(lesson.reflection)}</p></div>
            <div class="learning-block caution"><h3>Use with judgment</h3><p>${escapeHtml(lesson.caution)}</p></div>
            <div class="learning-block notes-box"><h3>Your working notes</h3><textarea id="lessonNotes" placeholder="Capture your answer, evidence, decision, or next action…">${escapeHtml(note)}</textarea><div class="actions"><button class="btn" id="saveNotes">Save notes</button><button class="btn ${complete ? "" : "success"}" id="completeLesson">${complete ? "Mark incomplete" : "Complete day"}</button></div></div>
          </div>
        </article>
        <aside class="practice-side">
          <div class="panel timer"><span class="eyebrow">FOCUS TIMER</span><div class="timer-display" id="timerDisplay">60:00</div><div class="actions"><button class="btn primary" id="timerToggle">Start focus</button><button class="btn" id="timerReset">Reset</button></div></div>
          <div class="panel"><h3>60-minute protocol</h3><div class="protocol"><div><b>1</b><span>Recall yesterday</span><small>5 min</small></div><div><b>2</b><span>Understand concept</span><small>15 min</small></div><div><b>3</b><span>Analyse example</span><small>15 min</small></div><div><b>4</b><span>Complete exercise</span><small>20 min</small></div><div><b>5</b><span>Document insight</span><small>5 min</small></div></div></div>
          <div class="day-nav"><button class="btn" id="previousDay" ${lesson.id === 1 ? "disabled" : ""}>← Previous</button><button class="btn" id="nextDay" ${lesson.id === 60 ? "disabled" : ""}>Next →</button></div>
        </aside>
      </div>`;
    $("#dayPicker").addEventListener("change", event => renderPractice(Number(event.target.value)));
    $("#saveNotes").addEventListener("click", () => { state.notes[lesson.id] = $("#lessonNotes").value.trim(); saveState(`Saved reflection for day ${lesson.id}`); toast("Reflection saved in this browser"); });
    $("#completeLesson").addEventListener("click", () => toggleComplete(lesson.id, true));
    $("#previousDay").addEventListener("click", () => renderPractice(lesson.id - 1));
    $("#nextDay").addEventListener("click", () => renderPractice(lesson.id + 1));
    $("#timerToggle").addEventListener("click", toggleTimer);
    $("#timerReset").addEventListener("click", resetTimer);
    resetTimer();
  }

  function renderQuiz() {
    if (activeQuiz) return renderQuizStage();
    $("#quizView").innerHTML = `<div class="page-head"><div><span class="eyebrow">KNOWLEDGE CHECKS</span><h1>Test your judgment</h1><p>Thirty scenario-based questions with explanations—not trivia for its own sake.</p></div></div><div class="quiz-modules">${modules.map(module => { const score = state.quizScores[module.id]; return `<article class="quiz-card" style="--module-color:${module.color}" data-quiz="${module.id}"><div class="module-icon">${module.icon}</div><h3>${escapeHtml(module.name)}</h3><p>5 practical questions · ${score == null ? "Not attempted" : `Best score ${score}%`}</p><button class="btn">${score == null ? "Start quiz" : "Try again"} →</button></article>`; }).join("")}</div>`;
    $$("[data-quiz]").forEach(card => card.addEventListener("click", () => { activeQuiz = { module: card.dataset.quiz, index: 0, answers: [], revealed: false }; renderQuiz(); }));
  }

  function renderQuizStage() {
    const module = moduleById(activeQuiz.module);
    const questions = quizzes[activeQuiz.module];
    if (activeQuiz.index >= questions.length) return renderQuizResult(module, questions);
    const [question, options, answer, explanation] = questions[activeQuiz.index];
    const selected = activeQuiz.answers[activeQuiz.index];
    $("#quizView").innerHTML = `<div class="quiz-stage" style="--module-color:${module.color}"><div class="page-head"><div><span class="eyebrow">${escapeHtml(module.name.toUpperCase())} QUIZ</span><h1>Knowledge check</h1></div><button class="btn" id="exitQuiz">Exit quiz</button></div><div class="panel"><div class="progress-line"><span style="--module-color:${module.color};--value:${(activeQuiz.index/questions.length)*100}%"></span></div><p class="question-count">QUESTION ${activeQuiz.index+1} OF ${questions.length}</p><h2 class="question-title">${escapeHtml(question)}</h2><div class="options">${options.map((option,index) => `<button class="option ${selected === index ? "selected" : ""} ${activeQuiz.revealed && index === answer ? "correct" : ""} ${activeQuiz.revealed && selected === index && index !== answer ? "wrong" : ""}" data-option="${index}" ${activeQuiz.revealed ? "disabled" : ""}>${String.fromCharCode(65+index)}. ${escapeHtml(option)}</button>`).join("")}</div>${activeQuiz.revealed ? `<div class="explanation"><strong>${selected === answer ? "Correct." : "Not quite."}</strong> ${escapeHtml(explanation)}</div><button class="btn primary" id="nextQuestion">${activeQuiz.index === questions.length-1 ? "See result" : "Next question"} →</button>` : `<button class="btn primary" id="checkAnswer" ${selected == null ? "disabled" : ""}>Check answer</button>`}</div></div>`;
    $("#exitQuiz").addEventListener("click", () => { activeQuiz = null; renderQuiz(); });
    $$("[data-option]").forEach(button => button.addEventListener("click", () => { activeQuiz.answers[activeQuiz.index] = Number(button.dataset.option); renderQuiz(); }));
    $("#checkAnswer")?.addEventListener("click", () => { activeQuiz.revealed = true; renderQuiz(); });
    $("#nextQuestion")?.addEventListener("click", () => { activeQuiz.index += 1; activeQuiz.revealed = false; renderQuiz(); });
  }

  function renderQuizResult(module, questions) {
    const correct = questions.filter((question,index) => activeQuiz.answers[index] === question[2]).length;
    const percent = Math.round(correct / questions.length * 100);
    state.quizScores[module.id] = Math.max(percent, state.quizScores[module.id] || 0);
    saveState(`Scored ${percent}% in ${module.name}`);
    $("#quizView").innerHTML = `<div class="quiz-stage"><div class="panel quiz-result"><div class="score-ring">${percent}%</div><span class="eyebrow">${escapeHtml(module.name.toUpperCase())}</span><h1>${correct === questions.length ? "Excellent calibration." : correct >= 3 ? "Good foundation." : "Review, then retry."}</h1><p>You answered ${correct} of ${questions.length} correctly. Your best score has been saved in this browser.</p><div class="actions" style="justify-content:center"><button class="btn primary" id="reviewModule">Review lessons</button><button class="btn" id="backToQuizzes">All quizzes</button></div></div></div>`;
    $("#backToQuizzes").addEventListener("click", () => { activeQuiz = null; renderQuiz(); });
    $("#reviewModule").addEventListener("click", () => { activeFilter = module.id; activeQuiz = null; location.hash = "#learn"; });
  }

  function renderRoadmap() {
    $("#roadmapView").innerHTML = `<div class="page-head"><div><span class="eyebrow">THE FULL PROGRAMME</span><h1>Six phases. Six outputs.</h1><p>The order moves from personal agency to external systems, then closes with strategic synthesis.</p></div><button class="btn" id="copyRoadmap">Copy roadmap</button></div><div class="roadmap">${modules.map(module => { const phaseLessons = lessons.filter(lesson => lesson.module === module.id); return `<article class="roadmap-card" data-order="${module.order}" style="--module-color:${module.color}"><span class="eyebrow">DAYS ${phaseLessons[0].id}–${phaseLessons[9].id}</span><h2>${escapeHtml(module.name)}</h2><p>${escapeHtml(module.short)}</p><div class="roadmap-topics">${phaseLessons.map(lesson => `<span>${escapeHtml(lesson.title)}</span>`).join("")}</div><div class="deliverable"><strong>Phase deliverable:</strong> ${escapeHtml(module.outcome)}</div></article>`; }).join("")}</div>`;
    $("#copyRoadmap").addEventListener("click", async () => { const text = modules.map(module => `${module.order}. ${module.name}\n${lessons.filter(lesson => lesson.module === module.id).map(lesson => `- Day ${lesson.id}: ${lesson.title}`).join("\n")}`).join("\n\n"); await navigator.clipboard.writeText(text); toast("Roadmap copied"); });
  }

  function bindSharedActions(root = document) {
    root.querySelectorAll("[data-start-day]").forEach(button => button.addEventListener("click", () => { state.activeDay = Number(button.dataset.startDay); saveState(); location.hash = "#practice"; }));
    root.querySelectorAll("[data-module]").forEach(card => card.addEventListener("click", () => { activeFilter = card.dataset.module; location.hash = "#learn"; }));
    root.querySelectorAll("[data-open-lesson]").forEach(button => button.addEventListener("click", () => openLesson(Number(button.dataset.openLesson))));
    root.querySelectorAll("[data-bookmark]").forEach(button => button.addEventListener("click", event => { event.stopPropagation(); toggleBookmark(Number(button.dataset.bookmark)); }));
  }

  function openLesson(id) {
    const lesson = lessonById(id); const module = moduleById(lesson.module); const complete = state.completed.includes(id);
    $("#lessonModalContent").innerHTML = `<div class="modal-hero" style="--module-color:${module.color}"><span class="lesson-number">DAY ${String(id).padStart(2,"0")} · ${escapeHtml(module.name.toUpperCase())}</span><h2 id="lessonTitle">${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.summary)}</p></div><div class="modal-content"><div class="learning-block"><h3>Real-world lens</h3><p>${escapeHtml(lesson.example)}</p></div><div class="learning-block"><h3>Your practical exercise</h3><p>${escapeHtml(lesson.exercise)}</p></div><div class="learning-block"><h3>Reflection</h3><p>${escapeHtml(lesson.reflection)}</p></div><div class="learning-block caution"><h3>Use with judgment</h3><p>${escapeHtml(lesson.caution)}</p></div><div class="actions" style="margin-top:22px"><button class="btn primary" data-modal-practice="${id}">Open daily workspace</button><button class="btn ${complete ? "" : "success"}" data-modal-complete="${id}">${complete ? "Mark incomplete" : "Mark complete"}</button></div></div>`;
    $("#lessonModal").hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
    $("[data-modal-practice]").addEventListener("click", () => { closeLesson(); state.activeDay = id; saveState(); location.hash = "#practice"; });
    $("[data-modal-complete]").addEventListener("click", () => toggleComplete(id, false));
  }
  function closeLesson() { $("#lessonModal").hidden = true; document.body.style.overflow = ""; }
  function toggleComplete(id, rerenderPractice = false) {
    const isComplete = state.completed.includes(id);
    state.completed = isComplete ? state.completed.filter(item => item !== id) : [...state.completed, id].sort((a,b) => a-b);
    saveState(`${isComplete ? "Reopened" : "Completed"} day ${id}: ${lessonById(id).title}`);
    toast(isComplete ? "Day marked incomplete" : "Day completed — progress saved");
    if (!$("#lessonModal").hidden) openLesson(id);
    if (rerenderPractice) renderPractice(id);
    if (location.hash === "#learn") renderLearn($("#lessonSearch")?.value || "");
  }
  function toggleBookmark(id) {
    state.bookmarks = state.bookmarks.includes(id) ? state.bookmarks.filter(item => item !== id) : [...state.bookmarks, id];
    saveState(); renderLearn($("#lessonSearch")?.value || "");
    toast(state.bookmarks.includes(id) ? "Lesson bookmarked" : "Bookmark removed");
  }

  function toggleTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; $("#timerToggle").textContent = "Resume focus"; return; }
    $("#timerToggle").textContent = "Pause";
    timerInterval = setInterval(() => { timerSeconds -= 1; drawTimer(); if (timerSeconds <= 0) { clearInterval(timerInterval); timerInterval = null; toast("Focus session complete"); } }, 1000);
  }
  function resetTimer() { clearInterval(timerInterval); timerInterval = null; timerSeconds = 3600; drawTimer(); if ($("#timerToggle")) $("#timerToggle").textContent = "Start focus"; }
  function drawTimer() { if ($("#timerDisplay")) $("#timerDisplay").textContent = `${String(Math.floor(timerSeconds/60)).padStart(2,"0")}:${String(timerSeconds%60).padStart(2,"0")}`; }

  function openSearch() { $("#searchModal").hidden = false; document.body.style.overflow = "hidden"; $("#globalSearch").value = ""; renderGlobalResults(""); setTimeout(() => $("#globalSearch").focus(), 20); }
  function closeSearch() { $("#searchModal").hidden = true; document.body.style.overflow = ""; }
  function renderGlobalResults(query) {
    const lower = query.trim().toLowerCase();
    const results = lessons.filter(lesson => !lower || `${lesson.title} ${lesson.summary} ${moduleById(lesson.module).name}`.toLowerCase().includes(lower)).slice(0,10);
    $("#globalSearchResults").innerHTML = results.map(lesson => `<button class="search-result" data-search-id="${lesson.id}"><span>${lesson.id}</span><div><b>${escapeHtml(lesson.title)}</b><small>${escapeHtml(moduleById(lesson.module).name)} · Day ${lesson.id}</small></div></button>`).join("") || '<div class="empty">No matching lesson.</div>';
    $$("[data-search-id]").forEach(button => button.addEventListener("click", () => { closeSearch(); openLesson(Number(button.dataset.searchId)); }));
  }

  function route() {
    const deep = location.hash.match(/^#lesson-(\d+)$/);
    if(deep&&lessons.some(l=>l.id===Number(deep[1]))){location.hash="#learn";setTimeout(()=>openLesson(Number(deep[1])),50);return;}
    const name = (location.hash.replace("#", "") || "dashboard").split("?")[0];
    const valid = ["dashboard","learn","practice","quiz","roadmap"].includes(name) ? name : "dashboard";
    $$("[data-view]").forEach(view => view.hidden = view.dataset.view !== valid);
    $$("[data-route]").forEach(link => link.classList.toggle("active", link.dataset.route === valid));
    const labels = { dashboard:["LEARNING DASHBOARD","Your 60-day journey"], learn:["LESSON LIBRARY","Explore all concepts"], practice:["DAILY PRACTICE","One concept. One output."], quiz:["KNOWLEDGE CHECKS","Test your understanding"], roadmap:["PROGRAMME MAP","See the whole journey"] };
    $("#routeEyebrow").textContent = labels[valid][0]; $("#routeTitle").textContent = labels[valid][1];
    if (valid === "dashboard") renderDashboard();
    if (valid === "learn") renderLearn();
    if (valid === "practice") renderPractice(state.activeDay || nextLesson().id);
    if (valid === "quiz") renderQuiz();
    if (valid === "roadmap") renderRoadmap();
    $("#sidebar").classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function exportProgress() {
    const payload = { exportedAt: new Date().toISOString(), completedLessons: state.completed, bookmarks: state.bookmarks, notes: state.notes, quizScores: state.quizScores, activity: state.activity };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob); const link = document.createElement("a"); link.href = url; link.download = `objective-learning-progress-${new Date().toISOString().slice(0,10)}.json`; link.click(); URL.revokeObjectURL(url); toast("Progress backup exported");
  }

  $("#menuButton").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
  $("#themeToggle").addEventListener("click", () => { state.theme = state.theme === "dark" ? "light" : "dark"; document.documentElement.dataset.theme = state.theme; saveState(); });
  $("#searchButton").addEventListener("click", openSearch);
  $("#globalSearch").addEventListener("input", event => renderGlobalResults(event.target.value));
  $("#searchModal").addEventListener("click", event => { if (event.target === $("#searchModal")) closeSearch(); });
  $("#lessonModal").addEventListener("click", event => { if (event.target === $("#lessonModal")) closeLesson(); });
  $("#modalClose").addEventListener("click", closeLesson);
  $("#exportButton").addEventListener("click", exportProgress);
  window.addEventListener("keydown", event => { if (event.key === "Escape") { if (!$("#searchModal").hidden) closeSearch(); if (!$("#lessonModal").hidden) closeLesson(); } if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") { event.preventDefault(); openSearch(); } });
  window.addEventListener("hashchange", route);
  document.documentElement.dataset.theme = state.theme;
  updateGlobalProgress();
  route();
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("/service-worker.js").catch(() => {}));
})();
