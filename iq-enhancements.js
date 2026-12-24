// Interactive learning layer for QuizLab. It uses the existing localStorage
// model so the app remains deployable as two plain static files.
(() => {
  const today = () => new Date().toISOString().slice(0, 10);
  const readProgress = () => ls('quizlab_progress_v4', {
    xp: 0, streak: 0, lastDaily: '', dailyCompleted: '', badges: []
  });
  let progress = readProgress();

  const saveProgress = () => save('quizlab_progress_v4', progress);
  const level = () => Math.floor(progress.xp / 250) + 1;
  const badgeNames = () => progress.badges.length ? progress.badges.join(' • ') : 'Keep practising to unlock badges';
  const hash = value => {
    let result = 0;
    for (let i = 0; i < value.length; i++) result = ((result << 5) - result + value.charCodeAt(i)) | 0;
    return Math.abs(result);
  };

  // Include the extra pack everywhere the original app reads its question bank.
  const originalBankAll = bankAll;
  bankAll = () => [...BANK, ...(window.IQ_BANK || []), ...(window.IQ_EXTRA || []), ...(window.IQ_OLYMPIAD || []), ...(window.IQ_STUDY || []), ...(window.IQ_PDF || []), ...(window.IQ_GRADE45 || []), ...(window.IQ_FIGURES || []), ...(window.IQ_PRACTICE || []), ...custom.filter(valid)];

  const addBadge = (name) => {
    if (!progress.badges.includes(name)) progress.badges.push(name);
  };

  const updateDashboard = () => {
    const panel = $('enhanceProgress');
    if (!panel) return;
    const dailyDone = progress.dailyCompleted === today();
    $('enhanceXp').textContent = `${progress.xp} XP`;
    $('enhanceLevel').textContent = `Level ${level()}`;
    $('enhanceStreak').textContent = `${progress.streak} day${progress.streak === 1 ? '' : 's'}`;
    $('enhanceBadge').textContent = badgeNames();
    $('dailyChallenge').textContent = dailyDone ? '✓ Daily challenge complete' : 'Start today’s challenge →';
    $('dailyChallenge').disabled = dailyDone;
    $('bankCount').textContent = bankAll().length.toLocaleString();
  };

  const originalRefreshHome = refreshHome;
  refreshHome = function enhancedRefreshHome() {
    originalRefreshHome();
    updateDashboard();
  };

  const makeProgressPanel = () => {
    if ($('enhanceProgress')) return;
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const panel = document.createElement('section');
    panel.id = 'enhanceProgress';
    panel.className = 'enhance-panel';
    panel.innerHTML = `
      <div class="enhance-heading"><div><span class="eyebrow">YOUR LEARNING JOURNEY</span><h2>Small practice, big progress.</h2></div><span class="enhance-badge" id="enhanceLevel">Level 1</span></div>
      <div class="enhance-stats"><div><b id="enhanceXp">0 XP</b><small>Experience</small></div><div><b id="enhanceStreak">0 days</b><small>Daily streak</small></div><div><b id="enhanceBadge">Keep practising to unlock badges</b><small>Badges</small></div></div>
      <div class="enhance-actions"><button class="primary" id="dailyChallenge">Start today’s challenge →</button><button class="secondary" id="adaptivePractice">Practice my weak areas</button></div>`;
    hero.after(panel);
    const guide = document.createElement('details');
    guide.className = 'topic-guide';
    guide.innerHTML = '<summary>Olympiad topic guide</summary><p><strong>Math:</strong> place value, number words, Roman numerals, factors, fractions, arithmetic, combinations with numbers, clocks, calendars, measurement, graphs, area, perimeter and solids.</p><p><strong>International IQ:</strong> alphabet, analogy, classification, ranking, coding, sequences, puzzles, directions, figure series and matrices, hidden figures, mirror and water images, paper folding, symbols and Venn diagrams.</p><p><strong>General Knowledge:</strong> factual questions about countries, culture, nature, sports and everyday life.</p>';
    panel.after(guide);
    $('dailyChallenge').onclick = startDaily;
    $('adaptivePractice').onclick = startAdaptive;
  };

  const startDaily = () => {
    const pool = bankAll().filter(valid);
    const date = today();
    const ordered = [...pool].sort((a, b) => hash(`${date}-${a.id}`) - hash(`${date}-${b.id}`));
    current = ordered.slice(0, 10).map(q => ({ ...q, options: shuffleOptions(q) }));
    mode = 'daily';
    begin('Daily challenge');
  };

  const startAdaptive = () => {
    const weak = mistakes.filter(valid);
    const counts = {};
    weak.forEach(q => { counts[q.subject] = (counts[q.subject] || 0) + 1; });
    const priority = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const preferred = priority.length ? priority : SUBJECTS.map(x => x[0]);
    const pool = bankAll().filter(valid).sort((a, b) => preferred.indexOf(a.subject) - preferred.indexOf(b.subject));
    const chosen = [];
    const seen = new Set();
    shuffle(weak).concat(pool).forEach(q => {
      if (chosen.length >= 10 || seen.has(q.id)) return;
      if (preferred.includes(q.subject)) { chosen.push(q); seen.add(q.id); }
    });
    current = chosen.map(q => ({ ...q, options: shuffleOptions(q) }));
    mode = 'adaptive';
    begin('Adaptive practice');
  };

  const originalRenderQ = renderQ;
  renderQ = function enhancedRenderQ() {
    originalRenderQ();
    const q = current[idx];
    if (!q) return;
    let tools = $('smartFeedback');
    if (!tools) {
      tools = document.createElement('div');
      tools.id = 'smartFeedback';
      tools.className = 'smart-feedback';
      $('optionList').after(tools);
    }
    tools.innerHTML = '';
    const hint = document.createElement('button');
    hint.type = 'button';
    hint.className = 'secondary hint-button';
    hint.textContent = '💡 Show hint';
    const hintText = document.createElement('p');
    hintText.className = 'hint-text';
    hintText.hidden = true;
    hintText.textContent = q.hint || 'Break the question into small steps and cross out the choices that cannot be correct.';
    hint.onclick = () => {
      hintText.hidden = !hintText.hidden;
      hint.textContent = hintText.hidden ? '💡 Show hint' : '🙈 Hide hint';
    };
    tools.append(hint, hintText);
    if (answers[idx] !== null) {
      const feedback = document.createElement('div');
      feedback.className = answers[idx] === q.correct ? 'answer-feedback good' : 'answer-feedback bad';
      feedback.textContent = answers[idx] === q.correct
        ? '✓ Correct! Keep going.'
        : `✗ Not quite. The correct answer is ${q.correct}.`;
      tools.append(feedback);
    }
  };

  const originalFinish = finish;
  finish = function enhancedFinish(auto) {
    originalFinish(auto);
    const correct = completed.filter((q, i) => answers[i] === q.correct).length;
    progress.xp += correct * 10 + (mode === 'daily' ? 50 : 10);
    if (mode === 'daily' && progress.dailyCompleted !== today()) {
      progress.dailyCompleted = today();
      const previous = new Date();
      previous.setDate(previous.getDate() - 1);
      const yesterday = previous.toISOString().slice(0, 10);
      progress.streak = progress.lastDaily === yesterday ? progress.streak + 1 : 1;
      progress.lastDaily = today();
      addBadge('Daily learner');
    }
    if (progress.xp >= 250) addBadge('First level');
    if (studied.length >= 10) addBadge('Curious mind');
    if (history.length >= 5) addBadge('Practice champion');
    saveProgress();
    updateDashboard();
    toast(`+${correct * 10 + (mode === 'daily' ? 50 : 10)} XP earned!`);
  };

  const style = document.createElement('style');
  style.textContent = `
    .enhance-panel{margin:18px 0;background:linear-gradient(120deg,#172550,#5144a8);color:#fff;border-radius:20px;padding:22px 25px;box-shadow:0 10px 30px #24315b18}
    .enhance-heading{display:flex;justify-content:space-between;align-items:center;gap:14px}.enhance-heading h2{margin:6px 0 0;font-size:22px}.enhance-heading .eyebrow{color:#d7d2ff}.enhance-badge{background:#ffffff22;border:1px solid #ffffff45;border-radius:30px;padding:9px 14px;font-weight:800;white-space:nowrap}
    .enhance-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:18px 0}.enhance-stats div{background:#ffffff12;border:1px solid #ffffff20;border-radius:12px;padding:12px}.enhance-stats b{display:block;font-size:18px}.enhance-stats small{color:#d8dcff}.enhance-actions{display:flex;gap:9px;flex-wrap:wrap}.enhance-actions .secondary{background:#fff;color:#4c429b;border:0}.smart-feedback{margin-top:15px;padding:13px;border-radius:12px;background:#f6f7fc}.hint-button{font-size:13px}.hint-text{margin:10px 0 0;color:#62718a;font-size:13px;line-height:1.5}.answer-feedback{margin-top:10px;padding:10px;border-radius:9px;font-weight:800;font-size:13px}.answer-feedback.good{background:#eaf8f0;color:#16744e}.answer-feedback.bad{background:#fff0f0;color:#b53d3d}
    .topic-guide{margin:12px 0 18px;background:#fff;border:1px solid #e3e9f3;border-radius:14px;padding:14px 17px;color:#576984}.topic-guide summary{cursor:pointer;font-weight:850;color:#4b3db3}.topic-guide p{font-size:13px;line-height:1.55;margin:10px 0 0}.topic-guide strong{color:#423493}
    @media(max-width:520px){.enhance-stats{grid-template-columns:1fr}.enhance-heading{align-items:flex-start;flex-direction:column}.enhance-badge{white-space:normal}}
  `;
  document.head.append(style);
  makeProgressPanel();
  updateStudyTopics();
  updateDashboard();
})();
