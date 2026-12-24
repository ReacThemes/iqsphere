// Builds iq-practice-data.js: random Aptitude questions (computed here, so answers are always correct)
// plus General Knowledge questions written by hand. Usage: node tools/make-iq-practice.js
// Deterministic: the same script always writes the same file.
const fs = require('fs');
const path = require('path');

let seed = 7741;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const int = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));
const shuffle = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const ord = n => { const j = n % 10, k = n % 100; return n + (k >= 11 && k <= 13 ? 'th' : j === 1 ? 'st' : j === 2 ? 'nd' : j === 3 ? 'rd' : 'th'); };

const items = [];
const add = (subject, topic, question, correct, wrong, explanation, difficulty, hint) => {
  const distinctWrong = [...new Set(wrong.map(String))].filter(w => w !== String(correct));
  if (distinctWrong.length < 3) throw new Error(`Not enough distractors: ${question}`);
  const options = shuffle([String(correct), ...distinctWrong.slice(0, 3)]);
  items.push({
    id: `iq-p-${String(items.length + 1).padStart(3, '0')}`,
    subject, topic, question, correct: String(correct), options,
    explanation, difficulty, hint, source: 'IQ practice set'
  });
};

// 1. Arithmetic series
for (let k = 0; k < 8; k++) {
  const a = int(1, 30), d = int(2, 12);
  const t = Array.from({ length: 6 }, (_, i) => a + i * d);
  const next = t[5];
  add('Aptitude', 'Number series', `What comes next: ${t.slice(0, 5).join(', ')}, ?`, next,
    [next + d, next - 1, next + 2, next - d].filter(x => x > 0),
    `Each number goes up by ${d}, so the next is ${t[4]} + ${d} = ${next}.`, 'easy', 'Find the difference between neighbouring numbers.');
}

// 2. Geometric series
for (let k = 0; k < 6; k++) {
  const a = int(1, 4), r = int(2, 3);
  const t = Array.from({ length: 5 }, (_, i) => a * r ** i);
  add('Aptitude', 'Number series', `What comes next: ${t.slice(0, 4).join(', ')}, ?`, t[4],
    [t[4] + r, t[4] - a, t[3] + a, t[4] * 2 - 1],
    `Each number is multiplied by ${r}, so the next is ${t[3]} × ${r} = ${t[4]}.`, 'medium', 'Ask what you multiply each number by.');
}

// 3. Letter coding by shift
for (let k = 0; k < 8; k++) {
  const s = int(1, 3);
  const word = Array.from({ length: 3 }, () => LETTERS[int(0, 20)]).join('');
  const shift = (w, n) => [...w].map(c => LETTERS[LETTERS.indexOf(c) + n]).join('');
  const correct = shift(word, s);
  add('Aptitude', 'Coding', `If every letter is moved forward by ${s} places, what is the code for ${word}?`, correct,
    [shift(word, s + 1), shift(word, s + 2), shift(word, s).slice(0, 2) + LETTERS[(LETTERS.indexOf(word[2]) + s + 2) % 26], s > 1 ? shift(word, s - 1) : shift(word, s + 3)],
    `Each letter moves forward ${s} place(s): ${[...word].map((c, i) => c + ' → ' + correct[i]).join(', ')}.`, 'medium', 'Shift each letter one at a time.');
}

// 4. Odd number out (multiples)
for (let k = 0; k < 6; k++) {
  const m = int(3, 9);
  const multiples = [...new Set(Array.from({ length: 12 }, () => m * int(2, 12)))].slice(0, 3);
  if (multiples.length < 3) { k--; continue; }
  let odd;
  do { odd = int(10, 90); } while (odd % m === 0);
  const opts = shuffle([...multiples, odd]);
  add('Aptitude', 'Odd one out', `Which number is NOT a multiple of ${m}?`, odd, multiples,
    `${multiples.join(', ')} are all multiples of ${m}; ${odd} is not.`, 'easy', `Divide each number by ${m}.`);
}

// 5. Clock angles
for (let k = 0; k < 8; k++) {
  const h = int(1, 11), m = [0, 15, 30, 45][int(0, 3)];
  let angle = Math.abs(30 * h - 5.5 * m);
  if (angle > 180) angle = 360 - angle;
  if (angle === 0) continue;
  add('Aptitude', 'Clock', `What is the smaller angle between the hour and minute hands at ${h}:${String(m).padStart(2, '0')}?`, `${angle}°`,
    [angle + 30, angle - 15, angle + 15, angle - 30, angle + 45, angle - 45].filter(x => x > 0 && x <= 180).map(x => `${x}°`),
    `The hour hand moves 30° per hour and the minute hand 6° per minute, so the angle is ${angle}°.`, 'hard', 'The hour hand moves 0.5° per minute.');
}

// 6. Ages
for (let k = 0; k < 8; k++) {
  const b = int(5, 20), d = int(2, 8), A = b + d, S = A + b;
  add('Aptitude', 'Age puzzles', `A is ${d} years older than B. Together they are ${S} years old. How old is A?`, A,
    [b, A + 2, A - 1],
    `If B is x years old, A is x + ${d}, so 2x + ${d} = ${S}; x = ${b} and A = ${A}.`, 'medium', 'Subtract the age difference from the total first.');
}

// 7. Position in a line
for (let k = 0; k < 8; k++) {
  const N = int(10, 30), p = int(2, N - 1);
  const fromBack = N - p + 1;
  add('Aptitude', 'Position', `In a line of ${N} children, Asha is ${ord(p)} from the front. What is her position from the back?`, ord(fromBack),
    [ord(p), ord(N - p), ord(fromBack + 2)],
    `Counting from the back: ${N} − ${p} + 1 = ${fromBack}.`, 'easy', 'Count Asha herself in both directions.');
}

// 8. Averages
for (let k = 0; k < 6; k++) {
  const n = int(3, 5);
  const nums = Array.from({ length: n }, () => int(10, 40));
  const total = nums.reduce((x, y) => x + y, 0);
  if (total % n !== 0) { nums[0] += n - (total % n); }
  const sum = nums.reduce((x, y) => x + y, 0), avg = sum / n;
  add('Aptitude', 'Averages', `What is the average of ${nums.join(', ')}?`, avg,
    [avg + 1, avg - 2, avg + 3],
    `The total is ${sum} and there are ${n} numbers: ${sum} ÷ ${n} = ${avg}.`, 'medium', 'Add the numbers, then divide by how many there are.');
}

// 9. Days of the week
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
for (let k = 0; k < 8; k++) {
  const t = int(0, 6), n = int(2, 20);
  const day = DAYS[(t + n) % 7];
  add('Aptitude', 'Calendar', `Today is ${DAYS[t]}. What day will it be in ${n} days?`, day,
    DAYS.filter(x => x !== day).slice(0, 3),
    `${n} days is ${Math.floor(n / 7)} full week${Math.floor(n / 7) === 1 ? '' : 's'} plus ${n % 7} day${n % 7 === 1 ? '' : 's'}; counting ${n % 7} days from ${DAYS[t]} gives ${day}.`, 'medium', 'Ignore full weeks of 7 days.');
}

// General Knowledge (written by hand; facts are well established)
const gk = [
  ['Capitals', 'What is the capital of Japan?', 'Tokyo', ['Kyoto', 'Osaka', 'Seoul'], 'Tokyo has been Japan’s capital since 1868.', 'easy'],
  ['Capitals', 'What is the capital of Canada?', 'Ottawa', ['Toronto', 'Montreal', 'Vancouver'], 'Ottawa is Canada’s capital city, though Toronto is the largest city.', 'medium'],
  ['Capitals', 'What is the capital of Australia?', 'Canberra', ['Sydney', 'Melbourne', 'Perth'], 'Canberra was chosen as a compromise between Sydney and Melbourne.', 'medium'],
  ['Geography', 'Which is the largest ocean in the world?', 'Pacific Ocean', ['Atlantic Ocean', 'Indian Ocean', 'Arctic Ocean'], 'The Pacific covers more area than all the land on Earth combined.', 'easy'],
  ['Geography', 'Which is the longest river in Africa?', 'Nile', ['Congo', 'Niger', 'Zambezi'], 'The Nile flows north through northeast Africa into the Mediterranean.', 'medium'],
  ['Geography', 'Which is the largest island in the world?', 'Greenland', ['Madagascar', 'Borneo', 'Baffin Island'], 'Greenland is an autonomous territory of Denmark.', 'medium'],
  ['Geography', 'Which is the smallest country in the world by area?', 'Vatican City', ['Monaco', 'San Marino', 'Liechtenstein'], 'Vatican City is an independent state inside Rome.', 'medium'],
  ['Geography', 'Which desert is the largest hot desert in the world?', 'Sahara', ['Gobi', 'Kalahari', 'Arabian'], 'The Sahara covers much of North Africa.', 'easy'],
  ['Currency', 'What is the currency of Japan?', 'Yen', ['Won', 'Yuan', 'Ringgit'], 'The yen is also used as the symbol ¥.', 'easy'],
  ['Bangladesh', 'What is the national flower of Bangladesh?', 'Water lily (Shapla)', ['Rose', 'Jasmine', 'Lotus of India'], 'The Shapla is a water lily that grows in ponds and wetlands.', 'easy'],
  ['Bangladesh', 'What is the national bird of Bangladesh?', 'Magpie robin (Doel)', ['Peacock', 'Parrot', 'Myna'], 'The Doel is a black-and-white songbird known for its song.', 'medium'],
  ['Bangladesh', 'Who wrote the national anthem of Bangladesh?', 'Rabindranath Tagore', ['Kazi Nazrul Islam', 'Jibanananda Das', 'Michael Madhusudan Dutt'], 'Amar Sonar Bangla was written by Rabindranath Tagore.', 'medium'],
  ['Bangladesh', 'Who is known as Bangabandhu?', 'Sheikh Mujibur Rahman', ['Ziaur Rahman', 'A. K. Fazlul Huq', 'Khwaja Nazimuddin'], 'Bangabandhu means Friend of Bengal, a title given to Sheikh Mujibur Rahman.', 'medium'],
  ['Science', 'Which planet is known as the Red Planet?', 'Mars', ['Venus', 'Jupiter', 'Mercury'], 'Iron oxide on its surface gives Mars its red colour.', 'easy'],
  ['Science', 'Which planet has the most prominent ring system?', 'Saturn', ['Jupiter', 'Neptune', 'Uranus'], 'Saturn’s rings are made mostly of ice and rock.', 'easy'],
  ['Science', 'Which gas do plants take in for photosynthesis?', 'Carbon dioxide', ['Oxygen', 'Nitrogen', 'Hydrogen'], 'Plants take in carbon dioxide and release oxygen.', 'easy'],
  ['Science', 'How many bones does an adult human have?', '206', ['187', '212', '300'], 'Babies are born with more than 270 bones that fuse as they grow.', 'medium'],
  ['Science', 'Which organ pumps blood around the body?', 'Heart', ['Lungs', 'Liver', 'Kidney'], 'The heart pushes blood through the arteries and veins.', 'easy'],
  ['Science', 'Which metal is liquid at room temperature?', 'Mercury', ['Lead', 'Iron', 'Aluminium'], 'Mercury is the only metal that is liquid at normal room temperature.', 'medium'],
  ['Science', 'What is the chemical symbol for gold?', 'Au', ['Ag', 'Gd', 'Go'], 'Au comes from the Latin word aurum.', 'medium'],
  ['Science', 'What is the hardest natural substance?', 'Diamond', ['Quartz', 'Granite', 'Steel'], 'Diamond is the hardest naturally occurring material.', 'easy'],
  ['Animals', 'Which is the fastest land animal?', 'Cheetah', ['Lion', 'Horse', 'Greyhound'], 'A cheetah can reach speeds of over 100 km per hour in short bursts.', 'easy'],
  ['Animals', 'Which is the largest animal in the world?', 'Blue whale', ['African elephant', 'Giant squid', 'Whale shark'], 'Blue whales can be longer than 25 metres.', 'easy'],
  ['Animals', 'Which is the largest bird in the world?', 'Ostrich', ['Eagle', 'Vulture', 'Stork'], 'Ostriches are the largest birds; they cannot fly and run instead.', 'medium'],
  ['Animals', 'Which mammal is the only one that can truly fly?', 'Bat', ['Flying squirrel', 'Sugar glider', 'Colugo'], 'Flying squirrels and colugos glide but cannot sustain flight.', 'medium'],
  ['Body', 'Which organ filters waste from the blood?', 'Kidney', ['Stomach', 'Spleen', 'Pancreas'], 'The kidneys remove waste and extra water from the blood to make urine.', 'medium'],
  ['Body', 'Which gas makes up most of the air we breathe?', 'Nitrogen', ['Oxygen', 'Carbon dioxide', 'Argon'], 'Nitrogen makes up about 78% of the air.', 'medium'],
  ['History', 'Who invented the telephone?', 'Alexander Graham Bell', ['Thomas Edison', 'Nikola Tesla', 'Guglielmo Marconi'], 'Bell was granted a patent for the telephone in 1876.', 'easy'],
  ['History', 'Who discovered penicillin?', 'Alexander Fleming', ['Louis Pasteur', 'Marie Curie', 'Joseph Lister'], 'Fleming noticed mould killing bacteria in 1928.', 'medium'],
  ['History', 'Who painted the Mona Lisa?', 'Leonardo da Vinci', ['Michelangelo', 'Raphael', 'Rembrandt'], 'The Mona Lisa is displayed in the Louvre in Paris.', 'easy'],
  ['Culture', 'Which festival is known as the festival of lights in India?', 'Diwali', ['Holi', 'Eid', 'Pongal'], 'Diwali is celebrated with lamps, sweets and fireworks.', 'easy'],
  ['Culture', 'How many rings are on the Olympic flag?', 'Five', ['Four', 'Six', 'Seven'], 'The five rings represent the five inhabited continents.', 'easy'],
  ['Sports', 'How often is the FIFA World Cup held?', 'Every 4 years', ['Every 2 years', 'Every 3 years', 'Every 5 years'], 'The men’s World Cup has been held every four years since 1930, apart from 1942 and 1946.', 'medium'],
  ['Sports', 'How many players from one team are on the field in cricket?', '11', ['9', '10', '12'], 'A cricket team fields eleven players at a time.', 'easy'],
  ['Sports', 'Which sport is played with a shuttlecock?', 'Badminton', ['Squash', 'Table tennis', 'Volleyball'], 'The shuttlecock is hit over a net with a racket.', 'easy'],
  ['Environment', 'What is the date of World Environment Day?', '5 June', ['22 April', '1 May', '14 February'], 'The United Nations marks World Environment Day on 5 June each year.', 'hard'],
  ['Environment', 'Which instrument measures earthquakes?', 'Seismograph', ['Barometer', 'Thermometer', 'Anemometer'], 'A seismograph records the ground movement during an earthquake.', 'medium'],
  ['Geography', 'Which country is home to the Great Barrier Reef?', 'Australia', ['Indonesia', 'Brazil', 'Mexico'], 'The reef lies off the northeast coast of Australia.', 'easy'],
  ['Geography', 'Which continent has the most countries?', 'Africa', ['Asia', 'Europe', 'South America'], 'Africa has 54 recognised countries.', 'medium'],
];
gk.forEach(([topic, question, correct, wrong, explanation, difficulty]) =>
  add('General Knowledge', topic, question, correct, wrong, explanation, difficulty, 'Think about what you know about this topic.'));

const file = `// Generated by tools/make-iq-practice.js. Random Aptitude and General Knowledge practice. Do not edit by hand.
window.IQ_PRACTICE = ${JSON.stringify(items, null, 0).replace(/},\{/g, '},\n{').replace(/^\[/, '[\n').replace(/\]$/, '\n]')};
`;
fs.writeFileSync(path.join(__dirname, '..', 'iq-practice-data.js'), file, 'utf8');
const by = {};
items.forEach(i => { by[i.subject] = (by[i.subject] || 0) + 1; });
console.log('wrote', items.length, by);
