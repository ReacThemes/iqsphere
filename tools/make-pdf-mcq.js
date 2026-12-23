// Converts the PDF-based activities in tools/pdf-source/ into four-option multiple-choice questions for the main bank.
// Usage: node tools/make-pdf-mcq.js   (writes pdf-mcq-data.js in the project root)
// Deterministic: the same inputs always produce the same output.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

for (const f of ['pdf-practice-data.js', 'pdf-advanced-data.js', 'pdf-booklet-data.js']) {
  global.window = global.window || {};
  require(path.join(root, 'tools', 'pdf-source', f));
}
const sources = [...window.PDF_PRACTICE, ...window.PDF_ADVANCED, ...window.PDF_BOOKLET];

// Seeded random so the output is stable between runs.
let seed = 20261223;
const rand = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const pick = (pool, n) => shuffle(pool).slice(0, n);

const bySubject = {};
sources.forEach(q => { (bySubject[q.subject] = bySubject[q.subject] || []).push(q); });
const fillAnswers = subject => [...new Set(sources.filter(q => q.subject === subject && (q.type === 'fill' || q.type === 'visual')).map(q => String(q.answer)))];

const difficultyOf = q => (q.difficulty === 'Advanced' ? 'hard' : 'medium');
const out = [];
let n = 0;
const emit = (src, suffix, question, correct, options, explanation, hint) => {
  const uniq = [...new Set(options.map(o => String(o).trim()))];
  if (uniq.length !== 4 || !uniq.includes(correct)) throw new Error(`Cannot build 4 options for ${src.id}${suffix}`);
  out.push({
    id: `pdf-mcq-${src.id.replace(/^pdf-/, '')}${suffix}`,
    subject: src.subject,
    topic: src.topic,
    question,
    correct,
    options: shuffle(uniq),
    explanation,
    difficulty: difficultyOf(src),
    hint: hint || 'Re-read the booklet-style prompt and check each option.',
    source: 'Conquest booklet practice'
  });
  n++;
};

// Numeric distractors near the correct value; time values shift by minutes.
const numericDistractors = (correct) => {
  if (/^\d{2}:\d{2}$/.test(correct)) {
    const [h, m] = correct.split(':').map(Number);
    const toStr = t => `${String(Math.floor(((t % 1440) + 1440) % 1440 / 60)).padStart(2, '0')}:${String((((t % 60) + 60) % 60)).padStart(2, '0')}`;
    const base = h * 60 + m;
    return [...new Set([15, -15, 30, -30, 60, -60, 45].map(d => toStr(base + d)))].filter(x => x !== correct);
  }
  if (/^-?\d+$/.test(correct)) {
    const v = Number(correct);
    return [1, -1, 2, -2, 3, -3, 5, -5, 10, -10].map(d => String(v + d)).filter(x => x !== correct && Number(x) >= 0);
  }
  return null;
};

for (const q of sources) {
  if (q.type === 'choice') {
    // Keep the correct answer plus three other options, so every question has exactly four choices.
    const wrongOptions = q.options.filter(o => o !== q.answer);
    emit(q, '', q.prompt, q.answer, [q.answer, ...pick(wrongOptions, 3)], q.explanation, q.hint);
  } else if (q.type === 'truefalse') {
    const tf = q.answer;
    emit(q, '', `True or false: ${q.prompt}`, tf, ['True', 'False', 'Only sometimes true', 'Cannot be decided from the information'], q.explanation, q.hint);
  } else if (q.type === 'fill' || q.type === 'visual') {
    const correct = String(q.answer);
    let distractors = numericDistractors(correct);
    if (!distractors || distractors.length < 3) {
      const pool = fillAnswers(q.subject).filter(a => a !== correct && a.toLowerCase() !== correct.toLowerCase() && !/^-?\d+$/.test(a) && !/^\d{2}:\d{2}$/.test(a));
      const sameShape = pool.filter(a => (a.includes('/') === correct.includes('/')) && (a.includes(' ') === correct.includes(' ')));
      distractors = pick(sameShape.length >= 3 ? sameShape : pool, 3);
    }
    if (distractors.length < 3) continue;
    emit(q, '', q.prompt, correct, [correct, ...pick(distractors, 3)], q.explanation, q.hint);
  } else if (q.type === 'match') {
    const rights = q.pairs.map(p => p[1]);
    q.pairs.forEach(([left, right], i) => {
      let others = rights.filter(r => r !== right);
      if (others.length < 3) others = [...others, ...pick(bySubject[q.subject].filter(s => s.type === 'match').flatMap(s => s.pairs.map(p => p[1])).filter(r => r !== right && !others.includes(r)), 3)];
      emit(q, `-${i + 1}`, `${q.prompt} Which one matches “${left}”?`, right, [right, ...pick([...new Set(others)], 3)], `${left} → ${right}. ${q.explanation}`, q.hint);
    });
  } else if (q.type === 'order') {
    const sep = q.answer.includes('→') ? ' → ' : ' ';
    const correct = q.answer;
    const wrong = new Set();
    let guard = 0;
    while (wrong.size < 3 && guard++ < 500) {
      const candidate = shuffle(q.items).join(sep);
      if (candidate !== correct) wrong.add(candidate);
    }
    if (wrong.size < 3) continue;
    emit(q, '', `${q.prompt} Which order is correct?`, correct, [correct, ...wrong], q.explanation, q.hint);
  }
}

const file = `// Generated by tools/make-pdf-mcq.js from the PDF practice activities. Do not edit by hand.
window.IQ_PDF = ${JSON.stringify(out, null, 0).replace(/},\{/g, '},\n{').replace(/^\[/, '[\n').replace(/\]$/, '\n]')};
`;
fs.writeFileSync(path.join(root, 'pdf-mcq-data.js'), file, 'utf8');
console.log(`wrote ${out.length} multiple-choice questions from ${sources.length} activities`);
