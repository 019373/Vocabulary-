const oppositePairs=`
tacite|explicite
pérenne|éphémère
succinct|prolixe
circonspect|imprudent
laconique|verbeux
équivoque|univoque
précaire|stable
hypothétique|avéré
officieux|officiel
immanent|transcendant
intemporel|temporel
imputrescible|putrescible
mansuétude|sévérité
pusillanime|courageux
idoine|inadéquat
impavide|craintif
apathie|dynamisme
ataraxie|agitation
inappétence|appétence
dilection|aversion
indubitable|douteux
insipide|savoureux
loquace|taciturne
affable|revêche
plausible|invraisemblable
concilier|opposer
pertinent|hors sujet
arbitraire|justifié
aléatoire|déterminé
mélancolie|gaieté
sérénité|inquiétude
altruisme|égoïsme
fiable|peu fiable
faisable|irréalisable
cordial|hostile
courtois|grossier
méfiant|confiant
sincère|hypocrite
loyal|déloyal
convivial|inamical
assidu|négligent
passager|durable
occasionnel|habituel
robuste|frêle
souple|rigide
terne|éclatant
pondéré|excessif
réfuter|confirmer
dubitatif|convaincu
latent|manifeste
transitoire|permanent
erratique|régulier
intransigeant|conciliant
accablement|allégresse
délectation|dégoût
désavouer|approuver
volubile|silencieux
dissimulation|franchise
obsolète|actuel
désuet|moderne
érudit|ignorant
dénigrer|valoriser
disparate|homogène
lassitude|vigueur
affliction|joie
satiété|faim
corroborer|contredire
exacerber|atténuer
entériner|invalider
diaphane|opaque
cristallin|trouble
ténébreux|lumineux
chimérique|réaliste
obtempérer|désobéir
émousser|aiguiser
euphonique|cacophonique
munificence|avarice
hybris|humilité
fatuité|modestie
acrimonie|bienveillance
longanimité|impatience
coruscant|terne
obombrer|éclairer
vespéral|matutinal
déliter|consolider
opprobre|honneur
vilifier|glorifier
dépriser|estimer
tancer|féliciter
alacrité|abattement
onéré|gratuit
frugalité|gloutonnerie
tempérance|intempérance
clémence|rigueur
sobriété|ivresse
docile|rebelle
récalcitrant|obéissant
intrépide|peureux
servile|indépendant
nonchalant|empressé
vaillant|lâche
inertie|activité
affinité|antipathie
convergence|divergence
cohérence|incohérence
certitude|incertitude
discorde|entente
pessimisme|optimisme
autonomie|dépendance
brièveté|longueur
concision|verbosité
enthousiasme|indifférence
impénétrable|accessible
indomptable|domptable
illimité|limité
infaillibilité|faillibilité
indolent|laborieux
rancunier|indulgent
mielleux|acerbe
réservé|expansif
offensif|défensif
prématuré|tardif
hardi|timoré
farouche|apprivoisé
impassible|émotif
exquis|répugnant
virulent|bénin
impuissance|puissance
inconcevable|concevable
conformisme|anticonformisme
rationnel|irrationnel
diligent|paresseux
bénévole|rémunéré
accréditer|discréditer
inaliénable|aliénable
délibéré|involontaire
fringant|fatigué
`.trim().split("\n").map(s=>s.split("|"));
const oppositeMap=Object.fromEntries(oppositePairs.flatMap(([a,b])=>[[normWord(a),b],[normWord(b),a]]));
const regionalOpposites=Object.fromEntries(`
apporter|emporter
peiner|se reposer
bavarder|se taire
bredouiller|articuler
paresser|travailler
tricheur|personne honnête
mou|ferme
malade|en bonne santé
coller|décoller
dormir|veiller
réparer|détériorer
vacarme|silence
ragaillardir|affaiblir
ravigoter|épuiser
minuscule|immense
protester|accepter
salir|nettoyer
puer|sentir bon
un peu|beaucoup
grande quantité|petite quantité
de travers|droit
peureux|courageux
affaibli|fortifié
injurier|complimenter
choyer|maltraiter
importuner|laisser tranquille
petit|grand
lent|rapide
froid|chaud
sale|propre
mauvais|bon
bon|mauvais
traîner|se hâter
gaspiller|économiser
casser|réparer
sec|humide
`.trim().split("\n").map(s=>s.split("|")));
function oppositeOf(w){
 if(w.region)return regionalOpposites[normWord(w.syn)]||"";
 return oppositeMap[normWord(w.word)]||w.ant||"";
}
const expressionRows=`
Succinct|Il résume l'essentiel en très peu de mots.
Plausible|Cette explication paraît pouvoir être vraie.
Arbitraire|La décision repose sur le caprice plutôt que sur une règle objective.
Pertinent|Cet exemple correspond exactement au sujet abordé.
Éloquent|Son discours exprime ses idées avec une grande force persuasive.
Aléatoire|Le résultat dépend du hasard.
Hypothétique|On suppose que cela se produira, sans en être certain.
Précaire|Sa situation ne présente aucune garantie de stabilité.
Concilier|Il faut rendre compatibles deux exigences qui semblent s'opposer.
Pragmatique|Elle cherche avant tout ce qui fonctionne concrètement.
Mélancolie|Une tristesse rêveuse et persistante l'accompagne.
Dépit|Il est contrarié parce que son attente a été déçue.
Sérénité|Elle conserve une paix intérieure sans inquiétude.
Ressentiment|Il garde durablement de l'amertume envers celui qui l'a blessé.
Nonchalant|Il fait les choses avec un air détendu, sans empressement.
Lunatique|Son humeur change de manière imprévisible.
Altruisme|Elle se préoccupe du bonheur des autres sans attendre de récompense.
Empathie|Il sait comprendre ce que ressent une autre personne.
Résilience|Malgré l'épreuve, elle parvient à se reconstruire.
Persister|Il continue à agir malgré les obstacles.
Acquiescer|Elle manifeste son accord avec ce qui vient d'être proposé.
Fiable|On peut compter sur lui en toute confiance.
Faisable|Ce projet peut concrètement être réalisé.
Hasardeux|Cette entreprise comporte de grandes incertitudes.
Cordial|Son accueil est chaleureux et amical.
Courtois|Il fait preuve de politesse et de respect envers autrui.
Loyal|Elle reste fidèle à sa parole et ne trahit pas ses amis.
Convivial|Le repas favorise les échanges chaleureux entre les invités.
Assidu|Il assiste régulièrement aux cours et s'applique à son travail.
Passager|Cet inconfort ne dure qu'un court moment.
Robuste|Ce meuble résiste bien à l'usure et aux chocs.
Terne|Les couleurs manquent d'éclat.
Tacite|Tout le monde comprend l'accord, même s'il n'a jamais été formulé.
Élucider|Il parvient à expliquer un mystère jusque-là obscur.
Inéluctable|Quoi que l'on fasse, cette issue ne peut être évitée.
Fallacieux|Cet argument a l'apparence de la vérité mais induit en erreur.
Pondéré|Elle modère ses jugements et évite les excès.
Réfuter|Il démontre que l'argument de son adversaire est faux.
Laconique|Sa réponse tient en deux mots.
Prolixe|Il use de beaucoup trop de mots pour exprimer sa pensée.
Dubitatif|Elle accueille cette affirmation avec un doute visible.
Équivoque|Sa phrase peut être comprise de plusieurs façons.
Velléité|Il a une intention qu'il ne transforme pas en action résolue.
Préconiser|Le médecin recommande une méthode particulière.
Éluder|Il évite habilement de répondre à la question.
Inhérent|Ce risque appartient à la nature même de l'activité.
Fortuit|La rencontre se produit par un pur hasard.
Opportun|L'intervention se fait au moment le plus approprié.
Notoire|Ce défaut est connu de tous.
Latent|Le conflit existe mais ne s'est pas encore manifesté.
Insidieux|Le danger agit discrètement et progresse à notre insu.
Erratique|Son comportement change de manière irrégulière, sans direction constante.
Sagace|Elle perçoit avec finesse ce qui échappe aux autres.
Affable|Il se montre aimable et facile à aborder.
Taciturne|Il parle peu, par tempérament.
Connivence|Ils se comprennent à demi-mot grâce à une complicité partagée.
Ambivalence|Elle éprouve à la fois de l'attirance et du rejet.
Apathie|Il ne manifeste plus ni énergie ni intérêt.
Désarroi|Elle ne sait plus quoi faire face à la situation.
Intransigeant|Il refuse tout compromis sur ses exigences.
Condescendance|Il traite son interlocuteur avec une bienveillance teintée de supériorité.
Perplexité|Elle hésite, incapable de déterminer ce qu'il convient de penser.
Résignation|Il accepte ce qu'il croit ne plus pouvoir changer.
Désenchantement|L'illusion qui l'enthousiasmait s'est dissipée.
Évanescent|Cette impression disparaît presque aussitôt qu'elle apparaît.
Contresens|Il comprend le passage dans un sens contraire à celui voulu.
Désinvolture|Il traite une affaire sérieuse avec une légèreté excessive.
Indubitable|Aucun doute raisonnable ne peut subsister.
Sarcasme|Il tourne son adversaire en ridicule avec une ironie blessante.
Pédant|Il étale ses connaissances avec prétention.
Allusion|Elle évoque indirectement le sujet sans le nommer.
Volubile|Il parle avec une grande abondance et facilité.
Détromper|Elle lui fait comprendre qu'il s'était trompé.
Objecter|Il oppose un argument à ce qui vient d'être affirmé.
Réitérer|Elle formule une nouvelle fois la même demande.
Désuet|Cette expression n'est presque plus employée aujourd'hui.
Obsolète|Cette méthode est dépassée par les techniques actuelles.
Érudit|Il possède de vastes connaissances acquises par l'étude.
Dénigrer|Il rabaisse systématiquement les mérites de son rival.
Incongru|Cette remarque paraît déplacée dans un contexte solennel.
Disparate|Ces objets de natures très différentes ne forment pas un ensemble cohérent.
Appréhension|Il éprouve de la crainte à l'idée de l'événement à venir.
Stupéfaction|La nouvelle le laisse saisi d'un étonnement extrême.
Jubilation|Elle manifeste une joie intense après sa victoire.
Pérenne|Le projet est conçu pour durer au fil des années.
Circonspect|Avant de décider, il examine prudemment toutes les conséquences.
Corroborer|Ce témoignage apporte un appui supplémentaire à la première version.
Péremptoire|Il affirme sa vérité avec une assurance qui n'admet aucune discussion.
Spécieux|Le raisonnement est séduisant en apparence, mais trompeur.
Lapidaire|Il formule un jugement très bref, incisif et frappant.
Dithyrambique|Le critique multiplie les éloges enthousiastes et excessifs.
Postulat|Il pose comme admis un principe sans le démontrer.
Inférence|À partir de ces indices, elle tire une conclusion.
Antinomie|Deux principes incompatibles s'opposent.
Dichotomie|Il divise le sujet en deux catégories distinctes.
Conjecture|Il avance une supposition à partir d'indices incomplets.
Prémisse|Cette proposition constitue le point de départ du raisonnement.
Lapalissade|Il énonce gravement une vérité si évidente qu'elle en devient comique.
Supputer|Il estime approximativement la somme ou la probabilité.
Indéfectible|Leur soutien ne se dément jamais.
Exacerber|Ce commentaire rend une tension déjà présente encore plus vive.
Pallier|Cette mesure compense provisoirement le défaut du système.
Entériner|L'autorité confirme officiellement une décision déjà prise.
Officieux|L'information circule sans avoir reçu de confirmation officielle.
Euphémisme|Il atténue une réalité désagréable par un terme moins brutal.
Périphrase|Au lieu de nommer directement la chose, il la désigne par plusieurs mots.
Subversif|Cette idée cherche à renverser l'ordre établi.
Diaphane|Le tissu laisse passer une lumière douce et diffuse.
Éphémère|Sa beauté ne dure qu'un instant.
Anachronique|Cet objet appartient à une autre époque que celle où il apparaît.
Hiatus|Il existe une rupture entre les promesses et les actes.
Sempiternel|Il revient sans cesse sur la même plainte.
Ubuesque|La situation est absurde et grotesque.
Capharnaüm|La pièce est envahie par un amas d'objets en désordre.
Apocryphe|Cette lettre est attribuée à un auteur sans que son authenticité soit établie.
Chimérique|Son projet repose sur un rêve irréalisable.
Mordoré|Le feuillage présente des reflets bruns mêlés d'or.
Étioler|Privée de lumière, la plante perd progressivement sa vigueur.
Obtempérer|Il se conforme à l'ordre qui lui a été donné.
Émousser|L'usure rend la lame moins tranchante.
Barbarisme|Il emploie une forme de mot non conforme à la langue.
Pléonasme|Il répète inutilement une idée déjà exprimée.
Cacophonie|Plusieurs sons désagréables et discordants se mêlent.
Logorrhée|Il débite un flot de paroles difficile à interrompre.
Florilège|L'ouvrage rassemble des morceaux choisis.
Exergue|Une courte citation est placée en tête du texte.
Incipit|Ce passage est le commencement de l'œuvre.
Pastiche|Il imite délibérément la manière d'un autre auteur.
Prestance|Son allure impose le respect.
Apodictique|Il présente cette proposition comme nécessairement vraie.
Incipient|Le phénomène commence à peine à se manifester.
Aposiopèse|L'orateur interrompt brusquement sa phrase et laisse deviner la suite.
Idiosyncrasie|Il possède une disposition singulière qui lui est propre.
Déliquescence|L'institution se désagrège lentement et perd sa cohésion.
Déréliction|Il éprouve un profond sentiment d'abandon et de solitude.
Atrabilaire|Son humeur est continuellement sombre et irritable.
Outrecuidant|Il manifeste une confiance prétentieuse et excessive en lui-même.
Pusillanime|Il manque de courage devant les difficultés.
Longanimité|Il supporte longtemps les offenses avec patience et indulgence.
Munificence|Le donateur fait preuve d'une générosité exceptionnelle.
Mansuétude|Elle fait preuve d'une grande douceur et indulgence envers le fautif.
Équanimité|Il conserve une humeur égale dans le bonheur comme dans le malheur.
Hybris|Son orgueil démesuré le pousse à franchir toutes les limites.
Fatuité|Il affiche une satisfaction ridicule envers sa propre personne.
Aboulie|Il éprouve une incapacité à exercer sa volonté et à décider.
Acrimonie|Ses paroles laissent entendre une amertume agressive.
Inappétence|Il ne ressent plus d'appétit ni de désir pour cette chose.
Ataraxie|La tranquillité de son âme ne se laisse pas troubler.
Dilection|Elle éprouve un attachement profond et affectueux.
Inanité|Il constate le vide et l'inutilité de ces efforts.
Melliflu|Il s'exprime avec une douceur excessive, parfois affectée.
Sibilance|Ce son évoque un sifflement.
Coruscant|La pierre scintille avec une intensité remarquable.
Fuligineux|L'air est noirci par la suie ou la fumée.
Obombrer|L'arbre couvre ce lieu de son ombre.
Sérendipité|En cherchant tout autre chose, elle fait une découverte heureuse et inattendue.
Salmigondis|Le discours mélange pêle-mêle des éléments sans cohérence.
Amphigouri|Le propos est obscur et confus.
Palimpseste|Le manuscrit a été effacé puis réutilisé pour une nouvelle écriture.
Frondaison|Le feuillage des arbres forme un ensemble abondant.
Zéphyr|Un vent léger et doux souffle.
Vespéral|Cette lumière appartient au soir.
Matutinal|L'activité se déroule aux premières heures du matin.
Morigéner|Le maître adresse des reproches à son élève pour le corriger.
Déliter|Le matériau se désagrège en couches ou en fragments.
Solécisme|Il commet une faute de construction syntaxique.
Paralogisme|Son raisonnement est faux sans volonté de tromper.
Imprécation|Il appelle le malheur sur quelqu'un dans une formule violente.
Prosopopée|Il fait parler un mort, un absent ou une chose personnifiée.
Hypotypose|Il décrit une scène de façon si vive qu'elle semble se dérouler devant nous.
Alacrité|Il agit avec une vivacité joyeuse.
Aporie|Le raisonnement aboutit à une difficulté qui paraît sans issue.
Captieux|La question est formulée pour tromper habilement celui qui répond.
Circonlocution|Il multiplie les détours de langage au lieu de dire directement ce qu'il pense.
Réification|Il traite une personne ou une idée abstraite comme un objet.
Forclusion|Le délai est dépassé et l'action n'est plus recevable.
Exorde|Il commence son discours par une ouverture destinée à préparer l'auditoire.
Péroraison|Il achève son discours par sa partie finale, destinée à convaincre ou émouvoir.
Philippique|Il prononce une violente harangue contre son adversaire.
Disputation|Les interlocuteurs opposent leurs arguments dans un débat formel.
Hâbler|Il parle en se vantant avec exagération.
Exégèse|Elle interprète le sens d'un texte.
Tancer|Il adresse une sévère réprimande.
Vilifier|Il couvre son adversaire de mépris et d'injures.
Opprobre|Une honte publique s'attache à cette conduite.
Idoine|Cet outil est exactement approprié à l'usage prévu.
Euphonique|L'ensemble des sons produit une impression agréable à l'oreille.
Taiseux|Il a l'habitude de peu parler.
Impavide|Il ne manifeste aucune peur devant le danger.
Courroux|Il est saisi d'une colère intense.
`.trim().split("\n").map(s=>s.split("|"));
const expressionMap=Object.fromEntries(expressionRows.map(([w,p])=>[normWord(w),p]));
function expressionPrompt(w){
 if(!w.region&&expressionMap[normWord(w.word)])return expressionMap[normWord(w.word)];
 if(w.phrase?.includes("___")&&w.syn&&normWord(w.syn)!==normWord(w.word)&&w.syn.length<75)return "« "+w.syn+" » · "+w.phrase;
 return "";
}
function specialisedQuestion(w,t,pool,opts={}){
 const ant=t==="antonym",answer=ant?oppositeOf(w):w.word,prompt=ant?w.word+(w.region?" (contraire en français standard)":""):expressionPrompt(w);
 const source=opts.sourcePool||pool, fallback=w.region?regionWords(w.region):WORDS;
 const coarse=x=>x.pos?.split(" ")[0]||"";
 const avoid=new Set([normWord(answer),normWord(w.word),normWord(w.syn||"")]);
 const distractors=[],add=x=>{if(x&&!avoid.has(normWord(x))){avoid.add(normWord(x));distractors.push(x)}};
 if(ant){avoid.delete(normWord(w.word));avoid.delete(normWord(w.syn||""));add(w.syn||w.word);add(w.word);}
 const same=source.filter(x=>x.id!==w.id&&coarse(x)===coarse(w));
 const secondary=fallback.filter(x=>x.id!==w.id&&coarse(x)===coarse(w));
 for(const x of [...pick(same,80),...pick(secondary,80),...pick(source,80),...pick(fallback,80)]){
  if(distractors.length>=3)break;
  add(ant?(oppositeOf(x)||(!w.region?x.word: x.syn)):x.word);
 }
 if(distractors.length<3){for(const x of WORDS){if(distractors.length>=3)break;add(x.word)}}
 return {w,t,prompt,answer,options:pick([answer,...distractors.slice(0,3)],4),explanation:w.word+" · "+w.def+(ant?" Contraire : "+answer+".":"")};
}
