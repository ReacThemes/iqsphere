// Advanced booklet-style activities. Original questions covering every section of the Conquest Class 4 booklet.
window.PDF_BOOKLET = (() => {
  const pages = {Math:[2,3,4,5],English:[6,7,8,9],'General Knowledge':[10,11,12,13],Science:[14,15,16,17],Aptitude:[18,19,20,21],Computer:[22,23,24]};
  const out = [];
  const add = (subject, type, topic, prompt, answer, explanation, hint, extra = {}) => out.push({
    id: 'pdf-booklet-' + String(out.length + 1).padStart(3, '0'), subject, type, topic, prompt, answer, explanation, hint,
    difficulty: 'Advanced', pages: pages[subject], ...extra
  });

  // Maths
  add('Math','fill','Time','A school bell rings at 07:45. Classes run for 4 hours 35 minutes. At what time does the last class end? Use HH:MM.','12:20','07:45 + 4 h 35 min = 12:20.','Add the hours first, then the minutes.');
  add('Math','fill','Money','Ali buys 3 pencils at Tk 12 each and 2 notebooks at Tk 35 each. He pays with Tk 150. How much change does he get, in taka?','44','Pencils cost 36 and notebooks cost 70, so the total is 106. Change: 150 − 106 = 44.','Find the total first, then subtract it from the amount paid.');
  add('Math','choice','Place value','Which number means 3 thousands, 4 hundreds, 9 tens and 2 ones?','3492','3 × 1000 + 4 × 100 + 9 × 10 + 2 = 3492.','Read the digits from thousands down to ones.',{options:['3492','3429','3942','3249']});
  add('Math','fill','Division','Find the missing number: 1536 ÷ 12 = ?','128','12 × 128 = 1536.','Multiply the answer by 12 to check it.');
  add('Math','choice','Fractions','Ruma eats 3/8 of a cake and her brother eats 2/8. What fraction of the cake is left?','3/8','8/8 − 5/8 = 3/8.','Start with the whole cake as 8/8.',{options:['3/8','5/8','1/4','2/8']});
  add('Math','truefalse','Lines','A ray has one endpoint and continues forever in one direction.','True','A ray starts at one point and goes on without end in one direction. A line segment has two endpoints.','Count the endpoints.');
  add('Math','fill','Even and odd','How many even numbers lie between 20 and 40? (Do not count 20 or 40.)','9','The even numbers are 22, 24, 26, 28, 30, 32, 34, 36 and 38: nine numbers.','List them in twos starting at 22.');
  add('Math','match','Measurement','Match each item to the most suitable unit.','','Pencil length is measured in centimetres, rice in kilograms, a bucket’s capacity in litres, and a film’s length in minutes.','Think about what each measurement describes.',{pairs:[['Length of a pencil','centimetres'],['Mass of a bag of rice','kilograms'],['Capacity of a bucket','litres'],['Length of a film','minutes']]});
  add('Math','order','Number order','Arrange these numbers from greatest to least.','4821 → 4812 → 4182 → 4128','Compare the thousands, hundreds, tens and ones in turn.','Start by comparing the hundreds digit.',{items:['4821','4812','4182','4128']});
  add('Math','fill','Perimeter','A rectangle is 9 cm long and 5 cm wide. What is its perimeter in centimetres?','28','Perimeter = 2 × (9 + 5) = 28 cm.','Add the length and width, then double.');

  // English
  add('English','fill','Past tense','Write the past tense of “shake”.','shook','The irregular past tense of shake is shook.','Irregular verbs do not add -ed.',{aliases:['Shook']});
  add('English','choice','Plurals','Which is the correct plural of “half”?','halves','Words ending in -f or -fe often change to -ves: half → halves.','Think about words like knife → knives.',{options:['halves','halfs','half','halfes']});
  add('English','truefalse','Collective nouns','“Bunch” is the correct collective noun for grapes.','True','We say a bunch of grapes.','Think of a group of fruit tied together.');
  add('English','fill','Comparison','Write the superlative form of “happy”.','happiest','Happy ends in -y after a consonant: happy → happier → happiest.','Change the y to i before adding -est.');
  add('English','choice','Short forms','Which is the correct short form of “should not”?','shouldn’t','“Should not” becomes “shouldn’t”.','Keep the o and drop the o in “not”.',{options:['shouldn’t','should’nt','shoudn’t','shouldn’tn’t']});
  add('English','match','Adverbs of manner','Match each adjective with its adverb of manner.','','Most adjectives add -ly, and ones ending in -y change the y to i first.','Change the ending, then add -ly.',{pairs:[['wise','wisely'],['polite','politely'],['fair','fairly'],['noisy','noisily']]});
  add('English','order','Sentence building','Arrange the words to make a sentence.','We go to the library every Saturday','A sentence begins with a capital letter and the subject usually comes first.','Start with the person who does the action.',{items:['We','go','to','the','library','every','Saturday']});
  add('English','truefalse','Conjunctions','“And” is a conjunction because it joins two words or phrases.','True','Conjunctions such as and, but and or join words, phrases or clauses.','Look for a word that connects two parts.');
  add('English','choice','Countable nouns','Which noun is uncountable?','Water','Water is measured in quantities, not counted one by one. We cannot say “two waters”.','Ask yourself whether you can count it one by one.',{options:['Water','Bottle','Pencil','Chair']});
  add('English','fill','Antonyms','Write the antonym of “generous”.','selfish','Generous means giving freely; selfish means caring only about yourself.','Think about someone who keeps everything for themselves.',{aliases:['Selfish','stingy']});

  // General Knowledge
  add('General Knowledge','choice','Places','The Ellora Caves are in which country?','India','The Ellora Caves are rock-cut temples in Maharashtra, India.','Think about the Indian state of Maharashtra.',{options:['India','Nepal','Sri Lanka','Bangladesh']});
  add('General Knowledge','fill','Capitals','Which Indian state has Shimla as its capital?','Himachal Pradesh','Shimla is the capital of Himachal Pradesh.','Shimla is in the Himalayas.',{aliases:['Himachal']});
  add('General Knowledge','match','Monuments','Match each monument to its country.','','The Taj Mahal is in India, the Great Wall in China, the Colosseum in Italy and Petra in Jordan.','Think about where each monument stands.',{pairs:[['Taj Mahal','India'],['Great Wall','China'],['Colosseum','Italy'],['Petra','Jordan']]});
  add('General Knowledge','truefalse','Marine life','Coral is a marine organism that builds reefs.','True','Coral animals build hard skeletons that form reefs.','Reefs are built in warm, shallow seas.');
  add('General Knowledge','fill','Dance','Which classical dance from Kerala tells stories through hand gestures, costumes and make-up?','Kathakali','Kathakali is a classical dance-drama from Kerala.','It is known for its dramatic make-up.',{aliases:['Kathakali dance']});
  add('General Knowledge','choice','Martial arts','Which martial art began in Okinawa, Japan?','Karate','Karate developed in Okinawa, Japan, from local fighting traditions.','It is one of the most popular martial arts worldwide.',{options:['Karate','Judo','Kendo','Sumo']});
  add('General Knowledge','fill','Awards and prizes','Who was the first Indian to win the Nobel Prize in Literature?','Rabindranath Tagore','Rabindranath Tagore won the Nobel Prize in Literature in 1913.','He wrote Gitanjali.',{aliases:['Tagore']});
  add('General Knowledge','match','States and capitals','Match each Indian state to its capital.','','Kerala’s capital is Thiruvananthapuram, Gujarat’s is Gandhinagar, Bihar’s is Patna and Assam’s is Dispur.','Think about which city governs each state.',{pairs:[['Kerala','Thiruvananthapuram'],['Gujarat','Gandhinagar'],['Bihar','Patna'],['Assam','Dispur']]});
  add('General Knowledge','choice','Buildings','The CN Tower is located in which country?','Canada','The CN Tower stands in Toronto, Canada.','It is one of the tallest free-standing structures in the world.',{options:['Canada','United States','China','Taiwan']});
  add('General Knowledge','truefalse','Environment','Deforestation means planting new trees in an area.','False','Deforestation means cutting down trees, so afforestation is the planting of new trees.','Compare the words deforestation and afforestation.');

  // Science
  add('Science','truefalse','Roots','Fibrous roots usually have one thick main root.','False','Fibrous roots form many thin roots of similar size; they do not have one main root.','Compare fibrous roots with a taproot.');
  add('Science','choice','Animal classes','Which animal is a mammal that lays eggs?','Platypus','The platypus is a mammal that lays eggs.','Think about an unusual Australian animal.',{options:['Dog','Cat','Platypus','Cow']});
  add('Science','fill','Nutrients','Which nutrient gives the body most of its energy and is found in rice and bread?','Carbohydrates','Carbohydrates are the body’s main source of quick energy.','Look at the food groups in a meal.',{aliases:['Carbohydrate','Carbs']});
  add('Science','match','Teeth','Match each tooth term to its meaning.','','Incisors cut food, canines tear it, enamel is the hard outer layer, and roots anchor the tooth in the jaw.','Think about each tooth’s job.',{pairs:[['Front teeth for cutting','incisors'],['Pointed teeth for tearing','canines'],['Hard outer layer of a tooth','enamel'],['Part of the tooth in the jaw','root']]});
  add('Science','order','Water cycle','Arrange the steps of the water cycle in order.','evaporation → condensation → precipitation → collection','Water evaporates, forms clouds through condensation, falls as precipitation, and collects in rivers and seas.','Start with the sun heating water.',{items:['evaporation','condensation','precipitation','collection']});
  add('Science','fill','Simple machines','Name the simple machine that is a sloping surface used to raise loads.','Inclined plane','A ramp is an inclined plane.','A slide and a ramp both use this machine.',{aliases:['Ramp']});
  add('Science','truefalse','Electricity','Copper is a good conductor of electricity.','True','Copper allows electric current to pass through it easily.','Copper is used in electric wires.');
  add('Science','choice','Breathing','Which organ helps the body take in oxygen?','Lungs','Lungs take oxygen from the air and release carbon dioxide.','It is in the chest.',{options:['Heart','Lungs','Liver','Stomach']});
  add('Science','fill','Photosynthesis','What is the name of the process by which plants make their own food using sunlight?','Photosynthesis','Plants use sunlight, water and carbon dioxide to make food during photosynthesis.','The word starts with “photo”, meaning light.');
  add('Science','choice','Electrical safety','Which action is safe when repairing an appliance plug?','Switching off the mains before repairing a plug','Electricity must be switched off at the mains before any repair.','Think about how to avoid a shock.',{options:['Touching the appliance with wet hands','Switching off the mains before repairing a plug','Using water on an electrical fire','Leaving wires exposed']});

  // Aptitude
  add('Aptitude','fill','Number series','What comes next in the series: 2, 6, 12, 20, 30, ?','42','The differences are 4, 6, 8, 10 and 12, so the next difference is 12: 30 + 12 = 42.','Find the gap between each pair of numbers.');
  add('Aptitude','choice','Odd one out','Which number does not belong: 9, 16, 25, 30, 49?','30','9, 16, 25 and 49 are perfect squares. 30 is not.','Check which numbers are perfect squares.',{options:['9','16','25','30','49']});
  add('Aptitude','fill','Letter coding','If CAT is coded as DBU (each letter moves forward by one), how is DOG coded?','EPH','D → E, O → P and G → H.','Move each letter forward by one place.');
  add('Aptitude','truefalse','Ranking','If A is taller than B and B is taller than C, then C is the tallest of the three.','False','A is taller than B, and B is taller than C, so A is the tallest and C is the shortest.','Put the three names in order from tallest to shortest.');
  add('Aptitude','choice','Analogy','Pen : Write :: Knife : ?','Cut','A pen is used to write, and a knife is used to cut.','Ask what each object is used for.',{options:['Cut','Sharp','Metal','Kitchen']});
  add('Aptitude','fill','Position in a row','In a row of 25 students, Rahim is 8th from the left. How many students are to his right?','17','25 − 8 = 17 students to his right.','Subtract his position from the total.');
  add('Aptitude','match','Directions','Match each starting direction and turn to the direction faced after the turn.','','Facing North, a left turn faces West and a right turn faces East. Facing South and turning around faces North. Facing West and turning left faces South.','Picture a compass as you turn.',{pairs:[['Facing North, turn left','West'],['Facing North, turn right','East'],['Facing South, turn around','North'],['Facing West, turn left','South']]});
  add('Aptitude','order','Shapes by sides','Arrange these shapes from fewest sides to most sides.','triangle → square → pentagon → hexagon','A triangle has 3 sides, a square 4, a pentagon 5 and a hexagon 6.','Count the sides of each shape.',{items:['triangle','square','pentagon','hexagon']});
  add('Aptitude','truefalse','Mirror images','When a mirror is placed vertically, the left and right of a figure swap, but the top and bottom stay the same.','True','A vertical mirror reverses left and right only.','Imagine standing in front of the mirror.');
  add('Aptitude','fill','Calculation','What is 5² − 7 + 3?','21','5² = 25; 25 − 7 = 18; 18 + 3 = 21.','Work out the square first.');

  // Computer
  add('Computer','choice','LOGO','Which LOGO command turns the turtle to the right?','RT','RT stands for right turn.','It starts with the letter “R”.',{options:['FD','BK','RT','CS']});
  add('Computer','fill','Keyboard shortcut','Which keys save a document in most programs?','Ctrl+S','Ctrl + S is the common shortcut for Save.','It uses the Control key and the letter S.',{aliases:['Ctrl + S','Control+S','Control + S']});
  add('Computer','match','Hardware','Match each device to its type.','','The keyboard is an input device, the monitor an output device, the hard disk stores data and the CPU processes it.','Think about whether each device gives, shows, keeps or processes information.',{pairs:[['Keyboard','Input device'],['Monitor','Output device'],['Hard disk','Storage device'],['CPU','Processing unit']]});
  add('Computer','truefalse','Memory','RAM keeps data permanently, even when the computer is switched off.','False','RAM is temporary memory and loses its data when power is off.','Think about what happens when the computer is turned off.');
  add('Computer','choice','Data sizes','Which unit is the largest?','Gigabyte','A gigabyte is larger than a megabyte, kilobyte or byte.','Each unit is roughly 1000 times larger than the one before.',{options:['Megabyte','Byte','Gigabyte','Kilobyte']});
  add('Computer','order','Data sizes','Arrange these units from smallest to largest.','Bit → Byte → Kilobyte → Megabyte → Gigabyte','A bit is the smallest unit, followed by a byte, then kilobyte, megabyte and gigabyte.','The smallest unit is a single 0 or 1.',{items:['Bit','Byte','Kilobyte','Megabyte','Gigabyte']});
  add('Computer','fill','MS Word','What is the bar at the top of the Word window that shows the document name called?','Title bar','The title bar shows the name of the open document.','It sits above the ribbon.',{aliases:['Title Bar']});
  add('Computer','fill','MS Word 2007','In MS Word 2007, which round button at the top-left opens the file menu?','Office Button','The Office Button opens the file menu.','It is the first button in the top-left corner.',{aliases:['Office button']});
  add('Computer','truefalse','Browsers','Firefox and Safari are web browsers.','True','Both are programs used to open websites.','Think about the programs you use to visit websites.');
  add('Computer','fill','Tux Paint','Which Tux Paint tool fills a closed area with colour?','Fill tool','The Fill tool colours an enclosed area in one click.','Its name describes what it does.',{aliases:['Fill Tool']});

  return out;
})();
