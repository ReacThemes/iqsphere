# Grade 4 International IQ & Olympiad QuizLab

## Website deployment
Upload `index.html` and all root-level `.js` files into the same folder on static hosting (e.g. `public_html/quiz/` on Hostinger). Open the URL. Keep these files together, including `pdf-practice-data.js` and `pdf-practice.js`.

## PDF Practice

Open **PDF Practice** in the navigation for 300 activities in total. There are 120 standard activities (20 per subject) and 180 advanced activities (30 per subject) for Math, English, General Knowledge, Science, Aptitude and Computer. The advanced activities cover every section of the Conquest Class 4 booklet, with multi-step problems and harder versions of the same topics. These are original exercises inspired by the booklet, with PDF page references. Their multiple-choice versions are also added to the main question bank, so they appear in exams, the Study Question Bank and the daily challenge.

Filter by subject and format. Formats include typed answers, multiple choice, true/false, matching, ordering, visual questions with diagrams, two-word crosswords and word searches. Use arrow buttons to reorder items. In a word search, select the first and last letter of a word. Complete the activity and select **Check answer** for the explanation. **Try this activity again** clears that activity's result. Progress is saved in this browser; it does not sync across devices or contribute to the original quiz XP totals. Reset booklet progress affects only PDF Practice.

The exercises follow the booklet's topics rather than reproducing every scanned question or its answer key. Missing source illustrations are replaced by newly drawn diagrams where used. Historical software UI details and questionable printed answers are not copied.

The advanced study pack adds 18 original questions inspired by the Class 4 Conquest booklet, with hints and explanations. It includes multi-step problems, error correction, matching and practical scenarios adapted to the app's multiple-choice format. Find them under their subject and topic in Study Question Bank, using the Challenging difficulty filter.

## Features
- Dashboard for 10, 20, 30, 50 and 60 mark multiple-choice tests, subject selection, timer and mixed difficulty.
- Study Question Bank with free text search, subject / topic / difficulty filters, answers, explanations, bookmark and mastered status.
- Original International IQ practice across 20+ topics (number and letter series, analogies, classification, odd one out, coding-decoding, directions, ordering, calendars, clocks, shape counting, mirrors, spatial reasoning, paper folding, logical deductions, sets, etc.).
- Subject-based Math, English, General Knowledge, Science, Aptitude and Computer questions inspired by the topics in both submitted Class 4 educational booklets. Extended IQ questions are independently authored, not verified reproductions of every booklet picture.
- Timed and untimed exams, grading, answer explanations, retry mistakes, custom question importer and editor.
- Daily challenges with streaks, XP, levels and badges, plus hints, instant answer feedback and adaptive weak-area practice.

## Important limitations
- The site is client-side and works online after uploading, but no server account or shared database is included. Scores, custom questions, bookmarks and mastered progress are stored in the student's browser (`localStorage`). Import/export custom questions with JSON.
- This is a broad text-based Class 4 IQ practice bank, not complete visual transcription of every PDF page. Intricate mirror-image, paper-folding and embedded-figure puzzles need separate illustrated items for exact visual testing.
- Questions are selected from the curated bank plus generated Math/Aptitude problems; questions do not automatically appear from an external AI service or sync between students.
- Review the question content with an educator before using for a formal competition.

## Adding new questions
Open 'Question bank manager' on dashboard. Supply subject, question, four distinct answers and an explanation, or import a JSON array shaped like:

```json
[{"subject":"International IQ","question":"Which word is different: red, blue, yellow, circle?","correct":"circle","options":["circle","red","blue","yellow"],"difficulty":"easy","explanation":"Circle is a shape; the others are colours."}]
```

The built-in question bank is split between the inline subject bank, `iq-bank.js`, the additional reviewed pack in `iq-extra.js`, the Olympiad topic pack in `iq-olympiad-pack.js`, the multiple-choice versions of the PDF Practice activities in `pdf-mcq-data.js` (regenerate with `node tools/make-pdf-mcq.js` after editing the PDF activities), and the Standard 4–5 IQ practice pack in `iq-grade45-data.js`. New questions can include `topic` and `hint` fields; the app validates four distinct options and stores user-added questions in the browser.

For the supplied Bangladesh IQ Olympiad topic list, use **Math** for place value, number words, Roman numerals, factors, fractions, arithmetic, combinations with numbers, clock and calendar calculations, measurement, graphs, area, perimeter and solids. Use **International IQ** for alphabet tests, analogies, classification, ranking, coding-decoding, logical sequences, puzzles, directions, figure series and matrices, hidden or embedded figures, mirror and water images, paper folding, symbol matching and Venn diagrams. **General Knowledge** should remain for factual questions about countries, culture, nature, sports and everyday facts; the supplied sample pages are reasoning and mathematics papers rather than GK.

## Interactive learning features

- **Daily challenge** gives a deterministic 10-question set for the current day. Completing it awards bonus XP and advances the local streak.
- **Practice my weak areas** prioritises questions saved from incorrect answers.
- **Hints and instant feedback** appear while answering an exam question without revealing every answer in advance.
- **XP, levels and badges** are saved in the browser alongside exam history, bookmarks and mastered questions.

## Source basis
Prepared from the 24-page Conquest Class 4 preparation booklet and 44-page Grade 4 worksheet booklet uploaded by the user; the original content includes math, English, GK, science, aptitude, computer and visual reasoning topics.
