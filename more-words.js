/* Original editorial additions. Existing word and chapter identifiers are preserved. */
const moreChapter=(title,desc,raw)=>({title,desc,data:raw.trim().split("\n").map(row=>{const [word,pos,level,def,syn,phrase]=row.split("|");return [word,pos,level,def,syn,"",phrase].join("|")}).join("\n")});
const moreEsprit=[
moreChapter("Les vertiges de l'âme","Des sentiments difficiles à saisir.",`
Désarroi|n. m.|soutenu|Trouble profond face à une situation dont on ne sait comment sortir.|désorientation|Un immense ___ le gagna à cette annonce.
Accablement|n. m.|soutenu|État d'une personne écrasée par le chagrin ou la fatigue.|abattement|Son visage exprimait un profond ___.
Déliquescence|n. f.|rare|Dégradation progressive d'un ensemble qui perd sa cohésion.|désagrégation|Il assiste à la ___ de ses certitudes.
Délectation|n. f.|soutenu|Plaisir intense que l'on prend à savourer quelque chose.|jouissance|Elle relit ces lettres avec ___.
Contrition|n. f.|soutenu|Regret sincère d'une faute que l'on a commise.|repentir|Il exprima sa ___ sans chercher d'excuse.
Déréliction|n. f.|rare|Sentiment d'abandon et de solitude morale extrême.|délaissement|La scène révèle une profonde ___.
Exaltation|n. f.|soutenu|État d'enthousiasme ou d'excitation particulièrement intense.|ferveur|Une ___ collective gagnait la salle.
Amertume|n. f.|soutenu|Tristesse mêlée de ressentiment à la suite d'une déception.|acrimonie|Il évoque son échec avec une certaine ___.
`),
moreChapter("Les caractères difficiles","Nommer les travers et les excès.",`
Atrabilaire|adj.|rare|D'humeur sombre, irritable et porté à la mauvaise humeur.|bilieux|Ce personnage ___ s'emporte pour un rien.
Intransigeant|adj.|soutenu|Qui refuse toute concession sur ses principes ou ses exigences.|inflexible|Son jugement est particulièrement ___.
Outrecuidant|adj.|rare|D'une assurance excessive qui traduit du mépris pour autrui.|présomptueux|Le ton ___ du visiteur déplut à tous.
Pusillanime|adj.|rare|Qui manque de courage ou de fermeté lorsqu'il faut agir.|timoré|Son geste ___ évite tout risque.
Sycophante|n. m.|rare|Personne qui dénonce autrui par intérêt ou malveillance.|délateur|Le ___ se servait de rumeurs pour nuire.
Flagorneur|n. m.|soutenu|Personne qui flatte quelqu'un avec excès pour obtenir ses faveurs.|flatteur|Ce ___ approuvait toutes ses décisions.
Matrone|n. f.|rare|Dans un emploi souvent péjoratif, femme imposante aux manières autoritaires.|commère|Le récit présente la ___ comme une figure redoutable.
Fanfaron|n. m.|soutenu|Personne qui vante bruyamment ses mérites ou son courage.|hâbleur|Le ___ racontait des exploits imaginaires.
`),
moreChapter("Les qualités discrètes","Les vertus de l'esprit et du comportement.",`
Longanimité|n. f.|rare|Patience qui permet de supporter les offenses ou les difficultés sans s'emporter.|indulgence|Il fit preuve d'une remarquable ___.
Probité|n. f.|soutenu|Honnêteté rigoureuse dans le respect de ses devoirs.|intégrité|Sa ___ n'a jamais été mise en doute.
Abnégation|n. f.|soutenu|Renoncement à son intérêt propre pour se consacrer à autrui ou à une cause.|dévouement|Elle travaille avec une grande ___.
Munificence|n. f.|rare|Générosité qui se manifeste par des dons particulièrement importants.|largesse|La ___ de ce mécène permit la restauration.
Perspicacité|n. f.|soutenu|Aptitude à discerner rapidement ce qui échappe à d'autres.|clairvoyance|Sa ___ lui a permis de comprendre le problème.
Mansuétude|n. f.|rare|Douceur indulgente de celui qui pourrait se montrer sévère.|clémence|Le juge accueillit cette demande avec ___.
Équanimité|n. f.|rare|Stabilité d'humeur qui demeure même dans les situations pénibles.|égalité d'âme|Il affronta les revers avec ___.
Magnanimité|n. f.|soutenu|Grandeur d'âme qui porte à pardonner ou à agir généreusement.|générosité|Sa ___ surprit même ses adversaires.
`),
moreChapter("Les liens et les distances","Les nuances de la vie avec autrui.",`
Accointance|n. f.|soutenu|Relation familière ou entente avec une personne, parfois intéressée.|fréquentation|Cette ___ lui ouvrait bien des portes.
Meurtrissure|n. f.|soutenu|Blessure physique ou, au figuré, souffrance laissée par une épreuve.|blessure|Il garde la ___ de cette rupture.
Inimitié|n. f.|soutenu|Sentiment durable d'hostilité envers quelqu'un.|animosité|Une ancienne ___ les séparait.
Ostracisme|n. m.|soutenu|Exclusion d'une personne d'un groupe ou de la vie collective.|mise à l'écart|Le dissident subit un véritable ___.
Complaisance|n. f.|soutenu|Disposition à satisfaire les désirs d'autrui, parfois au détriment de l'exigence.|indulgence|Il refuse toute ___ envers la médiocrité.
Récrimination|n. f.|soutenu|Plainte insistante formulée pour reprocher quelque chose.|grief|Chaque objection tournait à la ___.
Condescendance|n. f.|soutenu|Attitude de celui qui traite les autres comme s'ils lui étaient inférieurs.|supériorité|Elle supportait mal sa ___.
Dérobade|n. f.|soutenu|Action d'éviter une difficulté, une responsabilité ou un engagement.|échappatoire|Cette réponse ressemble à une ___.
`),
moreChapter("Les pièges du moi","Les attitudes envers soi-même et les autres.",`
Hybris|n. f.|rare|Démesure orgueilleuse qui pousse à dépasser toute limite.|démesure|La chute du héros illustre son ___.
Narcissisme|n. m.|soutenu|Investissement excessif dans sa propre image ou sa propre personne.|amour-propre excessif|Son ___ l'empêche d'écouter les critiques.
Fatuité|n. f.|rare|Satisfaction de soi excessive et ridicule.|vanité|La ___ de son discours fit sourire.
Autarcie|n. f.|soutenu|Mode de fonctionnement fondé sur l'autosuffisance et le faible recours à l'extérieur.|autosuffisance|Cette communauté vivait presque en ___.
Aboulie|n. f.|rare|Diminution marquée de la capacité à prendre des décisions ou à agir.|inertie de la volonté|Son médecin évoquait une forme d'___.
Acrimonie|n. f.|rare|Aigreur qui se manifeste dans les paroles ou le comportement.|aigreur|Il répondit avec une certaine ___.
Susceptibilité|n. f.|soutenu|Tendance à se sentir facilement offensé.|sensibilité excessive|Sa ___ compliquait les discussions.
Volubilité|n. f.|soutenu|Facilité à parler de façon rapide et abondante.|loquacité|Sa ___ animait les conversations.
`),
moreChapter("Les tensions intérieures","Désirs, hésitations et décisions.",`
Scrupule|n. m.|soutenu|Hésitation dictée par la conscience morale ou le souci de bien faire.|réserve morale|Un ___ l'empêchait de signer.
Circonvolution|n. f.|rare|Détour compliqué, notamment dans un raisonnement ou un discours.|sinuosité|Cette ___ verbale ne clarifie rien.
Perplexité|n. f.|soutenu|Incertitude devant des possibilités difficiles à départager.|embarras|Il resta dans une grande ___.
Tergiversation|n. f.|soutenu|Attitude consistant à retarder une décision en multipliant les détours.|atermoiement|La ___ ne résoudra pas ce conflit.
Atermoiement|n. m.|soutenu|Report d'une décision ou d'une action que l'on devrait accomplir.|temporisation|Cet ___ prolongeait la crise.
Inappétence|n. f.|rare|Manque d'appétit ou, au figuré, absence d'intérêt pour une activité.|désintérêt|Son ___ pour les débats était manifeste.
Impétuosité|n. f.|soutenu|Ardeur qui porte à agir avec force, parfois sans réflexion.|fougue|L'___ de sa réaction surprit ses proches.
Résignation|n. f.|soutenu|Acceptation d'une situation pénible que l'on ne pense pas pouvoir changer.|acceptation|Il accueillit la nouvelle avec ___.
`),
moreChapter("Le regard sur le monde","Des dispositions profondes face à l'existence.",`
Ataraxie|n. f.|rare|Tranquillité de l'âme obtenue par l'absence de troubles intérieurs.|impassibilité|Le sage recherchait l'___.
Désenchantement|n. m.|soutenu|Perte des illusions ou de l'enthousiasme que suscitait une chose.|désillusion|Le ___ succéda à l'espoir.
Quiétude|n. f.|soutenu|Calme paisible, à l'abri des inquiétudes.|tranquillité|La ___ de ce jardin lui plaisait.
Accoutumance|n. f.|soutenu|Adaptation progressive qui rend une situation ou une substance familière.|habituation|L'___ au bruit s'est faite lentement.
Dilection|n. f.|rare|Affection choisie et particulièrement marquée pour quelqu’un ou quelque chose.|prédilection|Il vouait une ___ particulière à la musique.
Spleen|n. m.|soutenu|Mélancolie pesante, accompagnée d'un sentiment de lassitude existentielle.|ennui profond|Le poète évoque son ___.
Aspiration|n. f.|soutenu|Désir profond orienté vers un idéal ou un projet.|élan|La liberté était son ___ première.
Inanité|n. f.|rare|Caractère de ce qui est vide de sens ou dépourvu d'utilité.|vacuité|Il dénonça l'___ de cette dispute.
`)
];
const moreBooks=[
{id:"cabinet",title:"Le cabinet des mots rares",subtitle:"Les trésors oubliés du français",description:"Des mots littéraires, précis, ou délicieusement inhabituels.",color:"#ddd",icon:"✦",chapters:[
moreChapter("Les mots qui chantent","Des sonorités et des sensations.",`
Susurrer|v.|soutenu|Prononcer à voix très basse, d'une manière presque murmurée.|chuchoter|Elle vint lui ___ un secret.
Melliflu|adj.|rare|Doux à l'oreille, parfois de manière excessivement flatteuse.|mielleux|Sa voix avait un timbre ___.
Diaphane|adj.|soutenu|Qui laisse passer la lumière avec une certaine transparence.|translucide|Un voile ___ recouvrait la fenêtre.
Évanescent|adj.|soutenu|Qui s'efface ou disparaît rapidement, comme une impression fugitive.|fugitif|Un parfum ___ subsistait dans la pièce.
Chatoyant|adj.|soutenu|Qui offre des reflets de couleurs changeants selon la lumière.|irisé|Il admirait le tissu ___.
Cristallin|adj.|soutenu|D'une clarté comparable à celle du cristal, notamment pour un son.|limpide|Un rire ___ traversa la salle.
Sibilance|n. f.|rare|Caractère d'un bruit qui ressemble à un sifflement.|sifflement|La ___ du vent traversait la porte.
Sourdine|n. f.|soutenu|Dispositif qui atténue le son d'un instrument; au figuré, discrétion.|atténuation|Il mit ses protestations en ___.
`),
moreChapter("Lueurs et obscurités","Le vocabulaire de la lumière.",`
Pénombre|n. f.|soutenu|Lumière atténuée, intermédiaire entre clarté et obscurité.|demi-jour|Une ___ douce enveloppait la pièce.
Scintillement|n. m.|soutenu|Succession de petits éclats lumineux intermittents.|étincellement|Le ___ des étoiles se reflétait sur l'eau.
Réverbération|n. f.|soutenu|Réflexion de lumière, de chaleur ou de son sur une surface.|réflexion|La ___ du soleil sur la neige les éblouissait.
Coruscant|adj.|rare|Qui brille d'éclats vifs et changeants.|étincelant|Un métal ___ ornait l'objet.
Nitescence|n. f.|rare|Éclat lumineux d'une chose qui brille.|brillance|La ___ des cristaux captait le regard.
Fuligineux|adj.|rare|Qui est couvert de suie ou évoque une obscurité enfumée.|enfumé|Un plafond ___ dominait l'atelier.
Obombrer|v.|rare|Couvrir d'ombre, littéralement ou figurément.|assombrir|Les branches viennent ___ le sentier.
Ténébreux|adj.|soutenu|Très sombre ou empreint d'un caractère mystérieux et inquiétant.|obscur|Le passage ___ menait à la cave.
`),
moreChapter("Le temps insaisissable","Des mots pour les moments et les durées.",`
Éphémère|adj.|soutenu|Qui dure très peu de temps.|passager|Il profita de cet instant ___.
Anachronique|adj.|soutenu|Qui ne correspond pas à l'époque dans laquelle on le situe.|hors d'époque|Ce détail est ___ dans le récit.
Préséance|n. f.|soutenu|Priorité de rang accordée à une personne ou à une chose.|primauté|L'usage règle la ___ des invités.
Pérégrination|n. f.|soutenu|Long voyage constitué de déplacements successifs.|itinérance|Sa ___ le mena de port en port.
Hiatus|n. m.|soutenu|Interruption ou rupture entre deux éléments normalement liés.|discontinuité|Un ___ sépare les deux périodes.
Semblance|n. f.|rare|Apparence ou ressemblance extérieure.|apparence|Il subsistait une ___ d'ordre.
Intemporel|adj.|soutenu|Qui semble indépendant de l'époque et conserve sa force au fil du temps.|atemporel|Le motif paraît ___.
Sempiternel|adj.|soutenu|Qui se répète ou dure au point de paraître sans fin.|perpétuel|Ce ___ débat reprit le lendemain.
`),
moreChapter("Le lexique de l'étrange","Des mots singuliers pour des choses singulières.",`
Sérendipité|n. f.|rare|Découverte inattendue réalisée au cours d'une recherche qui poursuivait un autre but.|découverte fortuite|Cette invention doit beaucoup à la ___.
Ubuesque|adj.|soutenu|D'un caractère absurde, grotesque et excessif, notamment dans l'exercice du pouvoir.|grotesque|La situation devenait franchement ___.
Salmigondis|n. m.|rare|Mélange confus d'idées, de paroles ou de choses disparates.|fatras|Le discours était un ___ d'arguments.
Capharnaüm|n. m.|soutenu|Lieu rempli d'objets dans un grand désordre.|fouillis|Le grenier était un véritable ___.
Amphigouri|n. m.|rare|Texte ou discours volontairement ou involontairement obscur et confus.|galimatias|Son explication ressemble à un ___.
Palimpseste|n. m.|rare|Manuscrit dont le texte premier a été effacé pour accueillir une nouvelle écriture.|manuscrit réutilisé|Le chercheur étudie ce ___.
Apocryphe|adj.|soutenu|Dont l'authenticité ou l'attribution est douteuse.|inauthentique|Ce récit serait ___.
Chimérique|adj.|soutenu|Qui relève de l'imagination et paraît impossible à réaliser.|utopique|Il poursuivait un projet ___.
`),
moreChapter("Les beaux paysages de la langue","Nature, mouvement et matière.",`
Frondaison|n. f.|rare|Ensemble du feuillage d'un arbre ou d'une végétation.|feuillée|Une ___ dense abritait le sentier.
Sylvestre|adj.|soutenu|Qui appartient aux bois ou aux forêts.|forestier|Un calme ___ régnait alentour.
Lacustre|adj.|soutenu|Qui concerne les lacs ou se développe dans leur milieu.|lié aux lacs|Le village conserve un habitat ___.
Ondoiement|n. m.|rare|Mouvement souple qui se propage à la manière des vagues.|ondulation|L'___ des herbes suivait le vent.
Tellurique|adj.|soutenu|Qui relève de la Terre, notamment de ses forces profondes.|terrestre|Une activité ___ modifia le relief.
Aprique|adj.|rare|Exposé au soleil, en parlant d'un lieu.|ensoleillé|Ce versant ___ favorise la vigne.
Mordoré|adj.|soutenu|D'une teinte brune aux reflets dorés.|brun doré|Le feuillage était ___ par l'automne.
Imputrescible|adj.|soutenu|Qui ne se décompose pas par putréfaction.|inaltérable|Ils choisirent un matériau ___.
`),
moreChapter("Le vent et les saisons","Des phénomènes que l'on peut enfin nommer.",`
Zéphyr|n. m.|rare|Vent léger et agréable, parfois associé au vent d'ouest.|brise|Un ___ rafraîchissait la terrasse.
Aquilon|n. m.|rare|Vent froid venant du nord, dans la langue poétique.|vent du nord|L'___ balayait la plaine.
Bruine|n. f.|soutenu|Pluie très fine composée de minuscules gouttes.|crachin|Une ___ persistante tombait sur le lac.
Frimas|n. m.|rare|Froid accompagné de brouillard givrant ou de gelée.|gelée|Les ___ de janvier recouvraient les toits.
Nivéole|n. f.|rare|Plante à fleurs blanches en cloche, apparentée au perce-neige.|plante bulbeuse|Une ___ fleurissait près du mur.
Estival|adj.|soutenu|Qui se rapporte à l'été.|d'été|Le marché ___ se tenait au bord de l'eau.
Vespéral|adj.|rare|Qui se rapporte au soir.|crépusculaire|Une lumière ___ adoucissait les façades.
Matutinal|adj.|rare|Qui appartient aux premières heures de la journée.|matinal|Le chant ___ des oiseaux résonnait.
`),
moreChapter("Les objets et les formes","Des noms précis pour ce que l'on voit.",`
Acrotère|n. m.|rare|Petit mur ou élément situé au bord d'une toiture-terrasse ou au sommet d'un fronton.|parapet|L'___ protège le bord de la toiture.
Oculus|n. m.|rare|Ouverture circulaire aménagée dans un mur ou une voûte.|œil-de-bœuf|La lumière entrait par un ___.
Volute|n. f.|soutenu|Ornement ou mouvement qui s'enroule en spirale.|spirale|Une ___ sculptée décorait le chapiteau.
Cariatide|n. f.|rare|Figure féminine sculptée qui tient lieu de colonne ou de support.|statue-colonne|Une ___ soutenait le balcon.
Édicule|n. m.|rare|Petite construction indépendante, souvent ornementale ou utilitaire.|pavillon|Un ___ abritait la fontaine.
Ajouré|adj.|soutenu|Percé de motifs ou d'ouvertures qui laissent passer la lumière.|perforé|Le panneau ___ filtrait la clarté.
Encorbellement|n. m.|soutenu|Construction qui avance en saillie au-delà du mur qui la soutient.|saillie|Le balcon reposait sur un ___.
Nacelle|n. f.|soutenu|Petit habitacle suspendu ou porté par un engin, destiné à transporter des personnes ou des objets.|panier|La ___ du ballon s'élevait lentement.
`),
moreChapter("Les gestes presque oubliés","Des verbes qui donnent de la précision.",`
Étioler|v.|soutenu|Faire perdre sa vigueur à une plante ou à une chose qui s'affaiblit.|affaiblir|Le manque de lumière peut ___ ces pousses.
Exsuder|v.|rare|Laisser sortir lentement un liquide à travers une surface.|suinter|Le bois semblait ___ de la résine.
Obtempérer|v.|soutenu|Se conformer à un ordre ou à une injonction.|obéir|Il finit par ___ à la demande.
Morigéner|v.|rare|Adresser des remontrances à quelqu'un pour le corriger.|réprimander|Le maître voulut ___ le jeune imprudent.
Dépriser|v.|rare|Rabaisser la valeur ou le mérite de quelque chose ou de quelqu'un.|déprécier|Il ne faut pas ___ cet effort.
Déliter|v.|rare|Désagréger par couches ou perdre progressivement sa cohésion.|désagréger|L'humidité peut ___ cette roche.
Émousser|v.|soutenu|Rendre moins tranchant ou diminuer la force d'une sensation.|atténuer|Le temps finit par ___ la douleur.
Désavouer|v.|soutenu|Refuser de reconnaître ou d'approuver un acte ou une personne.|renier|Il dut ___ cette déclaration.
`),
moreChapter("Les défauts du langage","Quand les paroles prennent un mauvais tour.",`
Solécisme|n. m.|rare|Faute qui affecte la construction grammaticale d'une phrase.|faute syntaxique|Le correcteur repéra un ___.
Barbarisme|n. m.|soutenu|Emploi d'un mot ou d'une forme qui contrevient à l'usage correct de la langue.|forme fautive|Ce ___ est fréquent chez les débutants.
Pléonasme|n. m.|soutenu|Répétition d'une idée déjà contenue dans un autre terme.|redondance|Cette expression forme un ___.
Cacophonie|n. f.|soutenu|Assemblage désagréable de sons discordants.|dissonance sonore|Les instruments produisaient une ___.
Logorrhée|n. f.|soutenu|Flux excessif et difficile à interrompre de paroles.|bavardage intarissable|Sa ___ fatiguait l'auditoire.
Paralogisme|n. m.|rare|Raisonnement faux qui n'implique pas nécessairement une intention de tromper.|raisonnement erroné|Le professeur releva un ___.
Contresens|n. m.|soutenu|Interprétation qui attribue à un texte un sens contraire ou incompatible avec le sien.|interprétation erronée|Cette traduction introduit un ___.
Imprécation|n. f.|rare|Paroles qui expriment violemment un souhait de malheur contre quelqu'un.|malédiction|Le personnage poussa une ___.
`),
moreChapter("Le parfum des bibliothèques","Des termes de littérature et d'édition.",`
Florilège|n. m.|soutenu|Recueil de morceaux choisis, généralement littéraires.|anthologie|Elle publia un ___ de poèmes.
Exergue|n. m.|soutenu|Courte citation placée en tête d'un ouvrage ou d'un chapitre.|épigraphe|L'auteur plaça une phrase en ___.
Incipit|n. m.|soutenu|Premiers mots ou début d'un texte littéraire.|ouverture|L'___ du roman annonce son atmosphère.
Explicit|n. m.|rare|Derniers mots d'un texte, notamment manuscrit ou littéraire.|fin du texte|L'___ fait écho à l'ouverture.
Pastiche|n. m.|soutenu|Œuvre qui imite le style caractéristique d'une autre œuvre ou d'un auteur.|imitation stylistique|Il écrivit un ___ humoristique.
Ekphrasis|n. f.|rare|Description littéraire détaillée d'une œuvre d'art.|description artistique|Ce passage contient une ___ du tableau.
Prosopopée|n. f.|rare|Figure qui fait parler un absent, un mort, un objet ou une abstraction.|personnification parlante|Le poète donne voix à la mer dans une ___.
Hypotypose|n. f.|rare|Description si vive qu'elle donne l'impression d'assister à la scène.|description saisissante|Cette ___ rend la bataille presque visible.
`),
moreChapter("Les nuances de l'élégance","Mots raffinés et expressions fines.",`
Alacrité|n. f.|rare|Vivacité joyeuse et entrain dans l'action.|allégresse|Il entreprit ce travail avec ___.
Désinvolture|n. f.|soutenu|Aisance détachée qui peut aller jusqu'au manque de sérieux.|nonchalance|Elle répondit avec une certaine ___.
Séant|adj.|rare|Qui convient aux circonstances et aux usages.|convenable|Ce comportement paraît peu ___.
Exquis|adj.|soutenu|D'une qualité très fine et particulièrement agréable.|délicat|Ce parfum est ___.
Amphigourique|adj.|rare|Qui se caractérise par une expression confuse et obscure.|inintelligible|Le passage est si ___ qu'il déconcerte.
Précellence|n. f.|rare|Supériorité reconnue dans un domaine.|excellence|On admirait la ___ de son art.
Prestance|n. f.|soutenu|Allure imposante et élégante qui inspire le respect.|majesté|Il entra dans la salle avec ___.
Gravité|n. f.|soutenu|Sérieux mesuré qui caractérise une attitude ou une situation.|solennité|Il annonça sa décision avec ___.
`)
]},
{id:"idees",title:"Le langage des idées",subtitle:"Argumenter, philosopher, comprendre",description:"Vocabulaire de la réflexion, de l'analyse et des savoirs.",color:"#ddd",icon:"✒",chapters:[
moreChapter("L'art de la démonstration","Raisonner avec rigueur.",`
Syllogisme|n. m.|soutenu|Raisonnement qui déduit une conclusion de deux prémisses.|déduction|Son ___ repose sur une prémisse contestable.
Corollaire|n. m.|soutenu|Conséquence qui découle logiquement d'un résultat déjà établi.|conséquence|Le théorème admet un ___ immédiat.
Aporie|n. f.|rare|Difficulté logique qui semble empêcher la résolution d'un problème.|impasse|La discussion aboutit à une ___.
Axiome|n. m.|soutenu|Proposition de départ admise sans démonstration dans un système formel.|principe|Ce raisonnement suppose un ___.
Enthymème|n. m.|rare|Raisonnement déductif dont une prémisse reste sous-entendue.|syllogisme implicite|Cet ___ suppose un principe non formulé.
Réductible|adj.|soutenu|Qui peut être ramené à une forme plus simple ou plus générale.|simplifiable|Ce phénomène n'est pas ___ à une seule cause.
Indubitable|adj.|soutenu|Dont on ne peut raisonnablement douter.|certain|Ce fait paraît ___.
Concomitant|adj.|soutenu|Qui se produit en même temps qu'un autre phénomène.|simultané|Un changement ___ fut observé.
`),
moreChapter("Les débats et leurs détours","Déjouer les raisonnements trompeurs.",`
Sophisme|n. m.|soutenu|Raisonnement apparemment convaincant mais fallacieux, souvent conçu pour tromper.|raisonnement trompeur|Cet argument repose sur un ___.
Captieux|adj.|rare|Qui cherche à tromper en séduisant l'esprit par une apparence de logique.|insidieux|Il posa un raisonnement ___.
Ergotage|n. m.|rare|Discussion interminable portant sur des détails ou subtilités peu utiles.|chicane|Ce ___ détourne du sujet.
Dialectique|n. f.|soutenu|Méthode de réflexion qui confronte des positions et leurs contradictions.|discussion raisonnée|La ___ permet d'examiner les objections.
Éristique|adj.|rare|Qui est relatif à l'art de controverser pour l'emporter sur l'adversaire.|polémique|Son approche était surtout ___.
Circonlocution|n. f.|rare|Expression indirecte qui utilise plusieurs mots là où un terme plus simple suffirait.|périphrase|Il recourut à une ___ pour éviter la question.
Prolepse|n. f.|rare|Anticipation d'une objection pour y répondre avant qu'elle soit formulée.|anticipation|L'orateur utilise une ___.
Élision|n. f.|soutenu|Suppression d'un son ou d'une voyelle, notamment devant un autre son.|effacement|Cette ___ facilite la prononciation.
`),
moreChapter("Les concepts philosophiques","Les mots pour penser l'existence.",`
Ontologie|n. f.|soutenu|Étude philosophique de l'être et de ce qui existe.|théorie de l'être|L'___ interroge la nature de la réalité.
Épistémologie|n. f.|soutenu|Étude critique des conditions et des méthodes de la connaissance.|théorie de la connaissance|L'___ questionne la validité des preuves.
Téléologie|n. f.|rare|Explication des phénomènes par leurs fins ou leur but supposé.|finalisme|La ___ interprète les actions par leurs fins.
Solipsisme|n. m.|rare|Position selon laquelle seule l'existence de sa propre conscience est certaine.|idéalisme radical|Le ___ soulève le problème d'autrui.
Transcendance|n. f.|soutenu|Caractère de ce qui dépasse un domaine donné ou l'expérience immédiate.|dépassement|La ___ demeure au cœur de ce débat.
Immanence|n. f.|soutenu|Caractère de ce qui demeure à l'intérieur du domaine considéré.|intériorité|L'___ s'oppose ici à la transcendance.
Empirisme|n. m.|soutenu|Doctrine qui accorde à l'expérience sensible un rôle fondateur dans la connaissance.|expérientialisme|L'___ insiste sur l'observation.
Déontologie|n. f.|soutenu|Ensemble des devoirs propres à une profession ou étude des règles du devoir.|éthique professionnelle|La ___ impose cette réserve.
`),
moreChapter("La connaissance et ses limites","De l'hypothèse au doute.",`
Agnosticisme|n. m.|soutenu|Position qui affirme l'impossibilité de connaître certaines réalités, notamment divines.|suspension du jugement|Son ___ ne constitue pas une affirmation d'inexistence.
Pyrrhonisme|n. m.|rare|Forme de scepticisme philosophique qui invite à suspendre le jugement.|scepticisme radical|Il étudia le ___ antique.
Herméneutique|n. f.|rare|Théorie et méthode de l'interprétation des textes ou des signes.|interprétation|L'___ éclaire la lecture du récit.
Heuristique|n. f.|soutenu|Méthode de découverte qui facilite la recherche sans garantir toujours la solution.|méthode exploratoire|Cette ___ aide à trouver une piste.
Apodose|n. f.|rare|Partie d'un énoncé conditionnel qui exprime sa conséquence.|proposition conséquente|L'___ contient la conséquence.
Idéation|n. f.|rare|Processus mental de formation et de combinaison des idées.|élaboration mentale|L'___ précède parfois la rédaction.
Agnosie|n. f.|rare|Trouble qui empêche de reconnaître des objets ou des stimuli malgré des fonctions sensorielles relativement préservées.|trouble de reconnaissance|Le terme ___ désigne un trouble de reconnaissance.
Incommensurable|adj.|soutenu|Qui ne peut être mesuré à l'aide d'une unité commune, ou est d'une ampleur immense.|sans commune mesure|La différence paraît ___.
`),
moreChapter("Le pouvoir des institutions","Le vocabulaire politique et social.",`
Prérogative|n. f.|soutenu|Droit ou pouvoir particulier attaché à une fonction ou à un statut.|attribution|Cette décision relève de sa ___.
Souveraineté|n. f.|soutenu|Autorité suprême exercée sur un territoire ou dans un ordre politique.|pouvoir suprême|Le texte garantit la ___ de l'État.
Oligarchie|n. f.|soutenu|Mode de gouvernement où le pouvoir est concentré entre les mains de quelques personnes.|gouvernement des quelques-uns|Le régime évolue vers une ___.
Ploutocratie|n. f.|rare|Organisation politique dans laquelle les personnes les plus riches détiennent le pouvoir.|gouvernement des riches|L'auteur critique la ___.
Hégémonie|n. f.|soutenu|Domination ou prééminence durable d'un groupe sur d'autres.|suprématie|Le parti cherchait à conserver son ___.
Démagogie|n. f.|soutenu|Pratique qui cherche à séduire un public en flattant ses passions plutôt qu'en raisonnant.|flatterie politique|Il critique la ___ du discours.
Sédition|n. f.|soutenu|Soulèvement collectif contre une autorité établie.|rébellion|Le récit évoque une ___.
Pérennisation|n. f.|soutenu|Action de rendre une mesure ou un dispositif durable.|maintien durable|Le débat porte sur la ___ du financement.
`),
moreChapter("La société et ses mécanismes","Comprendre les structures collectives.",`
Anomie|n. f.|rare|Situation dans laquelle les normes sociales perdent leur cohérence ou leur force.|désorganisation normative|Cette rupture engendra une forme d'___.
Endogamie|n. f.|soutenu|Pratique consistant à choisir un conjoint au sein de son propre groupe social.|mariage intragroupe|L'étude porte sur l'___.
Exogamie|n. f.|soutenu|Pratique consistant à choisir un conjoint en dehors de son groupe.|mariage extérieur|Cette société favorise l'___.
Stratification|n. f.|soutenu|Organisation d'un ensemble en couches ou niveaux hiérarchisés.|hiérarchisation|La ___ sociale évolue lentement.
Acculturation|n. f.|soutenu|Transformation culturelle issue du contact durable entre des groupes.|adaptation culturelle|L'___ modifie les pratiques collectives.
Syncrétisme|n. m.|soutenu|Combinaison de doctrines ou de traditions initialement distinctes.|fusion culturelle|Ce rite témoigne d'un ___ religieux.
Essentialisme|n. m.|soutenu|Conception qui attribue aux êtres ou groupes une essence stable et déterminante.|conception essentialiste|Le texte critique cet ___.
Réification|n. f.|rare|Action de traiter une personne, une idée ou une relation comme une chose.|objectification|Le philosophe dénonce cette ___.
`),
moreChapter("Les mots du droit","Les nuances des actes et des règles.",`
Caducité|n. f.|soutenu|Perte d'effet d'un acte jusque-là valable à la suite d'un événement ou d'un délai.|expiration|La ___ du mandat fut constatée.
Jurisprudence|n. f.|soutenu|Ensemble des décisions de justice qui éclairent l'interprétation des règles de droit.|pratique judiciaire|Cette décision modifie la ___.
Dérogation|n. f.|soutenu|Exception prévue ou autorisée à une règle générale.|exception|Il a obtenu une ___.
Abrogation|n. f.|soutenu|Suppression pour l'avenir d'une disposition juridique.|suppression|Le vote entraîne l'___ du texte.
Forclusion|n. f.|rare|Perte du droit d'accomplir une démarche en raison de l'expiration d'un délai applicable.|déchéance|Le délai dépassé a entraîné la ___.
Dol|n. m.|soutenu|En droit des contrats, manœuvre ou dissimulation intentionnelle destinée à tromper un cocontractant.|tromperie|Il invoque le ___ dans sa contestation.
Usufruit|n. m.|soutenu|Droit d'utiliser un bien appartenant à autrui et d'en percevoir les produits sans en être pleinement propriétaire.|droit de jouissance|Elle conserve l'___ de la maison.
Onéré|adj.|rare|Chargé d'une obligation ou d'une dépense.|grevé|Le patrimoine est ___ de charges.
`),
moreChapter("Le langage économique","Les mécanismes et leurs conséquences.",`
Externalité|n. f.|soutenu|Effet qu'une activité produit sur des tiers sans compensation directe par le marché.|effet externe|Le bruit est une ___ négative.
Rente|n. f.|soutenu|Revenu périodique ou avantage économique tiré d'une situation favorable.|revenu régulier|Il bénéficie d'une ___.
Stagflation|n. f.|rare|Situation associant stagnation économique et inflation élevée.|stagnation inflationniste|La crise suscita des craintes de ___.
Amortissement|n. m.|soutenu|Répartition comptable du coût d'un actif sur sa durée d'utilisation ou remboursement progressif d'une dette.|étalement|L'___ est réparti sur plusieurs années.
Élasticité|n. f.|soutenu|Mesure de la réaction relative d'une variable à la variation relative d'une autre.|sensibilité|L'___ de la demande est élevée.
Solvabilité|n. f.|soutenu|Capacité à honorer ses dettes, notamment à long terme.|capacité de paiement|L'analyse évalue la ___ de l'entreprise.
Arbitrage|n. m.|soutenu|Choix entre plusieurs possibilités qui présentent des avantages et des coûts différents.|compromis|Cet ___ privilégie la qualité.
Thésaurisation|n. f.|soutenu|Accumulation de monnaie ou de biens que l'on soustrait à la circulation ou à l'usage.|accumulation|La ___ réduit la monnaie en circulation.
`),
moreChapter("Les mots de la science","Les outils de l'observation et de l'explication.",`
Isomorphisme|n. m.|rare|Correspondance entre deux structures qui conserve leurs relations essentielles.|équivalence structurelle|Le mathématicien établit un ___.
Entropie|n. f.|soutenu|Grandeur thermodynamique liée au nombre d'états microscopiques compatibles avec l'état macroscopique.|grandeur thermodynamique|L'___ du système augmente.
Homéostasie|n. f.|soutenu|Maintien dynamique de conditions internes relativement stables dans un organisme.|régulation interne|La transpiration participe à l'___.
Catalyse|n. f.|soutenu|Accélération d'une réaction chimique par une substance régénérée au cours du mécanisme.|accélération réactionnelle|La ___ réduit le temps de réaction.
Allométrie|n. f.|rare|Étude des relations entre les variations de taille de différentes parties d'un organisme.|croissance relative|Le biologiste analyse l'___.
Anisotropie|n. f.|rare|Propriété d'un matériau dont les caractéristiques varient selon la direction considérée.|dépendance directionnelle|Le cristal présente une ___.
Hystérésis|n. f.|rare|Dépendance de l'état d'un système envers les états ou sollicitations qu'il a connus précédemment.|effet de mémoire|Le matériau présente une ___ magnétique.
Convergence|n. f.|soutenu|Tendance de plusieurs éléments ou résultats à se rapprocher d'une même limite ou direction.|rapprochement|La ___ des mesures renforce l'analyse.
`),
moreChapter("Décrire ce qui change","Les mutations et leurs rythmes.",`
Inflexion|n. f.|soutenu|Modification sensible de direction, de ton ou de tendance.|changement d'orientation|Cette décision marque une ___.
Métamorphose|n. f.|soutenu|Transformation profonde de forme, de nature ou d'apparence.|transformation|Le quartier connut une véritable ___.
Stase|n. f.|rare|Arrêt ou ralentissement d'un mouvement ou d'une circulation.|stagnation|Le récit traverse une période de ___.
Inertie|n. f.|soutenu|Tendance d'un système à conserver son état ou à résister à une modification.|résistance au changement|L'___ retarde la réforme.
Bifurcation|n. f.|soutenu|Séparation d'une trajectoire en plusieurs directions possibles.|embranchement|Le projet connaît une ___.
Rémanence|n. f.|soutenu|Persistance d'un effet après la disparition de sa cause immédiate.|persistance|Une ___ visuelle subsiste.
Dilution|n. f.|soutenu|Diminution de la concentration ou, au figuré, affaiblissement par dispersion.|affaiblissement|La multiplication des objectifs provoque leur ___.
Cristallisation|n. f.|soutenu|Formation de cristaux ou, au figuré, fixation progressive d'idées ou de sentiments.|consolidation|La crise mène à une ___ des positions.
`),
moreChapter("Les mots de la synthèse","Conclure, nuancer et relier.",`
Subsumer|v.|rare|Ranger un cas particulier sous un concept ou une règle plus générale.|englober|Il cherche à ___ ces exemples sous un même principe.
Circonscrire|v.|soutenu|Délimiter précisément l'étendue d'une chose ou d'un problème.|délimiter|Il faut ___ la question.
Extrapoler|v.|soutenu|Étendre un résultat ou une tendance au-delà des observations disponibles.|projeter|Il serait hasardeux d'___ ces chiffres.
Infirmer|v.|soutenu|Montrer qu'une affirmation ou une hypothèse n'est pas fondée.|invalider|Ces données pourraient ___ la théorie.
Pondération|n. f.|soutenu|Attribution de poids différents à des éléments ou attitude mesurée.|mise en balance|La ___ des critères modifie le classement.
Concomitance|n. f.|soutenu|Fait que plusieurs événements surviennent au même moment.|simultanéité|La ___ des phénomènes n'implique pas de causalité.
Augurer|v.|soutenu|Tirer d'indices une prévision sur ce qui pourrait arriver.|présager|Ces signes laissent ___ une amélioration.
Confluer|v.|soutenu|Se rejoindre en un même point, comme des cours d'eau ou des tendances.|converger|Les arguments semblent ___ vers cette conclusion.
`)
]}
];
