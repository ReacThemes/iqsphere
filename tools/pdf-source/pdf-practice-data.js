// Original activities inspired by the six sections of the supplied Conquest booklet.
// Page references are PDF page numbers, not the booklet's printed numbering.
window.PDF_PRACTICE = (() => {
  const out = [];
  const add = (subject, type, topic, prompt, answer, explanation, extra = {}) => {
    out.push({id: 'pdf-' + (out.length + 1), subject, type, topic, prompt, answer,
      explanation, hint: extra.hint || 'Work through the clues one step at a time.', ...extra});
  };
  const fills = {
    Math: [
      ['Time','A train leaves at 08:45 and travels for 95 minutes. Give its arrival time in HH:MM.','10:20','95 minutes is 1 hour 35 minutes.'],
      ['Money','Four pens at 18 taka and three books at 46 taka cost how many taka?','210','4 × 18 + 3 × 46 = 72 + 138 = 210.'],
      ['Operations','Fill the missing number: 720 ÷ 9 = 5 × __.','16','720 ÷ 9 = 80; 80 ÷ 5 = 16.'],
      ['Factors','What is the greatest common factor of 24 and 36?','12','12 divides both numbers and is their greatest common factor.'],
      ['Geometry','A diameter is 18 cm. What is the radius in cm?','9','The radius is half the diameter.'],
      ['Patterns','Find the next term: 6, 13, 20, 27, __.','34','Add 7 each time.'],
      ['Place value','How much does 52,407 increase if its hundreds digit changes from 4 to 9?','500','The hundreds digit increases by 5, adding 500.'],
      ['Fractions','A class has 32 children. Three quarters brought lunch. How many did not?','8','One quarter did not: 32 ÷ 4 = 8.'],
      ['Calendar','A camp starts on a Tuesday and lasts 10 days, counting Tuesday as day 1. On which day does it end?','Thursday','Day 8 is Tuesday; day 10 is Thursday.'],
      ['Measurement','Convert 2 m 35 cm into centimetres.','235','2 metres is 200 centimetres; add 35.'],
      ['Graphs','The chart shows books read. How many more did C read than A?','4','C read 6 books and A read 2: 6 − 2 = 4.', {visual:'bars'}],
      ['Clock reading','Read the clock. Enter the time as H:MM.','3:30','The minute hand points to 6 and the hour hand is halfway between 3 and 4.', {visual:'clock'}]
    ],
    English: [
      ['Past tense','Yesterday she ___ the blue scarf. Use the past tense of choose.','chose','Choose has the irregular past tense chose.'],
      ['Plurals','One diary, three ___.','diaries','Change consonant + y to ies.'],
      ['Comparison','Of the three boxes, this one is the ___. Use heavy.','heaviest','Comparing three uses the superlative: heaviest.'],
      ['Conjunctions','I took an umbrella ___ it was raining. Supply the conjunction giving the reason.','because','Because introduces the reason.'],
      ['Adverbs','She spoke ___. Change gentle into an adverb.','gently','Gentle becomes gently.'],
      ['Collective nouns','A ___ of geese crossed the road. Use the collective noun beginning with g.','gaggle','Gaggle is a collective noun for geese.'],
      ['Contractions','Write the standard contraction of will not.','won’t','Will not contracts to won’t, not willn’t.',{aliases:["won't"]}],
      ['Sentence types','What type of sentence is “Please close the window”?','imperative','It gives a request or instruction.'],
      ['Antonyms','Add a prefix to patient to mean not patient.','impatient','The prefix im- makes impatient.'],
      ['Countable nouns','Which noun is uncountable in ordinary use: chair, rice, pencil?','rice','Rice is usually measured by quantity rather than counted as individual rice.'],
      ['Agreement','Correct the verb: The children has finished. Write only the replacement verb.','have','The plural subject children takes have.'],
      ['Vocabulary','Complete with a synonym of rapid beginning with s: a ___ runner.','swift','Swift means fast or rapid.']
    ],
    'General Knowledge': [
      ['Nature','What organisms build coral reefs? Answer with the word coral or corals.','coral','Reef-building corals produce hard skeletons.',{aliases:['corals']}],
      ['Agriculture','Viticulture is the cultivation of which fruit?','grapes','Viticulture is grape cultivation.'],
      ['Environment','What is the term for clearing forests by cutting down trees?','deforestation','Deforestation removes forest cover.'],
      ['Sports','Which sport is associated with a wicketkeeper?','cricket','The wicketkeeper stands behind the wicket.'],
      ['Sports','Which sport uses the terms check and checkmate?','chess','Check and checkmate describe threats to the king.'],
      ['Arts','A performance with expressive gestures and elaborate costumes called Kathakali is associated with which Indian state?','Kerala','Kathakali is associated with Kerala.'],
      ['Places','The CN Tower is in which country?','Canada','The CN Tower is in Toronto, Canada.'],
      ['Monuments','In which Indian city is Hawa Mahal?','Jaipur','Hawa Mahal is a landmark in Jaipur.'],
      ['Martial arts','Which Japanese martial art uses bamboo swords: judo or kendo?','kendo','Kendo uses bamboo swords and protective armour.'],
      ['Animals','Which is a mammal: penguin, capybara, frog?','capybara','A capybara is a mammal; the others are a bird and an amphibian.'],
      ['Sports','A team scores by putting a ball through an elevated hoop. Name the sport.','basketball','Basketball players score by shooting into a hoop.'],
      ['Navigation','Which instrument helps a traveller identify north?','compass','A magnetic compass helps indicate direction.']
    ],
    Science: [
      ['Body systems','Which organ pumps blood through blood vessels?','heart','The heart pumps blood through the circulatory system.'],
      ['Digestion','Name the process that breaks food into substances the body can absorb.','digestion','Digestion breaks down food for absorption.'],
      ['Teeth','Which teeth mainly grind food: incisors, canines or molars?','molars','Molars have broad surfaces for grinding.'],
      ['Nutrition','Beans and eggs supply a nutrient needed for growth and repair. Name it.','protein','Protein supports growth and tissue repair.',{aliases:['proteins']}],
      ['Simple machines','A ramp used to move a box upward is an inclined ___.','plane','A ramp is an inclined plane.'],
      ['Weather','Water droplets form on the outside of a cold glass. Name the change from water vapour to liquid.','condensation','Water vapour cools and condenses into liquid.'],
      ['Weather','What is frozen dew called?','frost','Frost consists of ice crystals; it is not a liquid drop.'],
      ['Habitats','An animal adapted to living mainly in trees is called ___.','arboreal','Arboreal describes tree-dwelling animals.'],
      ['Electricity','A material that lets electric current pass readily is a ___.','conductor','Conductors allow current to pass readily.'],
      ['Materials','Cotton fibres come from a plant or an animal?','plant','Cotton fibres grow around the seeds of the cotton plant.'],
      ['Diet','An animal that eats both plants and animals is an ___.','omnivore','Omnivores eat both kinds of food.'],
      ['Forces','What force makes a moving toy car slow on a rough surface?','friction','Friction opposes movement between contacting surfaces.']
    ],
    Aptitude: [
      ['Number patterns','Find the next term: 89, 82, 75, 68, __.','61','Subtract 7 each time.'],
      ['Ranking','A child is 8th from the left and 5th from the right. How many children are in the row?','12','8 + 5 − 1 = 12, because the child is counted twice.'],
      ['Letter arrangement','Rearrange TRIFU to name something you can eat.','fruit','The letters can be arranged as FRUIT.'],
      ['Symbol rules','If triangle = 4 and circle = 7, what is triangle + circle + triangle?','15','4 + 7 + 4 = 15.'],
      ['Directions','You face west and make two right quarter-turns. Which direction do you face?','east','West to north to east.'],
      ['Classification','Which is different: cube, cone, square, sphere?','square','Square is two-dimensional; the others are solids.'],
      ['Logical deduction','All tulips are flowers. A plant is a tulip. Must it be a flower? Answer yes or no.','yes','The rule applies to every tulip.'],
      ['Ordering','A is taller than B. C is taller than A. Which letter names the shortest person?','B','The order from tallest is C, A, B.'],
      ['Alternating patterns','Find the missing term: 2, 9, 4, 11, 6, __.','13','Alternating subsequences are 2,4,6 and 9,11,13.'],
      ['Combinations','How many different pairs can be chosen from five people? Count each pair only once.','10','4 + 3 + 2 + 1 = 10 pairs.'],
      ['Shape counting','Count all triangles in this square with one diagonal.','2','The diagonal divides the square into two triangles.',{visual:'diagonal'}],
      ['Mirror images','A vertical mirror stands to the right of this arrow. Which way will the reflected arrow point?','left','Reflection across a vertical line reverses the horizontal direction.',{visual:'arrow'}]
    ],
    Computer: [
      ['Input devices','Which device turns a paper drawing into a digital image?','scanner','A scanner captures a digital image of a physical document.'],
      ['Output devices','Which device produces a paper copy of a document?','printer','A printer produces output on paper.'],
      ['Memory','Which temporary memory usually loses its contents without power? Use its three-letter abbreviation.','RAM','RAM is volatile memory.'],
      ['Hardware','The physical parts of a computer are called ___.','hardware','Hardware means the physical components.'],
      ['Software','Programs and instructions are called ___.','software','Software supplies instructions for the computer.'],
      ['Processing','Which three-letter abbreviation names the central processing unit?','CPU','CPU stands for central processing unit.'],
      ['Files','Which action keeps your latest document changes in a file: close or save?','save','Saving writes changes to storage.'],
      ['Web','A clickable reference that opens another page is a ___.','hyperlink','Hyperlinks connect documents or pages.'],
      ['Drawing tools','Which tool colours a bounded area in a drawing: fill or eraser?','fill','A fill tool applies colour to a bounded area.'],
      ['Keyboard','Which key typically starts a new paragraph in a text document?','Enter','Enter starts a new paragraph in common word processors.'],
      ['Power','Which three-letter device abbreviation means uninterruptible power supply?','UPS','A UPS provides temporary backup power.'],
      ['Document editing','A misspelled word needs changing. Which activity is this: editing or printing?','editing','Editing changes the document content.']
    ]
  };
  const statements = {
    Math: [['Odd and even','The sum of two odd whole numbers is even.',true,'Each odd number leaves one unpaired unit; together those units form a pair.'],['Geometry','A ray has two endpoints.',false,'A ray has one endpoint and extends indefinitely in one direction.'],['Factors','Every multiple of 6 is also a multiple of 3.',true,'6 = 2 × 3.'],['Time','90 minutes is 1 hour 30 minutes.',true,'60 + 30 = 90.']],
    English: [['Plurals','The standard plural of foot is foots.',false,'The plural is feet.'],['Grammar','In “She sings softly”, softly is an adverb.',true,'It describes how she sings.'],['Contractions','The standard contraction of is not is is’nt.',false,'The apostrophe replaces the missing o: isn’t.'],['Comparison','“Tallest” compares one member with a group.',true,'Tallest is a superlative.']],
    'General Knowledge': [['Sports','Judo and kendo are both martial arts.',true,'Both are Japanese martial arts.'],['Nature','A whale shark is a mammal.',false,'Despite its name, a whale shark is a fish.'],['Arts','A monument and a folk dance are the same category of thing.',false,'One is a structure; the other is a performing art.'],['Sports','A referee and a player always have the same role.',false,'A referee enforces rules; a player participates in the contest.']],
    Science: [['Weather','Clouds near the ground are called dew.',false,'Cloud near the ground is fog; dew forms as droplets on surfaces.'],['Nutrition','Carbohydrates are a source of energy.',true,'The body uses carbohydrates as fuel.'],['Materials','Wool comes from cotton plants.',false,'Wool comes from animals such as sheep.'],['Electricity','Plastic is usually a better electrical conductor than copper.',false,'Copper conducts well; common plastics are insulators.']],
    Aptitude: [['Deduction','If all cats are animals, then all animals must be cats.',false,'The larger animal group includes many other kinds.'],['Directions','Two clockwise quarter-turns make a half-turn.',true,'90° + 90° = 180°.'],['Ranking','Swapping two children in a row changes the total number of children.',false,'Their positions change but the count stays the same.'],['Patterns','In 3,6,12,24, each term after the first doubles the previous term.',true,'Each step multiplies by 2.']],
    Computer: [['Devices','A microphone is an output device.',false,'It inputs sound into a computer.'],['Storage','Turning off a monitor always deletes saved files.',false,'The monitor displays output; files remain on storage.'],['Software','A browser and an email service are exactly the same kind of tool.',false,'A browser accesses websites; an email service sends and receives email.'],['Memory','RAM and permanent file storage have different roles.',true,'RAM holds working data; storage retains saved files.']]
  };
  const pairs = {
    Math:[['Radius','Half the diameter'],['Perimeter','Distance around'],['Area','Surface covered']],
    English:[['bring','brought'],['swim','swam'],['stand','stood']],
    'General Knowledge':[['Cricket','Wicket'],['Chess','Checkmate'],['Basketball','Hoop']],
    Science:[['Lever','Seesaw'],['Inclined plane','Ramp'],['Wedge','Splitting tool']],
    Aptitude:[['Quarter-turn','90 degrees'],['Half-turn','180 degrees'],['Full turn','360 degrees']],
    Computer:[['Keyboard','Inputs text'],['Monitor','Displays output'],['Scanner','Digitises paper']]
  };
  const orders = {
    Math:['250','520','2,050','2,500'], English:['The','little','bird','sang','sweetly'],
    'General Knowledge':['Village','District','Country','Continent'], Science:['Seed','Seedling','Mature flowering plant','Fruit with seeds'],
    Aptitude:['2','5','11','23','47'], Computer:['Open the document','Edit the text','Save the changes','Close the document']
  };
  const orderPrompts = {Math:'Order these numbers from smallest to largest.',English:'Build a statement starting with “The”.',
    'General Knowledge':'Order these geographical areas from smallest to largest.',Science:'Order these stages in a flowering plant’s life cycle, starting with a seed.',
    Aptitude:'Order these terms to follow the rule “double and add 1”, starting with 2.',Computer:'Order these steps for changing an existing document safely.'};
  // Each crossword has two crossing answers; intersection positions are checked by tests.
  const words = {
    Math:[['AREA','Surface covered by a shape'],['RAY','One endpoint, extends in one direction'],1,0],
    English:[['VERB','An action or state word'],['READ','Present-tense verb for using a book'],2,0],
    'General Knowledge':[['SPORT','Cricket is a kind of this'],['OPERA','A drama performed through singing'],2,0],
    Science:[['HEART','Organ that pumps blood'],['EAR','Organ used for hearing'],1,0],
    Aptitude:[['PATTERN','A rule in a sequence'],['TURN','A change of direction'],2,0],
    Computer:[['MOUSE','Handheld pointing device'],['SAVE','Keep changes in a file'],3,0]
  };
  const pageMap = {Math:[2,3,4,5],English:[6,7,8,9],'General Knowledge':[10,11,12,13],Science:[14,15,16,17],Aptitude:[18,19,20,21],Computer:[22,23,24]};
  for (const [subject, rows] of Object.entries(fills)) {
    rows.forEach(([topic,prompt,answer,explanation,extra])=>add(subject,extra?.visual?'visual':'fill',topic,prompt,answer,explanation,extra));
    statements[subject].forEach(([topic,prompt,value,explanation])=>add(subject,'truefalse',topic,prompt,value?'True':'False',explanation));
    add(subject,'match','Matching','Match every item to its partner.',pairs[subject].map(p=>p.join(' → ')).join('; '),'Match each item by its meaning or function.',{pairs:pairs[subject]});
    add(subject,'order','Sequencing',orderPrompts[subject],orders[subject].join(' → '),'The correct sequence is '+orders[subject].join(' → ')+'.',{items:orders[subject]});
    const [across,down,col,row]=words[subject];
    add(subject,'crossword','Word puzzles','Complete the two crossing words.',across[0]+' / '+down[0],across[1]+': '+across[0]+'. '+down[1]+': '+down[0]+'.',{across,down,col,row});
    const targets=[across[0],down[0]];
    add(subject,'wordsearch','Word puzzles','Find both words. Select the first and last letter of each word. Words run left to right.',targets.join(', '),'The hidden words are '+targets.join(' and ')+'.',{words:targets});
  }
  out.forEach(q=>{q.pages=pageMap[q.subject];q.difficulty='Challenging';});
  return out;
})();
