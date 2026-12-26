let pathIndex=null,pathLesson=null,regionalMode=false,calendarMode=false,calendarMonth=0,pathExplicit=false;
let regionalSelected=null,regionalView="defined",regionalQuery="";
function render(){
 document.body.classList.toggle("light",S.theme==="light");
 document.body.classList.toggle("feed-mode",tab==="discover"&&!quiz);
 document.body.classList.toggle("path-mode",tab==="path"&&!quiz);
 if(quiz){renderQuiz();return}
 if(tab==="discover"){mountPage('<main class="feed-shell">'+discoverPage()+'</main>');bindFeed();return}
 mountPage('<main class="shell">'+(tab==="profile"&&!calendarMode?header():"")+'<div class="fade">'+(tab==="path"?pathPage():tab==="library"?libraryPage():tab==="practice"?(regionalMode?regionalPage():practicePage()):(calendarMode?calendarPage():profilePage()))+'</div></main>');
 if(tab==="practice"&&regionalMode&&regionalSelected&&regionalView!=="games"){const search=$("#regional-search");if(search)search.addEventListener("input",()=>{regionalQuery=search.value;$("#regional-results").innerHTML=regionalRows()})}
 if(tab==="path")requestAnimationFrame(()=>{if(tab==="path"&&!quiz)resumePath()});
 if(tab==="library"&&libraryMode==="words"){const el=$("#wordsearch");if(el)el.addEventListener("input",()=>{query=el.value;$("#word-results").innerHTML=wordRows()})}
}
function pathPage(){
 const selected=resumeBook(),next=nextLesson(selected);
 return '<div class="continuous-path"><button class="path-jump" data-act="chapters" aria-label="Aller à un livre ou chapitre">'+icon("layers")+'</button>'+BOOKS.map((b,bi)=>{
 const chaps=b.chapters.map((c,idx)=>{
 const ls=lessons(c),can=unlocked(b,idx);
 return '<section class="path-chapter" id="chapter-'+c.id+'"><div class="path-heading"><p>Chapitre '+(idx+1)+'</p><h2>'+esc(c.title)+'</h2></div><div class="room-map"><div class="room-steps" style="--count:'+ls.length+'">'+ls.map((t,j)=>stepHTML(b,c,t,j,can&&lessonUnlocked(c,j),done(c,t.id),false)).join("")+'</div></div></section>';
 }).join("");
 const finalDone=!!S.completed[b.id+":final"];
 return '<section class="path-book" id="book-'+b.id+'"><header class="path-book-heading"><p>Livre '+(bi+1)+'</p><h1>'+esc(b.title)+'</h1>'+(bookUnlocked(b)?'':'<span class="path-book-locked">'+icon("lock")+' Livre précédent à terminer</span>')+'<div class="book-progress"><span style="width:'+bookProgress(b)+'%"></span></div></header>'+chaps+'<section class="path-chapter" id="chapter-'+b.id+'-final"><div class="path-heading"><p>Fin du livre</p><h2>Grande épreuve</h2></div><div class="room-map final-room"><div class="room-steps">'+stepHTML(b,null,{id:"final",name:"Grande épreuve",icon:"star"},0,bookUnlocked(b)&&bookDone(b),finalDone,true)+'</div></div></section></section>';
 }).join("")+'</div>';
}
function stepHTML(b,c,t,j,avail,complete,final){
 complete=complete&&bookUnlocked(b);
 const action=final?"final:"+b.id:"play:"+c.id+":"+t.id,id=final?b.id+":final":c.id+":"+t.id;
 return '<div class="room-row" style="--offset:'+([0,1,0,-1,0,1][j%6])+'" id="step-'+id+'"><button class="room-step '+(complete?"complete":avail?"available":"locked")+'" aria-label="'+esc(t.name)+(complete?", réussi":avail?", disponible":", verrouillé")+'" data-act="'+action+'" '+(avail?'':'disabled')+'><span class="step-face">'+icon(complete?"check":t.icon)+'</span></button>'+(avail&&!complete?'<span class="step-tag">'+esc(t.name)+'</span>':"")+'</div>';
}
function resumeBook(){
 let b=book();
 if(!bookUnlocked(b)){b=BOOKS.find(x=>!bookFinished(x))||BOOKS[0];S.book=b.id;save()}
 if(!pathExplicit && bookDone(b)&&S.completed[b.id+":final"]){
 const after=BOOKS.slice(BOOKS.indexOf(b)+1).find(x=>!bookDone(x)||!S.completed[x.id+":final"]);
 if(after){S.book=after.id;save();b=after}
 }
 return b
}
function resumePath(){
 const b=resumeBook(),next=nextLesson(b);
 const first=!next.final&&next.i===0&&lessons(next.c)[0].id===next.t.id;
 let target;
 if(first||pathExplicit&&bookDone(b)&&S.completed[b.id+":final"])target=document.getElementById("book-"+b.id);
 else target=document.getElementById("step-"+(next.final?b.id+":final":next.c.id+":"+next.t.id));
 pathExplicit=false;
 if(target)target.scrollIntoView({behavior:"auto",block:first?"start":"center",inline:"nearest"});
}
function scrollChapter(id){document.getElementById("chapter-"+id)?.scrollIntoView({behavior:"smooth",block:"start"})}
function feedSlide(w,i){
 return '<div class="feed-dots"></div><div class="feed-text"><p class="feed-topic">'+esc(BOOKS.find(b=>b.id===w.book).chapters.find(c=>c.id===w.chapter).title)+'</p><h1>'+esc(w.word)+'</h1><div class="feed-grammar">'+esc(w.pos)+' · '+esc(w.level)+'</div><p class="feed-definition">'+esc(w.def)+'</p><div class="feed-example">'+esc(w.phrase.replace("___",w.word.toLowerCase()))+'</div>'+(w.syn?'<p class="feed-synonym"><span>Synonyme</span> '+esc(w.syn)+'</p>':"")+'</div><div class="feed-controls"><button class="iconbtn" data-act="libwords" aria-label="Rechercher un mot">'+icon("search")+'</button><button class="iconbtn" aria-label="Écouter '+esc(w.word)+'" data-act="speak:'+w.id+'">'+icon("sound")+'</button><button class="iconbtn '+(S.favorites.includes(w.id)?"fav-on":"")+'" aria-label="Favori" aria-pressed="'+String(S.favorites.includes(w.id))+'" data-act="fav:'+w.id+'">'+icon("heart")+'</button><button class="iconbtn" aria-label="Ajouter à une collection" data-act="addcollection:'+w.id+'">'+icon("bookmark")+'</button></div>'+(i===0?'<span class="scroll-hint">'+icon("down")+'</span>':"");
}
function discoverPage(){
 return '<div class="word-feed" id="word-feed" tabindex="0" aria-label="Défilement vertical des mots">'+WORDS.map((w,i)=>'<section class="feed-slide" aria-hidden="true" aria-label="'+esc(w.word)+'"></section>').join("")+'</div>';
}
function bindFeed(){
 const feed=$("#word-feed");if(!feed)return;let initial=detail?WORDS.findIndex(w=>w.id===detail):S.index;detail=null;initial=Math.max(0,Math.min(WORDS.length-1,Number.isFinite(initial)?initial:0));let current=-1,frame=null;
 const slides=feed.children,loaded=new Set();
 function loadWindow(i){
  const need=new Set();for(let j=Math.max(0,i-3);j<=Math.min(WORDS.length-1,i+3);j++)need.add(j);
  for(const j of loaded)if(!need.has(j)){slides[j].innerHTML="";loaded.delete(j);slides[j].setAttribute("aria-hidden","true")}
  for(const j of need){if(!loaded.has(j)){slides[j].innerHTML=feedSlide(WORDS[j],j);loaded.add(j)}slides[j].setAttribute("aria-hidden",String(j!==i))}
 }
 function update(){frame=null;if(!feed.isConnected)return;let i=Math.max(0,Math.min(WORDS.length-1,Math.round(feed.scrollTop/Math.max(1,feed.clientHeight))));if(i!==current){loadWindow(i);current=i;S.index=i;markSeen(WORDS[i]);if(i!==initial)buzz(8);}}
 loadWindow(initial);feed.scrollTop=initial*feed.clientHeight;update();
 feed.addEventListener("scroll",()=>{if(frame===null)frame=requestAnimationFrame(update)},{passive:true});
 feed.addEventListener("keydown",e=>{if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();feed.scrollBy({top:feed.clientHeight*(e.key==="ArrowDown"?1:-1),behavior:"smooth"})}});
}
function chapterMenu(){modal("Parcours","",'<div class="chapter-picker">'+BOOKS.map((b,i)=>{
 const available=bookUnlocked(b);
 return '<button class="chapter-pick book-pick" data-act="jumpbook:'+b.id+'" '+(available?'':'disabled')+'><span class="picker-number">'+icon("library")+'</span><span>Livre '+(i+1)+' · '+esc(b.title)+'</span>'+(!available?icon("lock"):"")+'</button>'+b.chapters.map((c,j)=>'<button class="chapter-pick" data-act="jumpchapter:'+c.id+'" '+(unlocked(b,j)?'':'disabled')+'><span class="picker-number">'+(j+1)+'</span><span>'+esc(c.title)+'</span>'+icon(unlocked(b,j)?chapterDone(c)?"check":"book":"lock")+'</button>').join("")
 }).join("")+'</div>')}

function openCalendar(){calendarMode=true;calendarMonth=0;render();window.scrollTo(0,0)}
function localDateKey(d){return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function calendarPage(){
 const today=new Date(),now=new Date(today.getFullYear(),today.getMonth()+calendarMonth,1),year=now.getFullYear(),month=now.getMonth(),offset=(now.getDay()+6)%7,total=new Date(year,month+1,0).getDate(),end=new Date(today.getFullYear(),today.getMonth(),today.getDate()),record=new Set(S.dates),earliest=S.dates.map(d=>new Date(...d.split("-").map((v,i)=>Number(v)-(i===1?1:0)))).filter(d=>!isNaN(d)).sort((a,b)=>a-b)[0]||end;
 const name=now.toLocaleDateString("fr-CH",{month:"long",year:"numeric"});
 let cells=Array.from({length:offset},()=>'<div class="cal-blank"></div>').join("");
 for(let n=1;n<=total;n++){const d=new Date(year,month,n),visited=record.has(localDateKey(d)),past=d<=end&&d>=earliest,cls=visited?"visited":past?"missed":"unused",label=visited?"Connecté":past?"Non connecté":d>end?"À venir":"Avant le début du suivi";
 cells+='<div class="cal-day '+cls+(localDateKey(d)===localDateKey(today)?" today":"")+'" aria-label="'+n+' '+name+' : '+label+'"><span>'+n+'</span>'+(visited?icon("fire"):past?icon("snow"):'<span class="cal-space"></span>')+'</div>'}
 return '<div class="calendar-screen"><button class="iconbtn" data-act="calendarback" aria-label="Retour au profil">'+icon("back")+'</button><h1>Ta série</h1><div class="calendar-hero">'+icon("fire")+'<strong>'+streak()+'</strong><span>jour'+(streak()===1?"":"s")+' de suite</span></div><div class="cal-month"><button class="iconbtn" data-act="calmonth:-1" aria-label="Mois précédent">'+icon("back")+'</button><h2>'+esc(name)+'</h2><button class="iconbtn" data-act="calmonth:1" aria-label="Mois suivant" '+(calendarMonth>=0?"disabled":"")+'>'+icon("chevron")+'</button></div><div class="cal-grid">'+["Lu","Ma","Me","Je","Ve","Sa","Di"].map(x=>'<div class="cal-weekday">'+x+'</div>').join("")+cells+'</div><div class="cal-legend"><span>'+icon("fire")+' Connecté</span><span>'+icon("snow")+' Non connecté</span></div></div>';
}
paths.snow='<path d="M12 2v20M3.34 7l17.32 10M3.34 17l17.32-10M9 4l3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4"/>';
function regionWords(region){
 return (REGIONS[region]?.words||[]).map(w=>{const value=S.regionDefinitions?.[w.id];return typeof value==="string"?{...w,def:value,source:"personal",regionalDifficulty:REGION_ENRICH[region]?.[w.word.toLocaleLowerCase("fr")]?.regionalDifficulty}:w.def?{...w,...(REGION_ENRICH[region]?.[w.word.toLocaleLowerCase("fr")]||{})}:w})
}
function openRegion(region){if(!REGIONS[region])return;regionalSelected=region;regionalView="games";regionalQuery="";render();window.scrollTo(0,0)}
function regionalRows(){
 const q=regionalQuery.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g,"");
 const words=regionWords(regionalSelected).filter(w=>(regionalView==="pending"?!w.def:!!w.def)&&(!q||(w.word+" "+w.def).toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").includes(q)));
 return words.length?words.map(w=>'<button class="wordrow regional-word" data-act="regionword:'+w.id+'"><span><strong>'+esc(w.word)+'</strong><small>'+esc(w.def||"Définition à compléter")+'</small></span><span class="regional-page">p. '+esc(w.page)+' '+icon("chevron")+'</span></button>').join(""):'<div class="empty">Aucun mot dans cette sélection.</div>';
}
function regionalPage(){
 if(!regionalSelected)return '<button class="smallbtn" data-act="regionalback">Retour aux jeux</button><h1 style="margin:12px 0 18px">Expressions d’ici</h1><div class="region-list">'+Object.entries(REGIONS).map(([r,region])=>{const words=regionWords(r),n=words.filter(w=>w.def).length;return '<button class="region-card" data-act="region:'+r+'"><img class="region-flag" src="'+r+'.svg" alt=""><div><h2>'+esc(region.label)+'</h2><p>'+n+' / '+words.length+' définitions</p></div>'+icon("chevron")+'</button>'}).join("")+'</div>';
 const r=regionalSelected,region=REGIONS[r],words=regionWords(r),n=words.filter(w=>w.def).length;
 const tabs='<div class="regional-tabs"><button class="filter '+(regionalView==="games"?"active":"")+'" data-act="regionscreen:games">Jeux</button><button class="filter '+(regionalView==="defined"?"active":"")+'" data-act="regionfilter:defined">Définis ('+n+')</button><button class="filter '+(regionalView==="pending"?"active":"")+'" data-act="regionfilter:pending">À compléter ('+(words.length-n)+')</button></div>';
 return '<button class="smallbtn" data-act="regionback">Retour</button><div class="regional-heading"><img class="region-flag" src="'+r+'.svg" alt=""><h1>'+esc(region.label)+'</h1></div>'+tabs+(regionalView==="games"?levelSelector(words.filter(w=>w.def))+'<div class="games-list">'+gameCards(words.filter(w=>w.def),r)+'</div>':'<input class="search" id="regional-search" type="search" placeholder="Rechercher" value="'+esc(regionalQuery)+'" aria-label="Rechercher dans les expressions"><div class="region-items" id="regional-results">'+regionalRows()+'</div>');
}
function editRegionWord(id){
 const w=getWord(id);if(!w?.region)return;
 const source=REGIONAL_SOURCES[w.source];
 const note=w.source==="personal"?"Ta définition":source?source[0]+(w.source==="humbert"?" · sens ancien, à comparer au livre":""):"Sens usuel ou régional à confirmer dans le livre.";
 modal(w.word,"Page "+w.page+" · "+REGIONS[w.region].label,(w.def?'<p class="regional-source">'+esc(note)+'</p>':'<p class="regional-source">Définition non trouvée avec assez de certitude.</p>')+(source?source.slice(1).map((url,i)=>'<a class="regional-source-link" href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Consulter la source'+(source.length>2?" "+(i+1):"")+'</a>').join(""):"")+'<label class="regional-edit-label" for="region-definition">Définition</label><textarea class="search regional-definition" id="region-definition" rows="5" placeholder="Écris la définition…">'+esc(w.def)+'</textarea><button class="primary" data-act="regionsave:'+w.id+'">Enregistrer</button>'+(w.def?'<button class="secondary" style="margin-top:8px" data-act="addcollection:'+w.id+'">Ajouter à une collection</button>':""));
}
function saveRegionWord(id){
 const w=getWord(id),field=$("#region-definition");if(!w?.region||!field)return;
 const value=field.value.trim();if(value===w.def){closeModal();return}
 (S.regionDefinitions??={})[id]=value;save();closeModal();render();toast(value?"Définition enregistrée":"Définition à compléter");
}
function syncLetters(q){
 const item=q.qs[q.i],order=q.letterOrder||[];
 q.selected=order.length===item.letters.length?order.map(id=>item.letters[id]).join(""):null;
}
function addLetter(id){const q=quiz;if(!q||q.type!=="letters"||q.checked)return;const item=q.qs[q.i];q.letterOrder=q.letterOrder||[];if(id<0||id>=item.letters.length||q.letterOrder.includes(id))return;q.letterOrder.push(id);syncLetters(q);render();clearTimeout(letterCheckTimer);if(q.selected!==null){const number=q.i;letterCheckTimer=setTimeout(()=>{if(quiz===q&&q.i===number&&!q.checked&&q.selected!==null)checkAnswer()},650)}}
function removeLetter(id,btn){const q=quiz;if(!q||q.type!=="letters"||q.checked||!(q.letterOrder||[]).includes(id))return;clearTimeout(letterCheckTimer);q.selected=null;const number=q.i;btn.disabled=true;btn.classList.add("letter-leave");setTimeout(()=>{if(quiz!==q||q.i!==number||q.checked)return;q.letterOrder=q.letterOrder.filter(x=>x!==id);syncLetters(q);render()},145)}
function renderQuiz(){
 const q=quiz;if(q.type!=="letters"||q.ended){renderQuizBase();return}
 const item=q.qs[q.i],order=q.letterOrder||[],progress=100*(q.i+(q.checked?1:0))/q.words.length,correct=q.checked&&q.selected===item.answer;
 app.innerHTML='<main class="quiz-shell letter-game"><div class="quiz-top"><button class="iconbtn" data-act="quit" aria-label="Quitter">'+icon("close")+'</button><div class="progress"><span style="width:'+progress+'%"></span></div><div class="hearts" aria-label="'+q.lives+' vies">'+[0,1,2].map(i=>icon("heart",i>=q.lives?"dead":"")).join("")+'</div></div><div class="quiz-meta"><span>Le mot en lettres</span><span>'+(q.i+1)+' / '+q.words.length+'</span></div><div class="quiz-content"><div class="question-label">Retrouve le mot.</div><h2 class="question">'+esc(item.prompt)+'</h2><div class="letter-answer" aria-label="Lettres choisies">'+item.letters.map((_,i)=>{
 const token=order[i];return token===undefined?'<span class="letter-slot" aria-hidden="true"></span>':'<button class="letter-tile placed '+(q.checked?(correct?"right-letter":"wrong-letter"):"")+'" data-act="letterremove:'+token+'" aria-label="Retirer '+esc(item.letters[token])+'" '+(q.checked?"disabled":"")+'>'+esc(item.letters[token])+'</button>'
 }).join("")+'</div><div class="letter-bank" aria-label="Lettres disponibles">'+item.letters.map((letter,i)=>'<button class="letter-tile '+(order.includes(i)?"used":"")+'" data-act="letteradd:'+i+'" aria-label="Ajouter '+esc(letter)+'" '+(order.includes(i)||q.checked?"disabled":"")+'>'+esc(letter)+'</button>').join("")+'</div></div>'+(q.checked?'<div class="feedback '+(correct?"ok":"no")+'"><strong>'+(correct?"Exact !":"Bonne réponse : "+esc(item.w.word))+'</strong>'+esc(item.w.def)+'</div>':"")+'</main>';
}
// Register an app visit even if no quiz was played.
function registerVisit(){const before=S.dates.length;touchDate();if(S.dates.length!==before)save()}
registerVisit();document.addEventListener("visibilitychange",()=>{if(!document.hidden){registerVisit();if(calendarMode&&tab==="profile"&&!quiz)render()}});
render();
