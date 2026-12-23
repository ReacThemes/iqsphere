(() => {
  const data = [...(window.PDF_PRACTICE||[]), ...(window.PDF_ADVANCED||[]), ...(window.PDF_BOOKLET||[])];
  const types = {fill:'Fill in the blank',choice:'Multiple choice',truefalse:'True / false',match:'Matching',order:'Ordering',visual:'Visual question',crossword:'Crossword',wordsearch:'Word search'};
  const el = (tag, text, cls) => { const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(cls)n.className=cls; return n; };
  const button = (text, action) => {const b=el('button',text,'secondary');b.type='button';b.onclick=action;return b;};
  const normalize = s => String(s).trim().toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g,' ');
  let stored;
  try { stored=JSON.parse(localStorage.getItem('quizlab_pdf_v1'))||{}; } catch {stored={};}
  let records = stored && typeof stored==='object' && !Array.isArray(stored) ? stored : {};
  const drafts = new Map();
  let position=0, shown=data, currentQuestion;
  const section=el('section',undefined,'panel hidden');section.id='pdfPractice';
  document.querySelector('.footer').before(section);
  const nav=button('📖 PDF Practice',()=>{
    if(!$('exam').classList.contains('hidden')) {
      if(!confirm('Leave the current quiz? Its unfinished answers will not be saved.'))return;
      stopClock();
    }
    show('pdfPractice');render();
  });nav.id='navPdf';nav.classList.add('navbtn');document.querySelector('.mainnav').append(nav);
  const originalShow=show;
  show=function(page){originalShow(page);section.classList.toggle('hidden',page!=='pdfPractice');nav.classList.toggle('active',page==='pdfPractice');};
  section.append(el('h1','Booklet challenge lab'),el('p',`${data.length} original activities inspired by the six subjects in your Class 4 booklet, including advanced practice. Choose a subject and question format.`,'sub'));
  const filters=el('div',undefined,'two'); section.append(filters);
  const select=(name,values)=>{const label=el('label',name,'study-field');const s=el('select',undefined,'control');s.append(new Option('All '+name.toLowerCase(),'all'));values.forEach(([key,value])=>s.append(new Option(value,key)));label.append(s);filters.append(label);return s;};
  const subject=select('Subjects',[...new Set(data.map(q=>q.subject))].map(s=>[s,s]));subject.id='pdfSubject';
  const format=select('Formats',Object.entries(types));format.id='pdfFormat';
  const status=el('p',undefined,'note');status.id='pdfStatus';section.append(status);
  const card=el('article',undefined,'pdf-card');section.append(card);
  const navigation=el('div',undefined,'pdf-actions');
  const prev=button('← Previous',()=>{position--;render();});prev.id='pdfPrev';
  const next=button('Next →',()=>{position++;render();});next.id='pdfNext';
  const counter=el('span');navigation.append(prev,counter,next);section.append(navigation);
  const reset=button('Reset booklet progress',()=>{if(confirm('Reset answers and progress for PDF Practice only?')){records={};drafts.clear();persist();render();}});section.append(reset);
  const persist=()=>{try{localStorage.setItem('quizlab_pdf_v1',JSON.stringify(records));return true;}catch{return false;}};
  [subject,format].forEach(s=>s.onchange=()=>{position=0;shown=data.filter(q=>(subject.value==='all'||q.subject===subject.value)&&(format.value==='all'||q.type===format.value));render();});
  function visual(kind){
    const frame=el('div',undefined,'pdf-visual');
    const drawings={
      bars:'<text x="15" y="20">Books read</text><text x="15" y="58">A</text><rect x="45" y="38" width="60" height="28"/><text x="115" y="58">2</text><text x="15" y="103">B</text><rect x="45" y="83" width="120" height="28"/><text x="175" y="103">4</text><text x="15" y="148">C</text><rect x="45" y="128" width="180" height="28"/><text x="235" y="148">6</text>',
      clock:'<circle cx="140" cy="90" r="70" fill="white" stroke="#26365a"/><text x="130" y="38">12</text><text x="194" y="96">3</text><text x="136" y="153">6</text><text x="77" y="96">9</text><path d="M140 90 L140 143 M140 90 L181 101" stroke="#26365a" stroke-width="5"/><circle cx="140" cy="90" r="5"/>',
      diagonal:'<path d="M70 20 H210 V160 H70 Z M70 160 L210 20" fill="none" stroke="#26365a" stroke-width="4"/>',
      arrow:'<path d="M35 90 H170 M130 50 L170 90 L130 130" fill="none" stroke="#26365a" stroke-width="7"/><path d="M220 15 V160" stroke="#777" stroke-width="4" stroke-dasharray="6 4"/><text x="190" y="177">Mirror</text>'
    };
    // Only fixed, locally authored geometry is inserted as SVG markup. Unknown kinds show the written prompt only.
    if(!drawings[kind])return null;
    frame.innerHTML='<svg viewBox="0 0 300 190" role="img" aria-label="'+({bars:'Bar chart: A 2 books, B 4 books, C 6 books',clock:'Clock with minute hand at 6, hour hand halfway between 3 and 4',diagonal:'Square with a single diagonal from bottom left to top right',arrow:'Right-pointing arrow with a vertical mirror to its right'}[kind])+'">'+drawings[kind]+'</svg>';
    return frame;
  }
  function render(){
    card.replaceChildren();prev.disabled=position===0;next.disabled=position>=shown.length-1;
    const done=data.filter(q=>records[q.id]?.checked).length, correct=data.filter(q=>records[q.id]?.correct).length;
    status.textContent=`${done} / ${data.length} activities checked • ${correct} correct • Saved on this browser`;
    counter.textContent=shown.length?`${position+1} / ${shown.length}`:'0 activities';
    if(!shown.length){card.append(el('p','No activities match these filters.'));return;}
    const q=currentQuestion=shown[position], record=records[q.id];
    let draft=drafts.get(q.id);
    if(!draft){draft=record?.draft || {text:'',parts:[],order:shuffle(q.items||[]),found:[],cells:{}};drafts.set(q.id,draft);}
    card.append(el('p',`${q.subject} • ${q.topic} • ${types[q.type]}`,'eyebrow'),el('h2',q.prompt));
    if(q.visual&&visual(q.visual))card.append(visual(q.visual));
    const controls=el('fieldset');controls.disabled=!!record?.checked;controls.append(el('legend','Your answer'));card.append(controls);
    let readAnswer;
    if(q.type==='fill'||q.type==='visual'){
      const input=el('input',undefined,'control');input.id='pdfAnswer';input.setAttribute('aria-label','Your answer');input.autocomplete='off';input.value=draft.text;input.oninput=()=>{draft.text=input.value;};controls.append(input);
      readAnswer=()=>({complete:!!draft.text.trim(),correct:[q.answer,...q.aliases||[]].some(a=>normalize(a)===normalize(draft.text)),text:draft.text});
    } else if(q.type==='choice'){
      q.options.forEach(option=>{const label=el('label',option,'pdf-radio');const radio=el('input');radio.type='radio';radio.name='pdfChoice';radio.value=option;radio.checked=draft.text===option;radio.onchange=()=>{draft.text=option;};label.prepend(radio);controls.append(label);});
      readAnswer=()=>({complete:!!draft.text,correct:draft.text===q.answer,text:draft.text});
    } else if(q.type==='truefalse'){
      ['True','False'].forEach(value=>{const label=el('label',value,'pdf-radio');const radio=el('input');radio.type='radio';radio.name='pdfBoolean';radio.value=value;radio.checked=draft.text===value;radio.onchange=()=>{draft.text=value;};label.prepend(radio);controls.append(label);});
      readAnswer=()=>({complete:!!draft.text,correct:draft.text===q.answer,text:draft.text});
    } else if(q.type==='match'){
      const choices=[...q.pairs.map(p=>p[1])].sort();
      q.pairs.forEach(([left],i)=>{const label=el('label',left,'pdf-match');const s=el('select',undefined,'control');s.append(new Option('Choose a match',''));choices.forEach(c=>s.append(new Option(c,c)));s.value=draft.parts[i]||'';s.onchange=()=>{draft.parts[i]=s.value;};label.append(s);controls.append(label);});
      readAnswer=()=>({complete:q.pairs.every((_,i)=>draft.parts[i]),correct:q.pairs.every((p,i)=>p[1]===draft.parts[i]),text:q.pairs.map((p,i)=>p[0]+' → '+draft.parts[i]).join('; ')});
    } else if(q.type==='order'){
      controls.append(el('p','Use the arrows to move each item. Keyboard and touch both work.','muted'));
      draft.order.forEach((item,i)=>{const row=el('div',undefined,'pdf-order');row.append(el('span',item));for(const [label,offset] of [['↑',-1],['↓',1]]){const b=button(label,()=>{[draft.order[i],draft.order[i+offset]]=[draft.order[i+offset],draft.order[i]];render();});b.setAttribute('aria-label',`Move ${item} ${offset<0?'up':'down'}`);b.disabled=i+offset<0||i+offset>=draft.order.length;row.append(b);}controls.append(row);});
      readAnswer=()=>({complete:true,correct:draft.order.every((v,i)=>v===q.items[i]),text:draft.order.join(' → ')});
    } else if(q.type==='crossword'){
      const cells={};
      [...q.across[0]].forEach((letter,i)=>{cells[`${q.row},${i}`]=letter;});
      [...q.down[0]].forEach((letter,i)=>{cells[`${i},${q.col}`]=letter;});
      const grid=el('div',undefined,'pdf-crossword');grid.style.gridTemplateColumns=`repeat(${q.across[0].length}, 36px)`;
      for(let r=0;r<q.down[0].length;r++)for(let c=0;c<q.across[0].length;c++){
        const key=`${r},${c}`;
        if(!cells[key]){grid.append(el('span',undefined,'pdf-block'));continue;}
        const input=el('input');input.maxLength=1;input.autocomplete='off';input.setAttribute('aria-label',`Row ${r+1}, column ${c+1}`);input.value=draft.cells[key]||'';input.oninput=()=>{input.value=input.value.toUpperCase().replace(/[^A-Z]/g,'');draft.cells[key]=input.value;};grid.append(input);
      }
      controls.append(el('p',`Across (row ${q.row+1}): ${q.across[1]} (${q.across[0].length} letters)`),el('p',`Down (column ${q.col+1}): ${q.down[1]} (${q.down[0].length} letters)`),grid);
      readAnswer=()=>({complete:Object.keys(cells).every(k=>draft.cells[k]),correct:Object.entries(cells).every(([k,v])=>draft.cells[k]===v),text:q.across[0].split('').map((_,i)=>draft.cells[`${q.row},${i}`]||'_').join('')+' / '+q.down[0].split('').map((_,i)=>draft.cells[`${i},${q.col}`]||'_').join('')});
    } else if(q.type==='wordsearch'){
      const width=10,height=5;
      const letters=Array.from({length:height},(_,r)=>Array.from({length:width},(_,c)=>'XQZVJK'[ (r*3+c*5)%6 ]));
      q.words.forEach((word,i)=>[...word].forEach((l,j)=>{letters[1+i*2][1+j]=l;}));
      controls.append(el('p','Find: '+q.words.join(', ')));
      const grid=el('div',undefined,'pdf-wordsearch');
      letters.forEach((row,r)=>row.forEach((letter,c)=>{
        const selected=draft.start?.[0]===r&&draft.start?.[1]===c;
        const found=q.words.some((word,i)=>draft.found.includes(word)&&r===1+i*2&&c>=1&&c<=word.length);
        const b=button(letter,()=>{
          if(!draft.start){draft.start=[r,c];render();return;}
          const [sr,sc]=draft.start;draft.start=null;
          const word=sr===r?letters[r].slice(Math.min(sc,c),Math.max(sc,c)+1).join(''):'';
          if(q.words.includes(word)&&!draft.found.includes(word))draft.found.push(word);
          render();
        });b.classList.toggle('pdf-selected',selected);b.classList.toggle('pdf-found',found);b.setAttribute('aria-label',`${letter}, row ${r+1}, column ${c+1}`);grid.append(b);
      }));
      controls.append(grid,el('p',`Found ${draft.found.length} / ${q.words.length}`));
      readAnswer=()=>({complete:draft.found.length===q.words.length,correct:q.words.every(w=>draft.found.includes(w)),text:draft.found.join(', ')});
    }
    const help=el('details');help.append(el('summary','Hint'),el('p',q.hint));card.append(help);
    const feedback=el('p',undefined,'pdf-feedback');feedback.setAttribute('role','status');feedback.id='pdfFeedback';card.append(feedback);
    const check=button('Check answer',()=>{
      const result=readAnswer();if(!result.complete){feedback.textContent='Complete the activity before checking your answer.';return;}
      records[q.id]={checked:true,correct:result.correct,text:result.text,draft:JSON.parse(JSON.stringify(draft))};
      const saved=persist();render();if(!saved)$('pdfStatus').textContent+=' • Storage unavailable: keep this page open to retain progress.';
    });check.id='pdfCheck';check.classList.add('primary');check.disabled=!!record?.checked;card.append(check);
    if(record?.checked){feedback.textContent=(record.correct?'✓ Correct. ':'Try again after reviewing. ')+q.explanation+' Answer: '+q.answer;card.append(button('Try this activity again',()=>{delete records[q.id];drafts.delete(q.id);persist();render();}));}
    card.append(el('p',`Inspired by booklet PDF pages ${q.pages.join(', ')}. Original practice; not an official answer key.`,'muted'));
  }
  const style=el('style');style.textContent=`
    #pdfPractice{margin:20px 0}#pdfPractice fieldset{border:1px solid #dce1ed;border-radius:12px;padding:16px;margin:18px 0;min-width:0}#pdfPractice legend{font-weight:700}.pdf-actions,.pdf-order{display:flex;gap:10px;align-items:center;margin:16px 0;flex-wrap:wrap}.pdf-order span{flex:1;min-width:110px}.pdf-match{display:grid;grid-template-columns:1fr 1fr;gap:14px;align-items:center;margin:12px 0}.pdf-radio{display:inline-flex;gap:10px;margin:12px}.pdf-visual svg{width:300px;max-width:100%;fill:#6958e8}.pdf-visual text{fill:#26365a;font:16px sans-serif}.pdf-crossword{display:grid;gap:3px;max-width:100%;overflow:auto}.pdf-crossword input{width:36px;height:36px;text-align:center;font-weight:800;border:1px solid #8592b1;border-radius:4px}.pdf-block{background:#eef1f6}.pdf-wordsearch{display:grid;grid-template-columns:repeat(10,minmax(22px,36px));gap:3px;max-width:100%;overflow:auto}.pdf-wordsearch button{padding:5px 0;min-height:34px;border-radius:4px}.pdf-selected{outline:3px solid #6150dc}.pdf-found{background:#d7f7e5!important;color:#126b3d!important}.pdf-feedback{line-height:1.6}#pdfPractice details{margin:14px 0}#pdfPractice summary{cursor:pointer}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #9b8dff;outline-offset:2px}@media(max-width:520px){.pdf-match{grid-template-columns:1fr}.pdf-crossword{font-size:14px}#pdfPractice{padding:18px}}`;
  document.head.append(style);
})();
