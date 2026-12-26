const LEVELS=["facile","moyen","difficile","extrême"];
const LEVEL_NAMES=["Facile","Moyen","Difficile","Extrême"];
const MID_OLD=new Set(("abattement|abrupt|accablement|accommodant|accoutumance|affable|affinité|affliction|allusion|allégresse|altruisme|ambiguïté|ambivalence|anticipation|antipathie|anxiété|apathie|apogée|appréhension|appétence|arbitraire|arrogance|aspiration|assiduité|attachement|austérité|autonomie|avenant|aversion|bénin|bienséance|brièveté|caduc|calembour|capacité|caricatural|caustique|certitude|clémence|cohérence|cohérent|complaisance|compatissant|complément|concision|conciliant|concilier|condescendance|confiance|conformisme|conjonction|connivence|conscience|consternation|contentement|contradiction|contrariété|contredire|contresens|contretemps|controverse|convergence|culpabilité|cynisme|déclin|dédaigneux|délectation|délibéré|délibération|dénigrer|dénouement|dépit|désarroi|désavouer|désenchantement|désinvolture|désolation|désuet|désœuvrement|détromper|digression|discernement|discorde|dissimulation|disparate|dissonance|docile|dogme|doute|dubitatif|ébauche|écueil|édifiant|effarement|élan|élocution|éloquent|élucider|éluder|émoi|empathie|emportement|emprunt|emphase|encenser|endettement|entente|entendement|enthousiasme|équivoque|érudit|errance|erratique|escamoter|esquisse|esquiver|essence|estime|euphorie|évanescent|évidence|exaltation|excessif|exquis|extase|exubérance|fallacieux|fanfaron|farouche|fatalisme|fébrile|ferveur|figuratif|flânerie|foisonner|fortuit|fourberie|frugalité|frémissement|fureur|générosité|geste|glose|gradualité|gravité|griserie|hardi|hargneux|harmonieux|hautain|hébétude|hédonisme|hypothétique|idylle|illimité|impassible|impénétrable|impératif|impérieux|impétuosité|inconcevable|incongru|inconstance|incertitude|indécision|indicible|indifférence|indolent|indomptable|indubitable|inébranlable|inéluctable|inexprimable|infaillibilité|inflexion|inhérent|inimaginable|inopiné|insidieux|insipide|intransigeant|introspection|introverti|intrépide|invalider|irascible|irréductible|jubilation|laconique|lassitude|latent|loquace|lucidité|lunatique|maturité|mélancolie|mielleux|mimétisme|mordant|morale|narcissisme|nécessité|négligence|nonchalant|notoire|obéir|objecter|objectivité|obligeant|obsolète|oisif|ombrageux|onctueux|opportun|opiniâtre|paradoxe|pédant|perfidie|perplexité|perspicacité|persuasif|pertinent|pessimisme|précaire|prématuré|prévenance|plausible|pondéré|possibilité|pragmatique|préconiser|prédilection|prérogative|présomption|propension|prolixe|prostration|pugnace|quid|raillerie|rancunier|ravissement|rationnel|rébarbatif|récalcitrant|réchigner|rédemption|réfuter|réitérer|remords|repentir|répit|réprouver|répulsion|réservé|résignation|résilience|résolution|ressentiment|réticent|rétif|révoquer|rêveur|sagace|sagacité|sarcasme|satiété|scrupule|sensibilité|sérénité|servile|singularité|sobriété|sociabilité|sollicitude|spontanéité|stoïque|stupéfaction|subtilité|succinct|suffisance|superbe|susceptibilité|sympathie|taciturne|tacite|téméraire|tempérance|ténacité|tergiverser|transitoire|transgression|trivial|univoque|vaciller|vaillant|vaniteux|velléité|verbeux|versatile|vindicatif|virulent|volubile|vraisemblance|zèle").split("|"));
function difficultyOf(w){
 if(w.personal)return w.difficulty||"moyen";
 if(w.region){
  if(w.regionalDifficulty)return w.regionalDifficulty;
  if(w.source==="humbert")return "extrême";
  if(!w.source||w.source==="personal"||["usito","radio","edition","generations","colormy"].includes(w.source))return "facile";
  if(["topio","buhler","guide","vd"].includes(w.source))return "moyen";
  return "difficile";
 }
 return THOUSAND_LEVELS[w.id]||NEW_LEVELS[w.id]||(w.level==="courant"?"facile":w.level==="rare"?"extrême":w.level==="spécialisé"?"difficile":MID_OLD.has(w.word.toLowerCase())?"moyen":"difficile");
}
let practiceLevel=LEVELS.includes(S.practiceLevel)?S.practiceLevel:"moyen",practiceScreen="games",collectionSelected=null,collectionQuery="";
const baseGames=[
 {id:"mixed",name:"Contre-la-montre",desc:"90 secondes, jeux mélangés.",icon:"timer"},
 {id:"shuffle",name:"Surprise",desc:"Jeux mélangés sans chrono.",icon:"shuffle"},
 {id:"letters",name:"Le mot en lettres",desc:"Remets les lettres dans l’ordre.",icon:"letters"},
 {id:"nuance",name:"Nuances",desc:"Distinguer les mots proches.",icon:"swap"},
 {id:"antonym",name:"Antonymes",desc:"Trouve le mot de sens contraire.",icon:"antonym"},
 {id:"expression",name:"L’art de s’exprimer",desc:"Trouve le mot juste pour une idée.",icon:"expression"},
 ...TYPES.filter(t=>t.id!=="mixed")
];
const specialGames=[
 {id:"level",name:"Test de niveau",desc:"20 questions, quatre niveaux.",icon:"level"},
 {id:"collections",name:"Collections personnelles",desc:"Tes propres listes de mots.",icon:"collection"},
 {id:"regional",name:"Expressions d’ici",desc:"Genevoiseries et vaudoiseries.",icon:"regional"}
];
function levelSelector(words,selected=practiceLevel,action="levelpick"){
 return '<div class="difficulty-label">Niveau</div><div class="difficulty-switch" role="group" aria-label="Niveau de difficulté">'+LEVELS.map((lv,i)=>{const n=words.filter(w=>difficultyOf(w)===lv).length;return '<button class="'+(lv===selected?"active":"")+'" data-act="'+action+':'+lv+'" aria-pressed="'+(lv===selected)+'"><span>'+LEVEL_NAMES[i]+'</span><small>'+n+'</small></button>'}).join("")+'</div>';
}
function gameTile(t,action,disabled=false){
 const artwork=t.icon==="regional"?'<div class="regional-shields" aria-hidden="true"><img src="geneve.svg" alt=""><img src="vaud.svg" alt=""></div>':(["level","collection"].includes(t.icon)?'<div class="special-art special-art-'+t.icon+'" aria-hidden="true"></div>':'<div class="practice-art art-'+t.icon+'" aria-hidden="true"></div>');
 return '<button class="practice" data-act="'+action+'" '+(disabled?"disabled":"")+'>'+artwork+'<h3>'+esc(t.name)+'</h3><p>'+esc(t.desc)+'</p></button>';
}
function generalScope(){
 return practiceScope==="seen"?WORDS.filter(w=>S.seen[w.id]):practiceScope==="fav"?WORDS.filter(w=>S.favorites.includes(w.id)):WORDS;
}
function eligibleWords(ws,t){
 if(t==="antonym")return ws.filter(w=>oppositeOf(w));
 if(t==="expression")return ws.filter(w=>expressionPrompt(w));
 if(t==="synonym")return ws.filter(w=>w.syn);
 if(t==="context")return ws.filter(w=>w.phrase&&w.phrase.includes("___")&&!w.pos.includes("pl."));
 if(t==="letters")return ws.filter(w=>Array.from(w.word.replace(/\s/g,"")).length<=25);
 return ws;
}
function gameCards(ws,region=null,collection=null){
 const lv=ws.filter(w=>difficultyOf(w)===practiceLevel);
 const action=region?"regiongame:"+region+":":collection?"collectiongame:"+collection+":":"practice:";
 return '<div class="practice-grid">'+baseGames.map(t=>gameTile(t,action+t.id,t.id==="nuance"?countNuances(lv)<1:eligibleWords(lv,t.id).length<1)).join("")+'</div>';
}
function practicePage(){
 if(practiceScreen==="collections")return collectionPage();
 const ws=generalScope(),errors=Object.keys(S.errors).filter(id=>S.errors[id]).length;
 return '<h1 style="margin:6px 0 18px">Pratique</h1><div class="practice-grid special-practice">'+specialGames.map(t=>gameTile(t,"practice:"+t.id)).join("")+'</div>'+(S.lastLevelTest?'<button class="setting diagnostic-last" data-act="levelresult"><span>Dernier test</span><strong>'+esc(S.lastLevelTest.level)+'</strong></button>':"")+
 (errors?'<article class="hero revision-hero"><div class="hero-body"><h2 class="hero-title">'+errors+' mot'+(errors===1?"":"s")+' à retravailler</h2><button class="primary" data-act="practice:errors">Réviser mes erreurs</button></div></article>':"")+
 '<section class="section"><div class="section-head"><h2>Jeux libres</h2></div><div class="filterbar"><button class="filter '+(practiceScope==="all"?"active":"")+'" data-act="scope:all">Tous les mots</button><button class="filter '+(practiceScope==="seen"?"active":"")+'" data-act="scope:seen">Mots découverts</button><button class="filter '+(practiceScope==="fav"?"active":"")+'" data-act="scope:fav">Favoris</button></div>'+levelSelector(ws)+'<div class="games-list">'+gameCards(ws)+'</div></section>';
}
function selectDifficulty(lv){if(!LEVELS.includes(lv))return;practiceLevel=lv;S.practiceLevel=lv;save();render()}
function poolTitle(t){return baseGames.find(g=>g.id===t)?.name||"Révision"}
function practice(t){
 if(t==="level"){startLevelTest();return}
 if(t==="collections"){openCollections();return}
 if(t==="errors"){const ws=WORDS.filter(w=>S.errors[w.id]);newQuiz(ws,"shuffle","Mes erreurs",null,0,{historyKey:"errors",practice:true});return}
 startPractice(generalScope(),t,"",null);
}
function startPractice(ws,t,prefix="",region=null){
 const level=practiceLevel,selected=ws.filter(w=>difficultyOf(w)===level),eligible=eligibleWords(selected,t);
 if(t==="nuance"){startNuance(selected,prefix,region);return}
 if(!eligible.length){toast("Aucun mot disponible à ce niveau.");return}
 newQuiz(eligible,t,(prefix?prefix+" · ":"")+poolTitle(t)+" · "+LEVEL_NAMES[LEVELS.indexOf(level)],null,t==="mixed"?90:0,{practice:true,historyKey:(region||prefix||"general")+"-"+level+"-"+t,difficulty:level,regional:region,sourcePool:selected});
}
function pickFresh(pool,n,key){
 if(!key)return pick(pool,n);
 const recent=(S.recentQuestions??={})[key]||[], ids=new Set(pool.map(w=>w.id));
 const seen=new Set(recent.filter(id=>ids.has(id)));
 const unseen=pool.filter(w=>!seen.has(w.id));
 let chosen=pick(unseen,Math.min(n,unseen.length));
 if(chosen.length<n){
  const selected=new Set(chosen.map(w=>w.id)),last=new Set(recent.slice(-n));
  const remaining=pool.filter(w=>!selected.has(w.id));
  const preferred=remaining.filter(w=>!last.has(w.id));
  const added=pick(preferred,n-chosen.length);
  const addedIds=new Set(added.map(w=>w.id));
  chosen.push(...added,...pick(remaining.filter(w=>!addedIds.has(w.id)),n-chosen.length-added.length));
  S.recentQuestions[key]=chosen.map(w=>w.id);
 }else S.recentQuestions[key]=[...seen,...chosen.map(w=>w.id)];
 save();return chosen;
}
// Preserve the navigation element across different screens so the glass indicator can glide.
function mountPage(main){
 let navEl=app.querySelector(".nav");
 if(!navEl){app.innerHTML=main+nav();navEl=app.querySelector(".nav");navEl.style.setProperty("--nav-index",navItems.findIndex(x=>x[0]===tab));}
 else {app.querySelector("main")?.remove();navEl.insertAdjacentHTML("beforebegin",main);navEl.style.setProperty("--nav-index",navItems.findIndex(x=>x[0]===tab));navEl.querySelectorAll("button").forEach((b,i)=>{const active=navItems[i][0]===tab;b.classList.toggle("active",active);if(active)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})}
}
function nav(){return '<nav class="nav" aria-label="Navigation" style="--nav-index:'+navItems.findIndex(x=>x[0]===tab)+'"><span class="nav-indicator" aria-hidden="true"></span>'+navItems.map(([t,label,i])=>'<button data-act="tab:'+t+'" class="'+(tab===t?"active":"")+'" '+(tab===t?'aria-current="page"':'')+'>'+icon(i)+'<span>'+label+'</span></button>').join("")+'</nav>'}
function setTab(t){tab=t;detail=null;closeModal();if(t==="practice"){regionalMode=false;practiceScreen="games"}if(t==="profile")calendarMode=false;render();if(t!=="path")window.scrollTo(0,0)}

// Diagnostic questions are balanced by difficulty; this is a vocabulary estimate, not a CEFR certification.
function startLevelTest(){
 const words=LEVELS.flatMap(l=>pickFresh(WORDS.filter(w=>difficultyOf(w)===l),5,"diagnostic-"+l));
 const qs=words.map((w,i)=>question(w,i%2?"meaning":"reverse",WORDS.filter(x=>difficultyOf(x)===difficultyOf(w)),{practice:true}));
 quiz={words,qs,type:"level",label:"Test de niveau",complete:null,time:0,i:0,lives:3,score:0,selected:null,checked:false,ended:false,pass:false,levelScores:Object.fromEntries(LEVELS.map(l=>[l,{right:0,total:5}]))};
 clearInterval(timer);render();window.scrollTo(0,0);
}
function testSummary(scores,score){
 let reached=-1;for(let i=0;i<LEVELS.length;i++){const band=scores[LEVELS[i]];if(band.right>=4)reached=i;else break}
 const level=reached<0?"Facile à consolider":LEVEL_NAMES[reached];
 const next=reached===3?"Extrême":LEVEL_NAMES[Math.max(0,reached+1)];
 return {scores,score,level,recommended:next,date:new Date().toLocaleDateString("fr-CH")};
}
function levelResultMarkup(result){
 return '<main class="quiz-shell"><div class="result fade"><div class="medal">'+icon("layers")+'</div><h1>Ton niveau</h1><h2 class="diagnostic-level">'+esc(result.level)+'</h2><p>'+result.score+' / 20 bonnes réponses</p><div class="level-result-list">'+LEVELS.map((l,i)=>'<div><span>'+LEVEL_NAMES[i]+'</span><b>'+result.scores[l].right+' / '+result.scores[l].total+'</b><div class="progress"><span style="width:'+(result.scores[l].right/result.scores[l].total*100)+'%"></span></div></div>').join("")+'</div><p>Conseil : travaille le niveau '+esc(result.recommended.toLowerCase())+'.</p><p class="muted">Estimation du vocabulaire sur 20 questions.</p><button class="primary" data-act="uselevel:'+esc(result.recommended.toLowerCase())+'">Pratiquer à ce niveau</button><button class="secondary" data-act="levelclose">Retour</button></div></main>';
}
function showLevelResult(){if(S.lastLevelTest){app.innerHTML=levelResultMarkup(S.lastLevelTest);window.scrollTo(0,0)}}
function finishLevel(q){
 q.ended=true;q.pass=true;clearTimeout(autoAdvanceTimer);clearInterval(timer);
 S.lastLevelTest=testSummary(q.levelScores,q.score);
 S.history.unshift({label:"Test de niveau",date:S.lastLevelTest.date,score:q.score+"/20"});S.history=S.history.slice(0,80);touchDate();save();render();
}
const NUANCE_ROWS=`
convaincre|persuader|En s'appuyant surtout sur des preuves rationnelles, elle a réussi à ___ son interlocuteur.|Convaincre insiste sur les raisons; persuader peut aussi mobiliser les émotions.
persuader|convaincre|Par son charme et un appel aux émotions, il a réussi à ___ son ami.|Persuader peut s'appuyer sur l'émotion plutôt que sur une démonstration.
courtois|cordial|Son attitude est polie et respectueuse, même sans chaleur particulière : il est ___.|Courtois concerne les égards; cordial souligne la chaleur.
cordial|courtois|Un accueil chaleureux et amical est un accueil ___.|Cordial indique la chaleur humaine; courtois insiste sur la politesse.
fragile|précaire|Ce verre risque de se briser au moindre choc; il est ___.|Fragile concerne la résistance; précaire le manque de stabilité ou de garantie.
précaire|fragile|Cet emploi n'offre aucune garantie de durée : il est ___.|Précaire signifie mal assuré; fragile signifie facilement altérable.
sincère|franc|Elle exprime réellement ce qu'elle ressent, sans feindre : elle est ___.|Sincère signifie non feint; franc souligne la manière directe.
franc|sincère|Il énonce son avis sans détour ni ménagement : il est ___.|Franc met l'accent sur l'absence de détour; sincère sur la vérité du sentiment.
provisoire|passager|Ce bureau sera utilisé jusqu'à l'installation du bureau définitif : il est ___.|Provisoire indique une solution destinée à être remplacée; passager une courte durée.
passager|provisoire|Un mal de tête qui disparaît spontanément en une heure est ___.|Passager signifie de courte durée; provisoire comporte souvent l'idée d'un remplacement prévu.
fiable|robuste|On peut compter sur son témoignage, qui se révèle constamment exact : il est ___.|Fiable concerne la confiance; robuste la résistance physique.
robuste|fiable|Ce meuble résiste aux chocs et à l'usure : il est ___.|Robuste insiste sur la solidité plutôt que la confiance.
ponctuel|assidu|Il arrive précisément à l'heure de chaque cours : il est ___.|Ponctuel concerne les horaires; assidu la régularité de la présence et de l'effort.
assidu|ponctuel|Il ne manque jamais un entraînement et travaille régulièrement : il est ___.|Assidu indique un engagement régulier.
opaque|étanche|Ce panneau ne laisse passer aucune lumière : il est ___.|Opaque concerne la lumière; étanche le passage d'un fluide.
étanche|opaque|Le récipient ne laisse pas fuir l'eau : il est ___.|Étanche concerne le passage de liquide ou de gaz, pas nécessairement de lumière.
déception|regret|Le résultat est inférieur à ce qu'elle attendait; elle éprouve une ___.|Déception découle d'une attente insatisfaite; regret d'une décision ou d'une perte passée.
regret|déception|Elle aurait aimé avoir accepté ce voyage; elle éprouve un ___.|Regret porte sur une occasion passée ou une perte.
efficace|efficient|La méthode produit bien le résultat attendu, quel que soit son coût : elle est ___.|Efficace vise le résultat; efficient considère aussi les moyens utilisés.
efficient|efficace|La méthode produit le résultat attendu avec un minimum de ressources : elle est ___.|Efficient insiste sur le rapport entre résultats et moyens.
dénotation|connotation|Le sens descriptif littéral de « renard » relève de la ___.|La dénotation indique ce que le mot désigne; la connotation les associations qu'il évoque.
connotation|dénotation|L'idée de ruse associée au mot « renard » relève de la ___.|La connotation ajoute une association au sens descriptif.
homophone|homographe|« Ver » et « verre » sont des mots de même prononciation : chacun est un ___.|Homophone : même son; homographe : même écriture.
préjugé|hypothèse|Une opinion arrêtée avant tout examen constitue un ___.|Un préjugé est une opinion préformée; une hypothèse est une proposition à examiner.
hypothèse|préjugé|Une explication proposée afin d'être confrontée à des observations est une ___.|L'hypothèse est provisoire et destinée à être examinée.
déduire|induire|À partir d'une règle générale et d'un cas particulier, elle va ___ une conclusion.|Déduire applique un raisonnement à partir de prémisses; induire généralise à partir de cas.
induire|déduire|À partir de nombreux cas observés, elle va ___ une règle générale.|Induire remonte de cas particuliers à une généralisation.
anadrome|catadrome|Le saumon remonte de la mer vers l'eau douce pour se reproduire : il est ___.|Anadrome désigne cette migration vers l'eau douce; catadrome la direction inverse.
catadrome|anadrome|L'anguille européenne gagne la mer pour se reproduire : elle est ___.|Catadrome : reproduction en milieu marin après croissance en milieu continental.
endotherme|ectotherme|Un animal qui maintient principalement sa température grâce à sa production métabolique de chaleur est ___.|Endotherme concerne la source interne de chaleur; ectotherme une source surtout externe.
ectotherme|endotherme|Un animal dont la chaleur corporelle dépend principalement du milieu extérieur est ___.|Ectotherme se rapporte à une source de chaleur principalement externe.
homéotherme|poïkilotherme|Un animal dont la température interne reste relativement stable est ___.|Homéotherme concerne la stabilité de la température, non sa source.
poïkilotherme|homéotherme|Un animal dont la température corporelle varie fortement selon les conditions est ___.|Poïkilotherme concerne la variation de température.
hypertonique|hypotonique|Une solution dont la pression osmotique efficace est supérieure à celle du milieu de référence est ___.|Hypertonique : pression osmotique efficace supérieure; hypotonique : inférieure.
hypotonique|hypertonique|Une solution dont la pression osmotique efficace est inférieure à celle du milieu de référence est ___.|Hypotonique : pression osmotique efficace inférieure.
totipotence|pluripotence|La capacité d'une cellule à former un organisme entier avec les tissus nécessaires à son développement est la ___.|La totipotence inclut la capacité à former un organisme entier; la pluripotence ne suffit pas seule.
pluripotence|totipotence|La capacité de former les nombreux types cellulaires du corps, sans pouvoir former seule un organisme entier, est la ___.|La pluripotence donne de nombreux types cellulaires sans suffire à former seule l'organisme.
apocope|aphérèse|La suppression de la fin du mot « photographie » pour donner « photo » est une ___.|Apocope en fin de mot; aphérèse en début.
aphérèse|apocope|La suppression du début de « autobus » pour donner « bus » est une ___.|Aphérèse en début de mot; apocope en fin.
pléiotropie|épistasie|Lorsqu'un même gène affecte plusieurs caractères phénotypiques, il s'agit de ___.|La pléiotropie décrit plusieurs caractères liés à un gène; l'épistasie une interaction entre gènes.
épistasie|pléiotropie|Un gène masque ou modifie l'expression phénotypique d'un autre : c'est une ___.|L'épistasie concerne l'interaction de loci distincts.
allopatrie|sympatrie|Deux populations séparées géographiquement se trouvent en ___.|Allopatrie : séparation géographique; sympatrie : coexistence géographique.
sympatrie|allopatrie|Deux populations occupant la même aire géographique se trouvent en ___.|Sympatrie signifie occupation d'une même aire.
exocytose|endocytose|Une cellule libère le contenu d'une vésicule vers l'extérieur par ___.|Exocytose vers l'extérieur; endocytose vers l'intérieur.
endocytose|exocytose|Une cellule internalise une substance par formation d'une vésicule : c'est l'___.|Endocytose : entrée par vésicule; exocytose : libération vers l'extérieur.
homonymie|synonymie|Deux mots de même forme mais de sens distincts entretiennent une relation d'___.|Homonymie concerne la forme; synonymie la proximité de sens.
synonymie|homonymie|Deux mots distincts qui présentent des sens proches illustrent la ___.|Synonymie concerne la proximité de sens.
circonspect|circonscrit|Avant de prendre parti, il examine prudemment la situation : il est ___.|Circonspect signifie prudent; circonscrit signifie délimité.
indélébile|indéfectible|Une marque impossible à effacer est ___.|Indélébile concerne l'impossibilité d'effacer; indéfectible ce qui ne fait pas défaut.
indéfectible|indélébile|Un soutien qui ne fait jamais défaut est ___.|Indéfectible désigne une fidélité ou constance sans défaillance.
éluder|élucider|Il évite soigneusement de répondre à la question : il cherche à l'___.|Éluder : éviter; élucider : rendre clair.
élucider|éluder|Le détective cherche à ___ le mystère en expliquant les faits.|Élucider revient à rendre clair; éluder à éviter.
complaisance|bienveillance|Par désir de lui plaire, il approuve ses erreurs sans les corriger : il agit avec ___.|La complaisance peut être excessive; la bienveillance vise le bien d'autrui.
bienveillance|complaisance|Elle corrige les erreurs avec respect et souhaite sincèrement aider : elle fait preuve de ___.|La bienveillance n'exclut pas une critique utile.
éloquence|grandiloquence|Le discours emporte l'adhésion par sa force et sa clarté : il a de l'___.|L'éloquence est l'art de bien parler; la grandiloquence est une emphase excessive.
`.trim().split("\n").filter(Boolean).map(l=>l.split("|"));
const REGIONAL_NUANCES={
 geneve:[
 ["Crochon","Croûte dorée","L'extrémité d'une miche de pain se nomme…","Le crochon est le bout du pain; la croûte dorée est un pain préparé à la poêle."],
 ["Croûte dorée","Crochon","Une tranche de pain trempée puis dorée à la poêle est une…","La croûte dorée est un mets; le crochon est le bout d'une miche."],
 ["Ballon","Bocon","Un petit verre de vin est un…","Un ballon est un verre de vin; un bocon, un morceau à manger."],
 ["Bocon","Ballon","Un petit morceau à manger est un…","Le bocon désigne une portion de nourriture."],
 ["Barjaquer","Baragouiner","Bavarder longuement et sans nécessairement mal articuler, c'est…","Barjaquer désigne le bavardage; baragouiner une parole peu compréhensible."],
 ["Baragouiner","Barjaquer","Parler de manière peu compréhensible, c'est…","Baragouiner insiste sur le manque de clarté."],
 ["Pive","Pernette","Le cône d'un conifère est une…","Une pive est une pomme de pin; une pernette est une coccinelle."],
 ["Pernette","Pive","Le petit insecte rond à points, dans l'ancien parler genevois, est une…","Une pernette est une coccinelle."],
 ["Fringale","Bouillon","Une faim soudaine et forte se nomme…","Fringale : faim; bouillon : forte averse dans l'usage régional."],
 ["Bouillon","Fringale","Une forte averse se nomme aussi…","Le bouillon est une averse dans cet usage."],
 ["Pageot","Péclot","L'endroit où l'on dort est un…","Pageot : lit; péclot : vieux vélo ou montre qui fonctionne mal."],
 ["Péclot","Pageot","Un vieux vélo qui fonctionne mal est un…","Péclot désigne notamment un vieux vélo."],
 ["Patenaille","Alagne","Une carotte dans l'ancien parler genevois est une…","Une patenaille est une carotte; une alagne une noisette."],
 ["Alagne","Patenaille","Une noisette dans l'ancien parler est une…","Alagne signifie noisette."],
 ["Sautier","Cogne","Le haut fonctionnaire lié au Grand Conseil genevois est le…","Le sautier est une fonction politique; le cogne est un policier en argot."],
 ["Cogne","Sautier","Un policier, en argot, est un…","Un cogne désigne un policier."],
 ["Gadin","Cassin","Une chute est un…","Gadin : chute; cassin : marque bleue liée à un choc."],
 ["Cassin","Gadin","Un bleu après un choc se nomme…","Cassin est attesté historiquement pour une ecchymose."],
 ["Caboler","Ébriquer","Bosseler un objet sans nécessairement le casser en morceaux, c'est…","Caboler concerne les bosses; ébriquer le fait de briser."],
 ["Ébriquer","Caboler","Casser en morceaux, c'est…","Ébriquer signifie briser."],
 ["Mouchillons","Niolles","De petits moucherons sont des…","Mouchillons : insectes; niolles : nuages."],
 ["Niolles","Mouchillons","Des nuages sont des…","Niolles désigne les nuages."]
 ],
 vaud:[
 ["Gouille","Gonfle","Une mare ou une flaque est une…","Gouille : eau; gonfle : accumulation de neige soufflée."],
 ["Gonfle","Gouille","Une accumulation de neige formée par le vent est une…","Gonfle : amas de neige soufflée."],
 ["Clopet","Pieu","Une petite sieste est un…","Clopet : sieste; pieu : lit."],
 ["Pieu","Clopet","Le lit est familièrement un…","Pieu désigne le lit; clopet la sieste."],
 ["Panosser","Décrotter","Nettoyer le sol avec une serpillière, c'est…","Panosser : passer la panosse; décrotter : enlever la saleté ou la boue."],
 ["Décrotter","Panosser","Retirer la boue fixée sur un objet ou une chaussure, c'est…","Décrotter : enlever la crotte ou boue."],
 ["Papet","Piquette","Le plat vaudois de poireaux et pommes de terre est le…","Papet : plat; piquette : mauvais vin."],
 ["Piquette","Papet","Un vin de mauvaise qualité est une…","Piquette désigne un vin médiocre."],
 ["Encouble","Dérupe","Un obstacle qui fait trébucher est une…","Encouble : obstacle; dérupe : pente très inclinée."],
 ["Dérupe","Encouble","Une pente fortement inclinée est une…","Dérupe désigne une forte pente."],
 ["Rapicoler","Pétouiller","Redonner des forces à quelqu'un, c'est…","Rapicoler : ravigoter; pétouiller : tarder."],
 ["Pétouiller","Rapicoler","Traîner ou tarder à se décider, c'est…","Pétouiller signifie traîner."],
 ["Caïon","Modze","Le cochon est un…","Caïon : cochon; modze : génisse."],
 ["Modze","Caïon","Une jeune vache est une…","Modze : génisse."],
 ["Tablar","Pachon","La planche horizontale d'une étagère est un…","Tablar : étagère; pachon : barreau d'échelle."],
 ["Pachon","Tablar","Un barreau d'échelle est un…","Pachon signifie échelon ou barreau."],
 ["Aguiller","Blètzer","Placer un objet en équilibre et en hauteur, c'est…","Aguiller : placer sur un appui; blètzer : réparer avec une pièce."],
 ["Blètzer","Aguiller","Réparer un trou avec une pièce, c'est…","Blètzer signifie poser une pièce ou une rustine."],
 ["Bracaillon","Frouilleur","Un bricoleur qui travaille sans soin est un…","Bracaillon : mauvais bricoleur; frouilleur : tricheur."],
 ["Frouilleur","Bracaillon","Une personne qui triche est un…","Frouilleur désigne le tricheur."],
 ["Gâpion","Roille-gosse","Dans un ancien emploi moqueur, un douanier ou policier est un…","Gâpion désigne un douanier ou policier; roille-gosse un instituteur."],
 ["Roille-gosse","Gâpion","L'ancien surnom familier d'un instituteur est…","Roille-gosse renvoie à l'instituteur."],
 ["Goger","Cupesser","Laisser tremper dans un liquide, c'est…","Goger : tremper; cupesser : basculer la tête en bas."],
 ["Cupesser","Goger","Faire une culbute ou basculer tête en bas, c'est…","Cupesser signifie basculer."],
 ["Cramine","Carre","Un froid mordant est une…","Cramine : froid; carre : averse."],
 ["Carre","Cramine","Une brève averse est une…","Carre désigne une courte averse dans le glossaire ancien."]
 ]
};
function normWord(s){return String(s).toLocaleLowerCase("fr").normalize("NFD").replace(/\p{Diacritic}/gu,"").trim()}
function nuanceItems(ws){
 const groups=new Map();for(const w of ws){const k=w.region||"general";if(!groups.has(k))groups.set(k,[]);groups.get(k).push(w)}
 const result=new Map();
 for(const [key,group] of groups){
  const r=key==="general"?null:key, map=new Map(group.map(w=>[normWord(w.word),w]));
  const rows=r?REGIONAL_NUANCES[r]||[]:NUANCE_ROWS;
  const all=r?regionWords(r):WORDS;
  const global=new Map(all.filter(w=>w.def).map(w=>[normWord(w.word),w]));
  for(const [a,b,prompt,explanation] of rows){
   const w=map.get(normWord(a)), other=global.get(normWord(b));if(!w||!other||result.has(w.id))continue;
   if(w.source==="personal"||other.source==="personal")continue;
   result.set(w.id,{w,t:"nuance",prompt,answer:w.word,options:[w.word,other.word],explanation});
  }
 }
 return [...result.values()];
}
function countNuances(ws){return nuanceItems(ws).length}
function startNuance(ws,prefix="",region=null){
 const items=nuanceItems(ws);if(!items.length){toast("Aucune nuance disponible à ce niveau.");return}
 const candidates=pickFresh(items.map(x=>x.w),Math.min(8,items.length),(region||prefix||"general")+"-nuance-"+practiceLevel);
 const qs=candidates.map(w=>{const x=items.find(q=>q.w.id===w.id);return {...x,options:pick(x.options,x.options.length)}});
 quiz={words:candidates,qs,type:"nuance",label:(prefix?prefix+" · ":"")+"Nuances · "+LEVEL_NAMES[LEVELS.indexOf(practiceLevel)],complete:null,time:0,i:0,lives:3,score:0,selected:null,checked:false,ended:false,pass:false,opts:{practice:true,nuancePool:ws,regional:region}};
 clearTimeout(autoAdvanceTimer);clearTimeout(letterCheckTimer);clearInterval(timer);render();window.scrollTo(0,0);
}
// Collections remain on the device and are part of its existing progress export.
function collections(){if(!Array.isArray(S.collections))S.collections=[];return S.collections}
function collectionById(id){return collections().find(c=>c.id===id)}
function collectionWords(c){return (c?.ids||[]).map(getWord).filter(w=>w&&w.def)}
function allPersonalWords(){return Array.isArray(S.personalWords)?S.personalWords:[]}
function openCollections(){tab="practice";regionalMode=false;practiceScreen="collections";collectionSelected=null;collectionQuery="";render();window.scrollTo(0,0)}
function openCollection(id){if(!collectionById(id))return;collectionSelected=id;collectionQuery="";render();window.scrollTo(0,0)}
function collectionPage(){
 const selected=collectionById(collectionSelected);
 if(!selected)return '<button class="smallbtn" data-act="collectionback">Retour aux jeux</button><div class="section-head collection-heading"><h1>Collections personnelles</h1><button class="iconbtn" data-act="collectionnew" aria-label="Nouvelle collection">'+icon("plus")+'</button></div><button class="primary" data-act="collectionnew">Créer une collection</button><div class="region-items">'+(collections().length?collections().map(c=>'<button class="region-card" data-act="collectionopen:'+c.id+'">'+icon("library")+'<div><h2>'+esc(c.name)+'</h2><p>'+collectionWords(c).length+(collectionWords(c).length===1?' mot':' mots')+'</p></div>'+icon("chevron")+'</button>').join(""):'<div class="empty">Ajoute des mots de ton choix depuis le dictionnaire ou crée tes propres fiches.</div>')+'</div>';
 const words=collectionWords(selected);
 return '<button class="smallbtn" data-act="collectionback">Retour aux collections</button><div class="section-head collection-heading"><h1>'+esc(selected.name)+'</h1><button class="iconbtn" data-act="collectionrename:'+selected.id+'" aria-label="Renommer la collection">'+icon("pencil")+'</button></div><div class="collection-actions"><button class="primary" data-act="collectionadd:'+selected.id+'">Ajouter des mots</button><button class="secondary" data-act="personalnew:'+selected.id+'">Créer un mot</button></div><div class="regional-tabs"><button class="filter active" data-act="collectionplayall:'+selected.id+'" '+(!words.length?"disabled":"")+'>Jouer avec toute la collection</button></div>'+levelSelector(words)+'<div class="games-list">'+gameCards(words,null,selected.id)+'</div><section class="section"><h2>'+words.length+(words.length===1?' mot':' mots')+'</h2><div class="region-items">'+(words.length?words.map(w=>'<div class="wordrow collection-row"><button data-act="collectiondetail:'+w.id+'"><strong>'+esc(w.word)+'</strong><small>'+esc(w.def)+'</small></button><button class="iconbtn" data-act="collectionremove:'+selected.id+':'+w.id+'" aria-label="Retirer '+esc(w.word)+'">'+icon("close")+'</button></div>').join(""):'<div class="empty">Ta collection est vide.</div>')+'</div></section>';
}
function createCollectionDialog(renameId=null,addWordId=null){
 const c=collectionById(renameId);
 modal(c?"Renommer la collection":"Nouvelle collection","",'<label class="regional-edit-label" for="collection-name">Nom</label><input class="search" id="collection-name" maxlength="60" value="'+esc(c?.name||"")+'" placeholder="Ex. Mots à retenir"><button class="primary" style="margin-top:13px" data-act="collectionsave:'+(renameId||"new")+':'+(addWordId||"")+'">Enregistrer</button>');
}
function saveCollection(id,wordId){
 const field=$("#collection-name"),name=field?.value.trim();if(!name){toast("Donne un nom à la collection.");return}
 const c=collectionById(id);
 if(c)c.name=name;
 else {const item={id:"c-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),name,ids:wordId?[wordId]:[]};collections().push(item);if(tab==="practice"&&practiceScreen==="collections")collectionSelected=item.id}
 save();closeModal();render();toast("Collection enregistrée");
}
function searchCollectionResults(c,query){
 const q=normWord(query),all=[...WORDS,...Object.keys(REGIONS).flatMap(regionWords),...allPersonalWords()].filter(w=>w.def);
 if(!q)return '<p class="muted" style="padding:10px 0">Recherche un mot pour l’ajouter.</p>';
 const matches=all.filter(w=>normWord(w.word).includes(q)||normWord(w.def).includes(q)).sort((a,b)=>(normWord(a.word)===q?-2:normWord(a.word).startsWith(q)?-1:0)-(normWord(b.word)===q?-2:normWord(b.word).startsWith(q)?-1:0)).slice(0,60);
 return matches.length?matches.map(w=>'<button class="wordrow collection-search-item" data-act="collectiontoggle:'+c.id+':'+w.id+'"><span><strong>'+esc(w.word)+'</strong><small>'+esc(w.def)+'</small></span>'+icon(c.ids.includes(w.id)?"check":"plus")+'</button>').join(""):'<div class="empty">Aucun résultat</div>';
}
function openCollectionSearch(id){
 const c=collectionById(id);if(!c)return;
 modal("Ajouter des mots",c.name,'<input class="search" type="search" id="collection-search" placeholder="Mot ou définition" autocomplete="off"><div class="region-items collection-search-results" id="collection-search-results">'+searchCollectionResults(c,"")+'</div>');
 $("#collection-search")?.addEventListener("input",e=>{$("#collection-search-results").innerHTML=searchCollectionResults(c,e.target.value)});
}
function toggleCollectionWord(cId,wId){
 const c=collectionById(cId),w=getWord(wId);if(!c||!w?.def)return;
 const exists=c.ids.includes(wId);c.ids=exists?c.ids.filter(x=>x!==wId):[...c.ids,wId];save();
 const search=$("#collection-search");if(search){$("#collection-search-results").innerHTML=searchCollectionResults(c,search.value);const main=app.querySelector("main");if(tab==="practice"&&practiceScreen==="collections"&&main)mountPage('<main class="shell"><div class="fade">'+collectionPage()+'</div></main>');}
 else {closeModal();render();toast(exists?"Mot retiré":"Mot ajouté")}
}
function addToCollection(wId){
 const w=getWord(wId);if(!w?.def)return;
 modal("Ajouter à une collection",w.word,'<div class="region-items">'+collections().map(c=>'<button class="setting" data-act="collectiontoggle:'+c.id+':'+wId+'"><span>'+esc(c.name)+'</span>'+icon(c.ids.includes(wId)?"check":"plus")+'</button>').join("")+'</div><button class="primary" style="margin-top:13px" data-act="collectionnewfor:'+wId+'">Nouvelle collection</button>');
}
function personalDialog(id){
 if(!collectionById(id))return;
 modal("Créer un mot","",'<label class="regional-edit-label" for="personal-word">Mot</label><input class="search" id="personal-word" maxlength="100"><label class="regional-edit-label" for="personal-def">Définition</label><textarea class="search regional-definition" id="personal-def" rows="4"></textarea><label class="regional-edit-label" for="personal-syn">Synonyme (facultatif)</label><input class="search" id="personal-syn"><label class="regional-edit-label" for="personal-example">Exemple avec ___ (facultatif)</label><input class="search" id="personal-example" placeholder="Une phrase avec ___"><label class="regional-edit-label" for="personal-level">Niveau</label><select class="search" id="personal-level">'+LEVELS.map((l,i)=>'<option value="'+l+'" '+(l==="moyen"?"selected":"")+'>'+LEVEL_NAMES[i]+'</option>').join("")+'</select><button class="primary" data-act="personalsave:'+id+'" style="margin-top:14px">Enregistrer</button>');
}
function savePersonal(id){
 const c=collectionById(id),word=$("#personal-word")?.value.trim(),def=$("#personal-def")?.value.trim();if(!c||!word||!def){toast("Indique un mot et sa définition.");return}
 const existing=allPersonalWords().find(w=>normWord(w.word)===normWord(word));
 if(existing){if(!c.ids.includes(existing.id))c.ids.push(existing.id);save();closeModal();render();toast("Mot déjà présent");return}
 const w={id:"personal-"+Date.now()+"-"+Math.random().toString(36).slice(2,6),word,def,syn:$("#personal-syn")?.value.trim()||"",phrase:$("#personal-example")?.value.includes("___")?$("#personal-example").value.trim():"",pos:"mot personnel",level:"personnel",difficulty:$("#personal-level")?.value||"moyen",personal:true,ant:""};
 (S.personalWords??=[]).push(w);c.ids.push(w.id);save();closeModal();render();toast("Mot créé");
}
function collectionDetail(id){
 const w=getWord(id);if(!w)return;
 if(w.region){editRegionWord(id);return}
 modal(w.word,w.def,(w.syn?'<p class="muted">Synonyme : '+esc(w.syn)+'</p>':"")+(w.phrase?'<p>'+esc(w.phrase.replace("___",w.word.toLowerCase()))+'</p>':"")+'<button class="primary" data-act="addcollection:'+w.id+'">Ajouter à une collection</button>');
}
function startCollection(id,t){
 const c=collectionById(id);if(!c)return;const ws=collectionWords(c);
 if(t==="all"){newQuiz(ws,"shuffle",c.name,null,0,{practice:true,historyKey:c.id,sourcePool:ws,collection:true});return}
 startPractice(ws,t,c.name);
}
paths.plus='<path d="M12 5v14M5 12h14"/>';
paths.bookmark='<path d="M6 3h12v18l-6-4-6 4z"/>';
// Extra contrast pairs keep regional nuance games useful in every level.
REGIONAL_NUANCES.geneve.push(
 ["Bignole","Cogne","La personne chargée de la loge et de l'entretien de l'immeuble est une…","Bignole : concierge; cogne : policier."],
 ["Cafiot","Cassin","Une personne particulièrement petite, et non une marque de choc, est un…","Cafiot : personne de petite taille; cassin : bleu."],
 ["Cauque","Jacasse","Le surnom familier ancien d'une femme âgée est…","Cauque désigne une femme âgée; jacasse une personne bavarde."],
 ["Jacasse","Cauque","Une personne particulièrement bavarde est une…","Jacasse insiste sur le bavardage."],
 ["Burlingue","Pageot","Le lieu dans lequel une personne travaille à ses dossiers est un…","Burlingue : bureau; pageot : lit."],
 ["Châcholer","Bassiner","Entourer d'attentions et dorloter quelqu'un, c'est…","Châcholer signifie choyer; bassiner importuner."],
 ["Bassiner","Châcholer","Importuner quelqu'un en répétant les mêmes propos, c'est…","Bassiner : importuner."],
 ["Cabusse","Cardon","Une laitue dont les feuilles forment une pomme est une…","Cabusse : laitue pommée; cardon : légume à côtes."],
 ["Cardon","Cabusse","Le légume à côtes charnues typique de Genève est le…","Cardon se distingue de la laitue pommée."],
 ["Coitron","Tasson","La petite limace grisâtre est un…","Coitron : limace; tasson : blaireau."],
 ["Tasson","Coitron","Le blaireau se nomme…","Tasson : blaireau."],
 ["Pleuviner","Bouillon","Pleuvoir légèrement, par gouttes fines, c'est…","Pleuviner décrit une faible pluie; bouillon une forte averse."],
 ["Grimpion","Glandu","Celui qui cherche à gravir la hiérarchie est un…","Grimpion : arriviste; glandu : fainéant."],
 ["Glandu","Grimpion","Celui qui ne fait pas grand-chose est un…","Glandu : fainéant."],
 ["Ribouldinguer","Piffer","Faire la fête bruyamment, c'est…","Ribouldinguer : faire la fête; piffer : supporter ou apprécier."],
 ["Rabistouquer","Caboler","Faire une réparation sommaire, c'est…","Rabistouquer répare; caboler bosselle."],
 ["Stamm","Troquet","La table ou le lieu où des habitués se retrouvent régulièrement, c'est le…","Stamm concerne le groupe d'habitués; troquet désigne le café."],
 ["Tocante","Péclot","Une montre en argot, sans indication qu'elle fonctionne mal, se nomme…","Tocante : montre; péclot : montre ou vélo en mauvais état."],
 ["Grolles","Schlaps","Des chaussures souvent usées que l'on porte dehors, ce sont des…","Grolles : chaussures; schlaps : pantoufles."],
 ["Schlaps","Grolles","Des chaussures spécialement destinées à l'intérieur, ce sont des…","Schlaps : pantoufles."],
 ["Longeole","Cardon","La saucisse genevoise de porc parfumée au fenouil est la…","Longeole : saucisse; cardon : légume."],
 ["Mégot","Bifton","Le reste d'une cigarette est un…","Mégot : reste de cigarette; bifton : billet."],
 ["Bifton","Mégot","Un billet de banque, en argot, est un…","Bifton : billet."]
);
REGIONAL_NUANCES.vaud.push(
 ["Boguet","Caisse à savon","Un petit vélomoteur muni d'un moteur est un…","Boguet : vélomoteur; caisse à savon : petit véhicule sans moteur."],
 ["Caisse à savon","Boguet","Un petit véhicule sans moteur qui descend une pente est une…","Caisse à savon : véhicule sans moteur."],
 ["Boucan","Bouélée","Un bruit collectif ou un vacarme est un…","Boucan : vacarme; bouélée : cri fort."],
 ["Bouélée","Boucan","Un cri poussé très fort est une…","Bouélée est le cri particulier; boucan désigne un vacarme."],
 ["Bousilleur","Bracaillon","Une personne qui détériore ce qu'elle manipule est un…","Bousilleur insiste sur les dommages; bracaillon sur le mauvais bricolage."],
 ["Pintocher","Ruper","Boire en quantité, souvent de l'alcool, c'est…","Pintocher : boire; ruper : manger."],
 ["Ruper","Pintocher","Manger dans le langage familier, c'est…","Ruper concerne la nourriture."],
 ["Requinquer","Béder","Rendre des forces à quelqu'un, c'est…","Requinquer redonne des forces; béder signifie échouer."],
 ["Rebouiller","Panosser","Farfouiller dans le contenu d'un tiroir ou d'un récipient, c'est…","Rebouiller remue; panosser nettoie le sol."],
 ["Jaquette","Lavette","Un gilet en tricot est une…","Jaquette : vêtement; lavette : chiffon."],
 ["Lavette","Jaquette","Un petit linge destiné au nettoyage est une…","Lavette : chiffon."],
 ["Galetas","Capite","Le grenier dans les combles d'une maison est un…","Galetas : grenier; capite : abri de vigne."],
 ["Capite","Galetas","Le petit abri construit dans une vigne est une…","Capite désigne un abri de vigne."],
 ["Gicler","Goillasser","Jaillir en projetant du liquide, c'est…","Gicler : jaillir; goillasser : patauger."],
 ["Goillasser","Gicler","Patauger dans l'eau, c'est…","Goillasser concerne le déplacement dans l'eau."],
 ["Tantinet","Tapée","Une très petite quantité est un…","Tantinet : petite quantité; tapée : grande quantité."],
 ["Tapée","Tantinet","Une grande quantité est une…","Tapée : grande quantité."],
 ["Gnognotte","Fourbi","Une chose de peu d'importance, c'est de la…","Gnognotte désigne une broutille; fourbi un ensemble d'affaires."],
 ["Fourbi","Gnognotte","Un ensemble d'affaires ou d'objets en désordre est un…","Fourbi : ensemble d'affaires."],
 ["Tronche","Piaute","La tête ou le visage, familièrement, c'est la…","Tronche : tête; piaute : jambe."],
 ["Piaute","Tronche","La jambe, dans le parler familier, c'est la…","Piaute : jambe."]
);
NUANCE_ROWS.push(...`
consentir|acquiescer|Elle accepte volontairement de prendre part à l'expérience : elle va y ___.|Consentir concerne l'acceptation volontaire; acquiescer manifeste un accord.
acquiescer|consentir|D'un signe de tête, il indique qu'il approuve ce qui vient d'être dit : il va ___.|Acquiescer manifeste directement l'assentiment.
prévenir|avertir|Pour empêcher qu'un accident survienne, on souhaite le ___.|Prévenir peut signifier empêcher par anticipation; avertir signifie signaler.
supposer|présumer|Pour simplifier un raisonnement, admettons provisoirement une proposition : nous allons la ___.|Supposer pose une condition; présumer indique une probabilité fondée sur des éléments.
présumer|supposer|En droit, on tient généralement une situation pour vraie jusqu'à preuve contraire : il s'agit de la ___.|Présumer signifie considérer comme établi ou probable en attendant vérification.
implicite|explicite|Une idée comprise sans être formulée directement est ___.|Implicite : non formulé; explicite : formulé clairement.
expliciter|insinuer|Il veut rendre directement formulée une idée jusque-là sous-entendue : il va l'___.|Expliciter rend clair; insinuer suggère indirectement.
attester|étayer|Le témoin certifie sa présence à une date donnée : il vient l'___.|Attester confirme un fait; étayer apporte un soutien à une argumentation.
étayer|attester|Elle renforce sa thèse en ajoutant plusieurs preuves : elle veut l'___.|Étayer consiste à soutenir une affirmation par des éléments.
récuser|réfuter|Le justiciable conteste l'impartialité du juge et demande qu'il soit écarté : il veut le ___.|Récuser consiste à refuser ou écarter une personne ou une autorité; réfuter démontre l'erreur d'un argument.
réfuter|récuser|À l'aide d'une preuve contradictoire, elle démontre qu'une affirmation est fausse : elle va la ___.|Réfuter vise la validité d'une affirmation.
invalider|infirmer|Le formulaire ne respecte pas les conditions requises : il faut l'___.|Invalider ôte la validité; infirmer contredit ou renverse une conclusion.
infirmer|invalider|Les observations nouvelles contredisent l'hypothèse initiale : elles viennent l'___.|Infirmer signifie montrer qu'une affirmation est mal fondée ou la contredire.
abroger|déroger|Une autorité supprime définitivement un texte juridique : elle l'___.|Abroger supprime une règle; déroger fait exception à son application.
déroger|abroger|Une décision autorise exceptionnellement à s'écarter d'une règle maintenue : elle permet d'y ___.|Déroger ne supprime pas la règle générale.
simultané|concomitant|Deux départs à la seconde près sont ___.|Simultané insiste sur le même instant.
circonscrire|circonvenir|Délimiter avec précision la zone de recherche, c'est la ___.|Circonscrire délimite; circonvenir cherche à gagner quelqu'un par des procédés intéressés.
circonvenir|circonscrire|Gagner une personne par des manœuvres trompeuses ou intéressées, c'est la ___.|Circonvenir concerne la personne que l'on influence.
césure|enjambement|Une coupure rythmique principale à l'intérieur d'un vers est une ___.|Césure : coupure interne; enjambement : phrase qui déborde sur le vers suivant.
enjambement|césure|Une proposition se poursuit au vers suivant sans pause à la fin du premier : c'est un ___.|Enjambement déborde la limite du vers.
assonance|allitération|La répétition d'un même son vocalique dans plusieurs mots est une ___.|Assonance : voyelles; allitération : consonnes.
allitération|assonance|La répétition d'un même son consonantique est une ___.|Allitération : consonnes.
antiphrase|euphémisme|Dire « Quel génie ! » pour blâmer une maladresse est une ___.|L'antiphrase dit le contraire de ce que l'on pense; l'euphémisme atténue.
euphémisme|antiphrase|Dire « il nous a quittés » à la place de « il est mort » est un ___.|L'euphémisme adoucit une réalité difficile.
anaphore|épiphore|Répéter un même groupe de mots au début de phrases successives, c'est une ___.|Anaphore au début; épiphore à la fin.
épiphore|anaphore|Répéter le même groupe de mots à la fin de phrases successives, c'est une ___.|Épiphore en fin de séquence.
oxymore|antithèse|Associer deux termes contradictoires dans un même groupe, comme « obscure clarté », constitue un ___.|Oxymore associe étroitement deux termes; antithèse oppose deux idées.
paralogisme|sophisme|Un raisonnement faux commis sans intention de tromper est un ___.|Paralogisme : erreur de raisonnement non intentionnelle; sophisme : argument trompeur.
sophisme|paralogisme|Un argument fallacieux présenté volontairement comme une preuve est un ___.|Sophisme souligne le caractère trompeur de l'argument.
dystopie|utopie|Le récit décrit une société imaginaire où les conditions de vie sont profondément indésirables : c'est une ___.|Dystopie : société dégradée; utopie : idéal imaginé.
utopie|dystopie|Une société idéale imaginaire, conçue comme modèle, est une ___.|L'utopie représente un idéal; la dystopie un monde indésirable.
hétérodoxie|orthodoxie|L'écart avec les doctrines dominantes dans un domaine relève de l'___.|Hétérodoxie : écart; orthodoxie : conformité.
orthodoxie|hétérodoxie|La conformité aux doctrines tenues pour établies relève de l'___.|Orthodoxie : conformité à la doctrine reçue.
déterminisme|fatalisme|La thèse selon laquelle les événements dépendent de causes antérieures est le ___.|Déterminisme explique par des causes; fatalisme suppose le destin inévitable.
fatalisme|déterminisme|L'attitude consistant à penser que le destin s'accomplira quoi que l'on fasse relève du ___.|Fatalisme : destin inévitable.
prosopopée|personnification|Faire parler un mort ou une entité absente comme s'il était présent, c'est une ___.|La prosopopée donne la parole; la personnification attribue des traits humains.
litote|euphémisme|Dire « ce n'est pas mauvais » pour faire entendre que c'est excellent est une ___.|La litote laisse entendre plus qu'elle ne dit; l'euphémisme atténue.
subduction|obduction|Lorsqu'une plaque lithosphérique s'enfonce sous une autre, il s'agit de ___.|Subduction : plongée d'une plaque; obduction : chevauchement de lithosphère océanique sur un continent.
obduction|subduction|Lorsqu'un fragment de lithosphère océanique est charrié sur la marge d'un continent, c'est une ___.|Obduction : mise en place sur le continent.
anticlinal|synclinal|Un pli dont les couches les plus anciennes se trouvent au cœur est un ___.|Anticlinal : couches anciennes au cœur; synclinal : couches récentes.
synclinal|anticlinal|Un pli dont les couches les plus récentes se trouvent au cœur est un ___.|Synclinal : couches récentes au cœur.
autophagie|apoptose|La cellule dégrade et recycle ses propres composants par ___.|Autophagie : recyclage de composants; apoptose : mort cellulaire programmée.
apoptose|autophagie|Un processus organisé de mort cellulaire est l'___.|L'apoptose est une forme de mort cellulaire programmée.
paronymie|homonymie|Des mots de forme proche mais non identique illustrent la ___.|Paronymie : ressemblance formelle; homonymie : identité de forme selon le cas.
`.trim().split("\n").map(l=>l.split("|")));
