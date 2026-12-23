// Grade 4–5 International IQ practice: original questions in the same style as the Class 4 booklet.
// Each question has four options; the correct answer is placed in a different position each time.
window.IQ_GRADE45 = (() => {
  const out = [];
  let n = 0;
  const q = (subject, topic, question, correct, wrong, explanation, difficulty = 'medium', hint = 'Look for the rule, then test each option.') => {
    n++;
    const slot = (n - 1) % 4;
    const options = [...wrong.slice(0, slot), correct, ...wrong.slice(slot)];
    out.push({
      id: 'iq-g45-' + String(n).padStart(3, '0'),
      subject, topic, question, correct, options, explanation, difficulty, hint,
      source: 'Grade 4–5 IQ practice'
    });
  };
  const I = 'International IQ', M = 'Math', E = 'English';

  // Number and letter series
  q(I, 'Number series', 'What comes next: 2, 4, 8, 16, ?', '32', ['24', '30', '20'], 'Each number doubles.', 'easy');
  q(I, 'Number series', 'What comes next: 3, 6, 11, 18, 27, ?', '38', ['36', '40', '33'], 'The gaps are 3, 5, 7, 9, 11; 27 + 11 = 38.', 'hard', 'Find the gap between each pair.');
  q(I, 'Number series', 'What comes next: 1, 1, 2, 3, 5, 8, ?', '13', ['11', '12', '15'], 'Each number is the sum of the two before it: 5 + 8 = 13.', 'medium', 'Add the last two numbers.');
  q(I, 'Number series', 'What comes next: 100, 90, 81, 73, ?', '66', ['64', '67', '65'], 'The drops are 10, 9, 8, 7; 73 − 7 = 66.', 'hard', 'The drop gets smaller by 1 each time.');
  q(I, 'Letter series', 'What comes next: A, C, E, G, ?', 'I', ['J', 'H', 'K'], 'Move forward two letters each time: G → I.', 'easy');
  q(I, 'Letter series', 'What comes next: Z, X, V, T, ?', 'R', ['S', 'Q', 'P'], 'Move back two letters each time: T → R.', 'easy');
  q(I, 'Number series', 'Which number completes 5, 10, 20, 40, ?', '80', ['60', '70', '45'], 'Each number doubles.', 'easy');
  q(I, 'Number series', 'Which number is missing? 49, 64, 81, ?, 121', '100', ['90', '99', '110'], 'These are square numbers: 7², 8², 9², 10², 11².', 'medium', 'Think about squares of 7, 8, 9 and so on.');
  q(I, 'Number series', 'What comes next: 1, 3, 2, 4, 3, ?', '5', ['4', '6', '2'], 'Two rules alternate: add 2, then subtract 1.', 'hard', 'Look at every other number.');
  q(I, 'Letter series', 'Which letter comes next: A, B, D, E, G, H, ?', 'J', ['I', 'K', 'L'], 'The steps alternate +1, +2: H → J.', 'hard');

  // Analogies
  q(I, 'Analogy', 'Cat is to kitten as dog is to ?', 'Puppy', ['Bark', 'Kennel', 'Calf'], 'A kitten is a young cat, so a puppy is a young dog.', 'easy');
  q(I, 'Analogy', 'Book : Read :: Fork : ?', 'Eat', ['Spoon', 'Plate', 'Cook'], 'We read a book and we use a fork to eat.', 'medium');
  q(I, 'Analogy', 'Eye : See :: Ear : ?', 'Hear', ['Smell', 'Taste', 'Nose'], 'Eyes are used to see, and ears are used to hear.', 'easy');
  q(I, 'Analogy', 'Bird : Nest :: Dog : ?', 'Kennel', ['Bowl', 'Cage', 'Bark'], 'A bird lives in a nest; a dog lives in a kennel.', 'medium');
  q(I, 'Analogy', 'Hot : Cold :: Day : ?', 'Night', ['Sun', 'Morning', 'Evening'], 'Hot and cold are opposites, and so are day and night.', 'easy');
  q(I, 'Analogy', 'Two : Four :: Three : ?', 'Six', ['Five', 'Seven', 'Nine'], 'Each number is doubled: 2 × 2 = 4 and 3 × 2 = 6.', 'medium');
  q(I, 'Analogy', '2 : 6 :: 3 : ?', '9', ['8', '12', '6'], 'Each number is multiplied by 3: 2 × 3 = 6 and 3 × 3 = 9.', 'medium');

  // Odd one out and classification
  q(I, 'Odd one out', 'Which is the odd one out: Triangle, Square, Circle, Apple?', 'Apple', ['Triangle', 'Square', 'Circle'], 'Triangle, square and circle are shapes; apple is a fruit.', 'easy');
  q(I, 'Odd one out', 'Which is the odd one out: 2, 4, 9, 10?', '9', ['2', '4', '10'], 'The others are even numbers; 9 is odd.', 'easy');
  q(I, 'Odd one out', 'Which is the odd one out: Rose, Lily, Tulip, Oak?', 'Oak', ['Rose', 'Lily', 'Tulip'], 'Rose, lily and tulip are flowers; oak is a tree.', 'easy');
  q(I, 'Odd one out', 'Which is the odd one out: Pen, Pencil, Crayon, Table?', 'Table', ['Pen', 'Pencil', 'Crayon'], 'Pen, pencil and crayon are used for drawing or writing; a table is furniture.', 'easy');
  q(I, 'Odd one out', 'Which is the odd one out: 81, 64, 49, 50?', '50', ['81', '64', '49'], '81, 64 and 49 are perfect squares. 50 is not.', 'medium', 'Check which numbers are squares.');
  q(I, 'Odd one out', 'Which word does not belong: Happy, Glad, Joyful, Sad?', 'Sad', ['Happy', 'Glad', 'Joyful'], 'Happy, glad and joyful all mean pleased; sad means the opposite.', 'easy');

  // Directions and positions
  q(I, 'Directions', 'If you face north and turn right, which direction do you face?', 'East', ['West', 'South', 'North'], 'Turning right from north faces east.', 'easy', 'Picture a compass.');
  q(I, 'Directions', 'If you face south and turn left, which direction do you face?', 'East', ['West', 'North', 'South'], 'Turning left from south faces east.', 'medium', 'Picture a compass.');
  q(I, 'Directions', 'Ravi is taller than Sam. Sam is taller than Amit. Who is the shortest?', 'Amit', ['Ravi', 'Sam', 'Cannot tell'], 'Ravi is tallest, then Sam, then Amit.', 'easy');
  q(I, 'Directions', 'Tom is older than Ben. Ben is older than Sam. Who is the youngest?', 'Sam', ['Tom', 'Ben', 'Cannot tell'], 'The order from oldest to youngest is Tom, Ben, Sam.', 'easy');
  q(I, 'Position', 'In a row of 12 students, Meena is 5th from the left. What is her position from the right?', '8th', ['7th', '6th', '9th'], '12 − 5 + 1 = 8.', 'medium', 'Count Meena herself in both directions.');

  // Coding and logic
  q(I, 'Coding', 'If WEEK is coded XFFL (each letter moves forward by one), how is BOOK coded?', 'CPPL', ['CPOL', 'CQPL', 'DPPL'], 'B → C, O → P, O → P, K → L.', 'medium');
  q(I, 'Coding', 'If 1 = A and 2 = B, what letter is 26?', 'Z', ['Y', 'X', 'W'], 'Z is the 26th letter of the alphabet.', 'easy');
  q(I, 'Coding', 'If 5 = 25, 6 = 36 and 7 = ?, what is the value of 7?', '49', ['42', '14', '64'], 'Each number is multiplied by itself: 7 × 7 = 49.', 'medium');
  q(I, 'Coding', 'If CAT is coded 24 (3 + 1 + 20), what is DOG?', '26', ['25', '27', '28'], 'D = 4, O = 15 and G = 7; 4 + 15 + 7 = 26.', 'hard', 'Replace each letter with its position in the alphabet.');
  q(I, 'Logic', 'All roses are flowers. Some flowers are red. Which must be true?', 'All roses are flowers', ['Some roses are red', 'All flowers are roses', 'No roses are flowers'], 'The first sentence says every rose is a flower.', 'medium');
  q(I, 'Logic', 'Which is the largest number you can make with the digits 4, 0, 9 and 2?', '9420', ['9024', '2049', '4290'], 'Put the largest digit first and arrange the rest in descending order.', 'medium');
  q(I, 'Logic', 'Which number is a prime number?', '13', ['9', '15', '21'], 'A prime number has only 1 and itself as factors. 13 is prime.', 'easy');

  // Math reasoning and puzzles
  q(M, 'Operations', 'What is 15 + 27 − 12?', '30', ['32', '28', '40'], '15 + 27 = 42; 42 − 12 = 30.', 'easy');
  q(M, 'Operations', 'What is 9 × 7 − 13?', '50', ['49', '53', '40'], '9 × 7 = 63; 63 − 13 = 50.', 'medium');
  q(M, 'Operations', 'A bus has 42 passengers. 15 get off and 8 get on. How many are on the bus now?', '35', ['33', '45', '37'], '42 − 15 + 8 = 35.', 'easy');
  q(M, 'Operations', 'Ravi has 3 more apples than Sita. Sita has 8. How many apples does Ravi have?', '11', ['5', '24', '8'], '8 + 3 = 11.', 'easy');
  q(M, 'Operations', 'Half of 36 plus 4 is?', '22', ['20', '18', '24'], 'Half of 36 is 18; 18 + 4 = 22.', 'easy');
  q(M, 'Operations', 'Mina reads 4 pages a day. How many pages will she read in 7 days?', '28', ['24', '32', '21'], '4 × 7 = 28.', 'easy');
  q(M, 'Operations', 'Which is the sum of the first 5 even numbers?', '30', ['25', '20', '35'], '2 + 4 + 6 + 8 + 10 = 30.', 'medium');
  q(M, 'Fractions', 'Which is the largest fraction: 3/5, 2/3, 1/2, 4/7?', '2/3', ['3/5', '1/2', '4/7'], '2/3 ≈ 0.67, which is larger than 3/5 = 0.6, 4/7 ≈ 0.57 and 1/2 = 0.5.', 'hard', 'Compare them as decimals.');
  q(M, 'Geometry', 'A rectangle is 8 cm long and 3 cm wide. What is its perimeter?', '22 cm', ['24 cm', '11 cm', '16 cm'], 'Perimeter = 2 × (8 + 3) = 22 cm.', 'easy');
  q(M, 'Geometry', 'How many squares are there in a 2 × 2 grid of small squares?', '5', ['4', '6', '8'], 'There are 4 small squares and 1 large square.', 'medium', 'Count the big square too.');
  q(M, 'Geometry', 'How many edges does a cube have?', '12', ['6', '8', '10'], 'A cube has 12 edges.', 'easy');
  q(M, 'Geometry', 'How many sides does a hexagon have?', '6', ['5', '7', '8'], 'Hexa means six.', 'easy');
  q(M, 'Calendar and time', 'What day is it three days before Friday?', 'Tuesday', ['Monday', 'Wednesday', 'Sunday'], 'Friday → Thursday → Wednesday → Tuesday.', 'medium');
  q(M, 'Calendar and time', 'What time is 1 hour after 11:45?', '12:45', ['12:15', '10:45', '1:15'], 'Adding one hour to 11:45 gives 12:45.', 'easy');
  q(M, 'Calendar and time', 'What day comes after the day after Monday?', 'Wednesday', ['Tuesday', 'Thursday', 'Friday'], 'Monday → Tuesday → Wednesday.', 'easy');
  q(M, 'Puzzles', 'Rahul is 12 years old. His sister is 3 years younger. How old is his sister?', '9', ['15', '8', '10'], '12 − 3 = 9.', 'easy');
  q(M, 'Puzzles', 'A class has 10 boys and 7 girls. How many more boys than girls are there?', '3', ['17', '7', '4'], '10 − 7 = 3.', 'easy');

  // English reasoning
  q(E, 'Synonyms', 'Which word means the same as “joyful”?', 'Happy', ['Angry', 'Tired', 'Hungry'], 'Joyful and happy both describe a feeling of pleasure.', 'easy');
  q(E, 'Antonyms', 'Which word is the opposite of “ancient”?', 'Modern', ['Old', 'Past', 'Early'], 'Ancient means very old; modern means new or current.', 'easy');
  q(E, 'Antonyms', 'Which word is the opposite of “increase”?', 'Decrease', ['Grow', 'Add', 'Raise'], 'Increase means to go up; decrease means to go down.', 'easy');
  q(E, 'Word meaning', 'Which word best completes “The shop was ___ because it had no customers.”?', 'Empty', ['Busy', 'Loud', 'Bright'], 'A shop with no customers would be empty.', 'medium');
  q(E, 'Word meaning', 'Which word rhymes with “cat”?', 'Hat', ['Dog', 'Cup', 'Cow'], 'Cat and hat end with the same sound.', 'easy');
  q(E, 'Word order', 'Which sentence is written correctly?', 'She has a red bag.', ['She a red has bag.', 'Has she red a bag.', 'She bag has red a.'], 'The subject, verb and object are in the correct order.', 'easy');

  return out;
})();
