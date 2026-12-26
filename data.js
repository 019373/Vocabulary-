const BOOKS = [
{id:"juste",title:"Le mot juste",subtitle:"S'exprimer avec précision",description:"Des mots utiles pour nuancer, argumenter et dire exactement ce que tu penses.",color:"#c1d6be",icon:"✒",chapters:[
{title:"Dire avec précision",desc:"Des mots soutenus mais utiles au quotidien.",data:`
Tacite|adj.|soutenu|Qui est compris sans être formulé explicitement.|implicite|explicite|Un accord ___ s'est établi entre eux.
Pérenne|adj.|soutenu|Qui est destiné à durer dans le temps.|durable|éphémère|Ils recherchent une solution ___.
Succinct|adj.|courant|Qui s'exprime en peu de mots, sans détails inutiles.|concis|prolixe|Son compte rendu est ___.
Plausible|adj.|courant|Qui paraît possible ou crédible.|vraisemblable|invraisemblable|Cette hypothèse semble ___.
Circonspect|adj.|soutenu|Qui agit avec prudence avant de se prononcer.|prudent|imprudent|Face à cette nouvelle, il reste ___.
Élucider|v.|soutenu|Rendre clair ce qui était obscur ou mystérieux.|éclaircir|obscurcir|Il cherche à ___ cette affaire.
Corroborer|v.|soutenu|Apporter des éléments qui renforcent une affirmation.|confirmer|contredire|Ces observations viennent ___ sa théorie.
Inéluctable|adj.|soutenu|Qu'on ne peut éviter.|inévitable|évitable|Le changement paraissait ___.
`},
{title:"Les nuances du jugement",desc:"Qualifier une idée ou une décision.",data:`
Péremptoire|adj.|soutenu|Qui affirme sans laisser place à la discussion.|catégorique|nuancé|Son ton ___ a fermé le débat.
Fallacieux|adj.|soutenu|Qui trompe en donnant une apparence de vérité.|trompeur|honnête|Ce raisonnement est ___.
Arbitraire|adj.|courant|Qui repose sur une décision sans justification objective.|injustifié|justifié|Ce choix paraît ___.
Pertinent|adj.|courant|Qui convient précisément au sujet traité.|approprié|hors sujet|Ton exemple est particulièrement ___.
Pondéré|adj.|soutenu|Qui fait preuve de mesure et d'équilibre.|mesuré|excessif|Son avis est ___.
Spécieux|adj.|soutenu|Qui séduit par une apparence trompeuse de justesse.|captieux|fondé|Il a avancé un argument ___.
Lapidaire|adj.|soutenu|Très bref et souvent tranchant dans son expression.|laconique|développé|Sa réponse, ___, a surpris tout le monde.
Dithyrambique|adj.|soutenu|Qui exprime des louanges excessives.|élogieux|critique|Le commentaire était ___.
`},
{title:"Penser et raisonner",desc:"Les outils du raisonnement.",data:`
Postulat|n. m.|soutenu|Proposition admise au départ d'un raisonnement sans démonstration.|prémisse||Le modèle repose sur ce ___.
Inférence|n. f.|soutenu|Opération qui permet de tirer une conclusion à partir de données.|déduction||Cette conclusion résulte d'une ___.
Antinomie|n. f.|soutenu|Opposition entre deux principes ou propositions incompatibles.|contradiction|compatibilité|Une ___ oppose ces deux principes.
Dichotomie|n. f.|soutenu|Division d'un ensemble en deux parties distinctes.|partition||Cette ___ simplifie abusivement la question.
Conjecture|n. f.|soutenu|Supposition formulée sans preuve suffisante.|hypothèse|certitude|Il ne propose qu'une ___.
Réfuter|v.|soutenu|Montrer qu'une affirmation ou un raisonnement est faux.|invalider|confirmer|Elle tente de ___ cet argument.
Prémisse|n. f.|soutenu|Proposition à partir de laquelle on construit un raisonnement.|proposition||La ___ initiale était erronée.
Apodictique|adj.|rare|Qui présente un caractère de nécessité ou de certitude absolue.|indubitable|incertain|Il adopte un ton ___ dans sa démonstration.
`},
{title:"Dire sans s'étendre",desc:"L'art de la concision.",data:`
Laconique|adj.|soutenu|Qui s'exprime de manière très brève.|bref|verbeux|Son message est resté ___.
Prolixe|adj.|soutenu|Qui utilise plus de mots que nécessaire.|bavard|concis|L'orateur devient ___.
Éloquent|adj.|courant|Qui s'exprime avec force et aisance.|expressif|inexpressif|Son geste est particulièrement ___.
Disert|adj.|soutenu|Qui parle avec facilité et une certaine abondance.|loquace|taciturne|Cet invité est très ___.
Verbeux|adj.|soutenu|Qui contient une abondance de paroles inutiles.|prolixe|succinct|Le texte est trop ___.
Lapalissade|n. f.|soutenu|Affirmation dont l'évidence la rend inutile.|évidence||Cette remarque est une ___.
Épure|n. f.|soutenu|Dessin représentant avec précision les lignes essentielles d'un ouvrage.|tracé||L'architecte présente une ___.
Ellipse|n. f.|soutenu|Omission d'éléments que le contexte permet de comprendre.|omission||Cette phrase contient une ___.
`},
{title:"Douter et envisager",desc:"Exprimer l'incertitude avec finesse.",data:`
Dubitatif|adj.|soutenu|Qui manifeste du doute.|sceptique|convaincu|Il demeure ___ devant cette promesse.
Équivoque|adj.|soutenu|Qui peut recevoir plusieurs interprétations.|ambigu|univoque|Le message est ___.
Aléatoire|adj.|courant|Qui dépend du hasard ou d'événements incertains.|hasardeux|prévisible|Le résultat reste ___.
Hypothétique|adj.|courant|Qui n'est envisagé qu'à titre de supposition.|supposé|avéré|Ce scénario est encore ___.
Velléité|n. f.|soutenu|Intention faible qui ne se traduit pas nécessairement en actes.|envie||Sa volonté de partir n'est qu'une ___.
Supputer|v.|soutenu|Estimer ou calculer approximativement.|évaluer||On peut ___ le coût des travaux.
Précaire|adj.|courant|Dont la stabilité ou la durée n'est pas assurée.|fragile|stable|Son équilibre financier demeure ___.
Indéfectible|adj.|soutenu|Qui ne faiblit pas ou ne fait jamais défaut.|inébranlable|instable|Leur amitié est ___.
`},
{title:"Des verbes plus précis",desc:"Remplacer les formulations vagues.",data:`
Préconiser|v.|soutenu|Recommander une mesure ou une manière d'agir.|recommander|déconseiller|Le rapport vient ___ une réforme.
Prétexter|v.|courant|Invoquer une raison pour dissimuler un motif réel.|invoquer||Il préfère ___ un rendez-vous.
Exacerber|v.|soutenu|Rendre une sensation ou une opposition plus intense.|aggraver|apaiser|Cette décision risque d'___ les tensions.
Pallier|v.|soutenu|Remédier à un défaut ou une difficulté, souvent provisoirement.|compenser||Ce dispositif vise à ___ le manque de moyens.
Entériner|v.|soutenu|Donner une approbation officielle à une décision.|ratifier|annuler|Le vote va ___ la proposition.
Ériger|v.|soutenu|Élever ou établir quelque chose en principe ou en institution.|établir|abattre|Il souhaite ___ cette règle en principe.
Concilier|v.|courant|Rendre compatibles des éléments qui paraissent opposés.|harmoniser|opposer|Comment ___ ces deux intérêts ?
Éluder|v.|soutenu|Éviter habilement de répondre ou d'affronter une question.|esquiver|affronter|Il essaie d'___ la question.
`},
{title:"Les mots proches",desc:"Distinguer des sens que l'on confond.",data:`
Inhérent|adj.|soutenu|Qui appartient à la nature même d'une chose.|intrinsèque|extérieur|Ce risque est ___ à l'activité.
Immanent|adj.|soutenu|Qui réside dans l'être ou la chose elle-même.|intérieur|transcendant|Le principe est ___ à la matière.
Fortuit|adj.|soutenu|Qui arrive par hasard, sans intention préalable.|accidentel|volontaire|Leur rendez-vous est ___.
Opportun|adj.|soutenu|Qui survient ou convient au bon moment.|approprié|inopportun|Son conseil est ___.
Notable|adj.|courant|Qui mérite d'être remarqué en raison de son importance.|remarquable|insignifiant|Il y a un progrès ___.
Notoire|adj.|soutenu|Qui est connu d'un grand nombre de personnes.|manifeste|secret|C'est un fait ___.
Officieux|adj.|soutenu|Qui est communiqué sans caractère officiel.|informel|officiel|Le résultat demeure ___.
Ostensif|adj.|soutenu|Qui est montré de façon évidente et volontaire.|démonstratif|discret|Son geste était ___.
`},
{title:"Décrire le changement",desc:"Nommer ce qui évolue.",data:`
Latent|adj.|soutenu|Qui existe sans se manifester ouvertement.|caché|manifeste|Ce conflit reste ___.
Transitoire|adj.|soutenu|Qui ne dure que pendant le passage d'un état à un autre.|temporaire|permanent|L'arrangement est ___.
Insidieux|adj.|soutenu|Qui se développe de manière discrète et dangereuse.|sournois|manifeste|Le phénomène est ___.
Erratique|adj.|soutenu|Qui suit une évolution irrégulière et difficile à prévoir.|irrégulier|stable|Son comportement est ___.
Incipient|adj.|rare|Qui commence à se manifester.|naissant||Un mouvement ___ inquiète les observateurs.
Résurgence|n. f.|soutenu|Réapparition d'un phénomène qui semblait avoir disparu.|réapparition|disparition|On observe une ___ de ces idées.
Déclin|n. m.|courant|Diminution progressive de la force ou de l'importance.|régression|essor|Le secteur connaît un ___.
Mue|n. f.|courant|Transformation profonde ou renouvellement d'un état.|mutation||L'organisation traverse une ___.
`},
{title:"Les figures du discours",desc:"Comprendre les procédés d'expression.",data:`
Litote|n. f.|soutenu|Figure qui dit moins pour faire entendre davantage.|||Dire « ce n'est pas mauvais » peut être une ___.
Euphémisme|n. m.|soutenu|Expression qui atténue une réalité jugée brutale ou désagréable.|atténuation||Parler de disparition pour évoquer la mort est un ___.
Hyperbole|n. f.|courant|Figure qui exagère volontairement une idée.|exagération|atténuation|« Mourir de faim » est une ___.
Antiphrase|n. f.|soutenu|Expression qui dit le contraire de ce que l'on veut faire comprendre.|||Ce compliment ironique est une ___.
Oxymore|n. m.|soutenu|Association de deux termes dont les sens s'opposent.|||« Obscure clarté » est un ___.
Périphrase|n. f.|soutenu|Expression composée de plusieurs mots qui désigne une chose au lieu de la nommer directement.|circonlocution||« La Ville Lumière » est une ___.
Anaphore|n. f.|soutenu|Répétition d'un mot ou groupe de mots au début de phrases successives.|||Le poème repose sur une ___.
Aposiopèse|n. f.|rare|Interruption volontaire d'une phrase dont la suite est laissée à deviner.|réticence||L'interruption expressive constitue une ___.
`},
{title:"La force des idées",desc:"Décrire un argument et ses effets.",data:`
Prégnant|adj.|soutenu|Qui s'impose fortement à l'esprit.|marquant|insignifiant|Ce souvenir est encore ___.
Subversif|adj.|soutenu|Qui remet en cause un ordre ou un système établi.|contestataire|conformiste|Son discours est ___.
Incisif|adj.|soutenu|Qui frappe par sa netteté ou sa vigueur.|percutant|fade|Le journaliste est ___ dans son analyse.
Sagace|adj.|soutenu|Qui comprend rapidement et avec finesse.|perspicace|obtus|Son observation était ___.
Pragmatique|adj.|courant|Qui privilégie les résultats concrets et l'efficacité pratique.|réaliste|idéaliste|Il adopte un choix ___.
Dogmatique|adj.|soutenu|Qui présente des opinions comme des vérités incontestables.|rigide|ouvert|Son raisonnement est ___.
Sibyllin|adj.|soutenu|Dont le sens est mystérieux ou difficile à saisir.|énigmatique|clair|Le communiqué était ___.
Édifiant|adj.|soutenu|Qui donne une leçon morale ou révèle quelque chose de significatif.|instructif||Ce récit est ___.
`},
{title:"Parler avec élégance",desc:"Un langage fin et naturel.",data:`
Urbanité|n. f.|soutenu|Politesse raffinée dans les relations sociales.|courtoisie|grossièreté|Il les a reçus avec ___.
Affable|adj.|soutenu|Qui accueille les autres avec amabilité.|aimable|revêche|Le professeur est particulièrement ___.
Diligent|adj.|soutenu|Qui accomplit une tâche avec soin et rapidité.|empressé|négligent|Ce collaborateur est ___.
Déférence|n. f.|soutenu|Respect manifesté à l'égard de quelqu'un.|respect|irrespect|Elle s'adresse à lui avec ___.
Magnanime|adj.|soutenu|Qui se montre généreux et indulgent envers autrui, notamment un adversaire.|généreux|mesquin|Le vainqueur est resté ___.
Bienséance|n. f.|soutenu|Conformité aux usages de politesse et de convenance.|convenance|indécence|Ce geste contrevient à la ___.
Aménité|n. f.|soutenu|Douceur et agrément dans les manières de s'adresser à autrui.|amabilité|rudesse|Il l'a accueilli avec ___.
Prévenance|n. f.|soutenu|Attention qui consiste à anticiper les besoins d'autrui.|sollicitude|indifférence|Elle agit avec ___.
`},
]},
{id:"esprit",title:"L'esprit humain",subtitle:"Comprendre ce que l'on ressent",description:"Les sentiments, les tempéraments et les relations.",color:"#dfc1ce",icon:"✿",chapters:[
{title:"Les émotions subtiles",desc:"Donner un nom à ce que l'on ressent.",data:`
Mélancolie|n. f.|courant|Tristesse douce et persistante, parfois sans cause précise.|spleen|joie|Une certaine ___ s'empara de lui.
Dépit|n. m.|courant|Sentiment mêlé d'irritation et de déception.|amertume|satisfaction|Il agit par ___.
Émoi|n. m.|soutenu|Trouble émotionnel soudain.|trouble|calme|Cette nouvelle provoqua un grand ___.
Langueur|n. f.|soutenu|État d'affaiblissement associé à une lassitude ou une tristesse.|abattement|vigueur|Une profonde ___ s'installa.
Sérénité|n. f.|courant|Calme profond de l'esprit.|quiétude|agitation|Il a retrouvé sa ___.
Allégresse|n. f.|soutenu|Joie vive et expansive.|jubilation|tristesse|La foule manifesta son ___.
Ressentiment|n. m.|courant|Amertume durable causée par une offense ou une injustice.|rancœur|pardon|Il conserve du ___.
Saisissement|n. m.|soutenu|Trouble intense provoqué par une émotion soudaine.|stupeur||Un ___ le fit rester immobile.
`},
{title:"Les tempéraments",desc:"Décrire le caractère sans approximation.",data:`
Taciturne|adj.|soutenu|Qui parle peu et reste souvent silencieux.|silencieux|loquace|Il devient ___ en société.
Versatile|adj.|soutenu|Qui change facilement d'opinion ou d'attitude.|inconstant|constant|Son jugement est ___.
Nonchalant|adj.|courant|Qui manque d'empressement ou d'énergie dans son attitude.|indolent|empressé|Il est resté ___.
Acariâtre|adj.|soutenu|Qui est d'un caractère difficile, aigri et querelleur.|irascible|aimable|Le voisin est ___.
Flegmatique|adj.|soutenu|Qui conserve son calme et manifeste peu ses émotions.|impassible|emporté|Il est demeuré ___ malgré la dispute.
Lunatique|adj.|courant|Dont l'humeur change fréquemment.|inconstant|stable|Son caractère est ___.
Placide|adj.|soutenu|Qui conserve un calme tranquille.|paisible|agité|Le chien était ___.
Ombrageux|adj.|soutenu|Qui se défie facilement des autres et s'offense vite.|susceptible|confiant|Il se montre ___.
`},
{title:"Les relations humaines",desc:"Nommer les liens et les attitudes.",data:`
Connivence|n. f.|soutenu|Entente discrète entre des personnes.|complicité||Ils échangent un regard de ___.
Émulation|n. f.|soutenu|Sentiment qui pousse à égaler ou dépasser les autres par leurs exemples.|rivalité||Le groupe suscite une saine ___.
Ascendant|n. m.|soutenu|Influence morale exercée sur une autre personne.|influence||Il exerce un grand ___ sur ses amis.
Altruisme|n. m.|courant|Disposition à agir pour le bien d'autrui.|générosité|égoïsme|Elle agit par ___.
Misanthropie|n. f.|soutenu|Aversion ou méfiance générale envers le genre humain.|asocialité|philanthropie|Sa ___ le pousse à vivre isolé.
Empathie|n. f.|courant|Capacité à comprendre ce que ressent autrui.|compréhension|indifférence|Elle écoute avec ___.
Sollicitude|n. f.|soutenu|Attention affectueuse portée à une personne.|prévenance|indifférence|Il veille sur elle avec ___.
Discorde|n. f.|soutenu|Désaccord qui entraîne une opposition durable.|mésentente|concorde|Ce sujet sème la ___.
`},
{title:"Les mécanismes de la pensée",desc:"Mieux comprendre nos attitudes mentales.",data:`
Introspection|n. f.|soutenu|Observation et analyse de ses propres états intérieurs.|examen de soi||Il pratique l'___.
Dissonance|n. f.|soutenu|Manque d'accord entre des éléments.|désaccord|harmonie|Il existe une ___ entre ses actes et ses paroles.
Idiosyncrasie|n. f.|rare|Particularité propre au comportement ou aux réactions d'un individu.|singularité||Cette ___ explique sa réaction inhabituelle.
Résilience|n. f.|courant|Capacité à se reconstruire après une épreuve.|résistance||Elle a fait preuve de ___.
Ambivalence|n. f.|soutenu|Coexistence de deux sentiments opposés envers une même chose.|dualité||Son discours traduit une ___.
Apathie|n. f.|soutenu|Absence d'énergie, de motivation ou de réaction émotionnelle.|indifférence|enthousiasme|Une profonde ___ l'envahit.
Obnubiler|v.|soutenu|Occuper l'esprit au point de troubler le jugement.|obséder||Cette idée finit par l'___.
Sublimer|v.|soutenu|Transformer une impulsion ou une expérience en expression jugée supérieure.|transcender||L'art lui permet de ___ sa douleur.
`},
]}];
BOOKS.find(b=>b.id==="esprit").chapters.push(...moreEsprit);
BOOKS.push(...moreBooks);
BOOKS.push(...expandedBooks);
BOOKS.push(...extraBooks);
BOOKS.push(...newestBooks);
BOOKS.push(...thousandBooks);
for(const b of BOOKS){b.chapters=b.chapters.map((c,i)=>({...c,id:b.id+"-"+i,words:c.data.trim().split("\n").map((line,j)=>{const [word,pos,level,def,syn,ant,phrase]=line.split("|");return {id:b.id+"-"+i+"-"+j,word,pos,level,def,syn,ant,phrase,book:b.id,chapter:b.id+"-"+i};})}));}
const WORDS=BOOKS.flatMap(b=>b.chapters.flatMap(c=>c.words));
const TYPES=[{id:"discover",name:"Découverte",desc:"Lis les mots et leurs définitions.",icon:"book"},{id:"meaning",name:"Le mot mystère",desc:"Retrouve le mot qui correspond à la définition.",icon:"search"},{id:"synonym",name:"Les mots cousins",desc:"Choisis le synonyme le plus juste.",icon:"swap"},{id:"context",name:"La phrase à compléter",desc:"Trouve le mot qui manque.",icon:"pencil"},{id:"reverse",name:"Le sens exact",desc:"Retrouve le sens d'un mot.",icon:"layers"},{id:"mixed",name:"Le défi du chapitre",desc:"Un mélange des jeux, contre-la-montre.",icon:"timer"}];
function lessons(c){return TYPES.filter(t=>(t.id!=="synonym"||c.words.filter(w=>w.syn).length>=4)&&(t.id!=="context"||!THOUSAND_LEVELS[c.words[0].id]||c.words.filter(w=>w.phrase).length>=4))}
