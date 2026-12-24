// Picture-based Aptitude questions (figure series, odd one out, mirror and rotation, counting).
// Every figure is drawn as SVG here, so no image files are needed. Options are plain text ("Figure 2", "14").
window.IQ_FIGURES = (() => {
  const INK = '#26365a';
  const svg = (inner, size = 120) => `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const cell = (inner, label) => `<figure class="fig-cell">${svg(inner)}${label ? `<figcaption>${label}</figcaption>` : ''}</figure>`;
  const row = cells => `<div class="figrow">${cells.join('')}</div>`;
  const poly = (n, r = 40, rot = -90, cx = 60, cy = 60) => {
    const pts = Array.from({ length: n }, (_, i) => {
      const a = (rot + 360 * i / n) * Math.PI / 180;
      return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    }).join(' ');
    return `<polygon points="${pts}" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  };
  const circle = (r = 38) => `<circle cx="60" cy="60" r="${r}" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const rect = () => `<rect x="20" y="36" width="80" height="48" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  const arrow = (rot = 0) => `<g transform="rotate(${rot} 60 60)"><path d="M22 60 H84 M68 44 L90 60 L68 76" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const L = (mirror = false, rot = 0) => {
    const pts = '30,22 52,22 52,78 92,78 92,98 30,98';
    const t = [];
    if (mirror) t.push('translate(120 0) scale(-1 1)');
    if (rot) t.push(`rotate(${rot} 60 60)`);
    return `<g transform="${t.join(' ')}"><polygon points="${pts}" fill="#fff" stroke="${INK}" stroke-width="3"/></g>`;
  };
  const vflip = () => `<g transform="translate(0 120) scale(1 -1)"><polygon points="30,22 52,22 52,78 92,78 92,98 30,98" fill="#fff" stroke="${INK}" stroke-width="3"/></g>`;
  const quarters = k => {
    const quads = [[20, 20], [60, 20], [60, 60], [20, 60]];
    let s = `<rect x="20" y="20" width="80" height="80" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
    quads.forEach(([x, y], i) => { if (i < k) s += `<rect x="${x}" y="${y}" width="40" height="40" fill="${INK}"/>`; });
    return s;
  };
  const dots = n => Array.from({ length: n }, (_, i) => `<circle cx="${(60 + (i - (n - 1) / 2) * 16).toFixed(1)}" cy="60" r="5" fill="${INK}"/>`).join('');
  const grid = n => {
    const s = 80 / n;
    let g = '';
    for (let i = 0; i <= n; i++) {
      g += `<line x1="${20 + i * s}" y1="20" x2="${20 + i * s}" y2="100" stroke="${INK}" stroke-width="2.5"/>`;
      g += `<line x1="20" y1="${20 + i * s}" x2="100" y2="${20 + i * s}" stroke="${INK}" stroke-width="2.5"/>`;
    }
    return g;
  };
  const triangleSplit = () => `<polygon points="60,16 16,104 104,104" fill="#fff" stroke="${INK}" stroke-width="3"/><line x1="60" y1="16" x2="60" y2="104" stroke="${INK}" stroke-width="3"/>`;
  const stripOf3 = () => `<rect x="14" y="44" width="92" height="32" fill="#fff" stroke="${INK}" stroke-width="3"/><line x1="44.7" y1="44" x2="44.7" y2="76" stroke="${INK}" stroke-width="3"/><line x1="75.3" y1="44" x2="75.3" y2="76" stroke="${INK}" stroke-width="3"/>`;

  const out = [];
  let n = 0;
  // figures: four inner SVG strings for the answer row; correct: 0-based index of the right one.
  const optionRow = (figs, correct) => row(figs.map((f, i) => cell(f, `Figure ${i + 1}`)));
  const make = (topic, question, figureHtml, options, correct, explanation, difficulty, hint) => {
    n++;
    out.push({
      id: 'iq-fig-' + String(n).padStart(3, '0'),
      subject: 'Aptitude', topic, question, correct, options, explanation, difficulty, hint,
      figure: figureHtml,
      source: 'Grade 4–5 IQ practice (picture-based)'
    });
  };
  const figureOptions = (figs, correctIndex) => ({ options: figs.map((_, i) => `Figure ${i + 1}`), correct: `Figure ${correctIndex + 1}` });
  // Series question: given figures, a missing box, then four answer figures.
  const series = (topic, question, given, answerFigs, correctIndex, explanation, difficulty, hint) => {
    const { options, correct } = figureOptions(answerFigs, correctIndex);
    const figure = row([...given.map((f, i) => cell(f, '')), cell('<text x="60" y="75" font-size="48" text-anchor="middle" fill="' + INK + '">?</text>', '')]) + optionRow(answerFigs, correctIndex);
    make(topic, question, figure, options, correct, explanation, difficulty, hint);
  };
  // Odd-one-out question: four figures, one differs.
  const oddOne = (question, figs, correctIndex, explanation, difficulty, hint) => {
    const { options, correct } = figureOptions(figs, correctIndex);
    make('Odd one out', question, optionRow(figs, correctIndex), options, correct, explanation, difficulty, hint);
  };

  // Series
  series('Figure series', 'Which figure comes next in the series?', [poly(3), poly(4), poly(5)].map(p => p), [poly(7), poly(6), poly(8), poly(9)], 1,
    'The shapes gain one side each time: 3, 4, 5, so the next has 6 sides.', 'medium', 'Count the sides of each shape.');
  series('Figure series', 'Which figure comes next in the series?', [poly(4), poly(5), poly(6)], [poly(8), poly(9), poly(7), poly(10)], 2,
    'Sides go 4, 5, 6, so the next shape has 7 sides.', 'medium', 'Count the sides of each shape.');
  series('Figure series', 'Which figure comes next in the series?', [quarters(1), quarters(2), quarters(3)], [quarters(0), quarters(2), quarters(4), quarters(1)], 2,
    'One more quarter is shaded each time, so the next figure has all four quarters shaded.', 'easy', 'Count the shaded quarters.');
  series('Figure series', 'Which figure comes next in the series?', [dots(1), dots(3), dots(5)], [dots(6), dots(8), dots(7), dots(9)], 2,
    'The number of dots goes up by 2 each time: 1, 3, 5, so the next has 7 dots.', 'medium', 'Count the dots.');
  series('Figure series', 'Which figure comes next in the series?', [circle(10), circle(16), circle(22)], [circle(20), circle(24), circle(30), circle(28)], 3,
    'The circle grows by 6 each time, so the next radius is 28.', 'hard', 'Look at how much bigger each circle gets.');
  series('Figure series', 'Which arrow comes next in the series?', [arrow(-90), arrow(0), arrow(90)], [arrow(0), arrow(90), arrow(-90), arrow(180)], 3,
    'The arrow turns a quarter turn clockwise each time: up, right, down, so the next points left.', 'medium', 'Imagine the arrow turning.');

  // Odd one out
  oddOne('Which figure is different from the others?', [poly(3, 40, -90), poly(3, 40, -90), poly(3, 40, 90), poly(3, 40, -90)].map((f, i) => i === 2 ? poly(3, 40, 90) : f), 2,
    'Three triangles point up. The third triangle points down, so it is the odd one out.', 'easy', 'Check which way each triangle points.');
  oddOne('Which figure is different from the others?', [poly(4, 40, -45), rect(), circle(), poly(4, 40, -90)], 2,
    'The square, rectangle and rhombus have straight sides. The circle has none.', 'easy', 'Look at the sides of each figure.');
  oddOne('Which figure has no line of symmetry?', [poly(4, 40, -45), poly(3, 40, -90), circle(), L()], 3,
    'A square, equilateral triangle and circle each look the same when folded in half. The L shape does not.', 'hard', 'Imagine folding each figure in half.');

  // Mirror and rotation
  const mirrorArrowOptions = [arrow(-90), arrow(0), arrow(180), arrow(90)];
  make('Mirror image', 'The first figure is shown at the top. Which figure is its mirror image in a vertical mirror?',
    row([cell(arrow(0), 'First figure')]) + optionRow(mirrorArrowOptions, 2),
    figureOptions(mirrorArrowOptions, 2).options, 'Figure 3',
    'A vertical mirror swaps left and right. The arrow pointing right becomes an arrow pointing left.', 'medium', 'Picture the mirror standing upright.');
  const lOptions = [L(false, 90), L(true), L(false, 0), vflip()];
  make('Mirror image', 'The first figure is shown at the top. Which figure is its mirror image in a vertical mirror?',
    row([cell(L(), 'First figure')]) + optionRow(lOptions, 1),
    figureOptions(lOptions, 1).options, 'Figure 2',
    'A vertical mirror reverses the figure left to right. Turning or flipping it top to bottom gives a different shape.', 'hard', 'Check whether the figure is reversed left to right.');
  const turnOptions = [arrow(-90), arrow(180), arrow(0), arrow(90)];
  make('Rotation', 'The first figure is turned a quarter turn clockwise. Which figure is the result?',
    row([cell(arrow(0), 'First figure')]) + optionRow(turnOptions, 3),
    figureOptions(turnOptions, 3).options, 'Figure 4',
    'A quarter turn clockwise moves a right-pointing arrow to point down.', 'easy', 'Imagine the clock hand moving from 3 to 6.');

  // Counting
  const countItem = (question, figInner, options, correct, explanation, difficulty, hint) =>
    make('Counting', question, row([cell(figInner, '')]), options, correct, explanation, difficulty, hint);
  countItem('How many squares are in the grid?', grid(3), ['9', '12', '14', '16'], '14',
    'There are 9 small squares, 4 squares made of 2 × 2 cells, and 1 large square: 14 in all.', 'medium', 'Count squares of every size.');
  countItem('How many squares are in the grid?', grid(2), ['4', '6', '5', '3'], '5',
    'There are 4 small squares and 1 large square.', 'easy', 'Do not forget the large square.');
  countItem('How many squares are in the grid?', grid(4), ['16', '25', '20', '30'], '30',
    'There are 16 + 9 + 4 + 1 = 30 squares of all sizes.', 'hard', 'Count squares of size 1, 2, 3 and 4 separately.');
  countItem('How many rectangles are in the grid?', grid(2), ['4', '6', '8', '9'], '9',
    'There are 4 small squares, 4 rectangles of two cells, and 1 large square: 9 rectangles in all.', 'hard', 'Rectangles can be made of one or more cells in a row or column.');
  countItem('How many triangles are in the figure?', triangleSplit(), ['2', '3', '4', '5'], '3',
    'The left half, the right half and the whole large triangle make 3 triangles.', 'medium', 'Look for triangles that share the middle line.');
  countItem('How many rectangles are in the figure?', stripOf3(), ['3', '4', '5', '6'], '6',
    'There are 3 single cells, 2 pairs of cells and 1 group of all three: 6 rectangles.', 'hard', 'Count groups of one, two and three cells.');

  // Style for the figure blocks, added once when the file loads.
  const style = document.createElement('style');
  style.textContent = '.qfigure,#qFigure{margin:12px 0}.figrow{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:8px 0}.fig-cell{margin:0;text-align:center}.fig-cell svg{display:block;background:#fbfcff;border:1px solid #dfe4f2;border-radius:12px}.fig-cell figcaption{font-weight:700;margin-top:4px;color:#50627f;font-size:14px}';
  document.head.append(style);

  return out;
})();
