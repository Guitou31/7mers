// Généré par parse_courtisans.py depuis courtisans.json — garder les deux fichiers identiques
window.COURTISANS_DATA = {
  "_meta": {
    "source": "Courtisans - consignes et contenu pour le site.md",
    "nb_ecoles": 38,
    "nb_techniques": 40
  },
  "regles_ecoles": [
    {
      "titre": "Acquérir une école",
      "blocs": [
        {
          "type": "p",
          "texte": "Une école de courtisan coûte 20 PP si elle est de la Nation du personnage, 30 PP sinon. L’élève reçoit les deux métiers de l’école, un rang dans chacune de ses cinq techniques oratoires (trois techniques propres, Exploiter les faiblesses pour la Nation de l’école, et Voir le style) ainsi que la capacité d’Apprenti. Il devient Compagnon lorsque quatre de ses techniques atteignent le rang 4, et Maître lorsque les cinq atteignent le rang 5. L’école lève les restrictions de création de ses métiers : l’élève les reçoit même s’il n’en remplit pas les conditions de nationalité, de sexe ou de naissance (Barde, Courtisane, Dilettante, Guérisseur, Gwai Liao, Skalde)."
        },
        {
          "type": "p",
          "texte": "**RM** désigne le rang de maîtrise dans l’école : 1 pour un Apprenti, 2 pour un Compagnon, 3 pour un Maître."
        }
      ]
    },
    {
      "titre": "Compétences d’Influence",
      "blocs": [
        {
          "type": "p",
          "texte": "Chaque école indique ses compétences d’Influence : ce sont celles du tableau d’Intrigue auxquelles ses deux métiers donnent accès. Les techniques oratoires d’une école ne peuvent se greffer que sur une Influence portée par l’une de ces compétences : c’est ce qui donne sa couleur à chaque école. Les compétences données « au choix » dépendent des options que l’élève retient dans un métier à choix (Artiste, Bateleur, Courtisane, Érudit, Gwai Liao, Professeur). Si une capacité ou une technique de l’école repose sur l’une d’elles et que l’élève, qui possédait déjà ce métier, ne l’avait pas retenue, il peut « oublier » l’une des compétences qu’il y avait choisies pour la prendre à sa place."
        }
      ]
    },
    {
      "titre": "Cumul des bonus",
      "blocs": [
        {
          "type": "p",
          "texte": "Les bonus de Défense (passive ou active) donnés par les capacités d’écoles différentes ne se cumulent pas : le courtisan n’en applique qu’un à la fois. Il peut en revanche le cumuler avec celui d’une technique. Sauf mention contraire, une augmentation gratuite ou un bonus donné sur une compétence vaut pour tous les jets de cette compétence, en Intrigue comme en dehors ; des capacités identiques venant d’écoles différentes (augmentations gratuites ou bonus au résultat) ne se cumulent pas sur une même compétence."
        }
      ]
    },
    {
      "titre": "Louange et blâme",
      "blocs": [
        {
          "type": "p",
          "texte": "Une œuvre ou une louange publique réussie fait gagner 1 point de Rang social à celui qu’elle célèbre."
        }
      ]
    }
  ],
  "vue_ensemble": {
    "colonnes": [
      "École",
      "Nation",
      "Métiers",
      "Techniques propres"
    ],
    "note": "Chaque école enseigne en outre Exploiter les faiblesses (pour sa Nation) et Voir le style."
  },
  "regles_techniques": [
    {
      "titre": "Employer une technique oratoire",
      "blocs": [
        {
          "type": "p",
          "texte": "Voici comment une technique oratoire s’articule avec le jet d’Influence."
        },
        {
          "type": "liste",
          "items": [
            "**Technique offensive.** Elle s’annonce à la place d’une Influence simple. Le courtisan choisit la compétence d’Influence qui porte son propos : elle fixe le Trait du jet, la Défense active que la cible peut opposer et le jet de dommages. Il lance [Trait + rang de la technique] au lieu de [Trait + compétence]. Sauf mention contraire, les dommages restent ceux de la compétence choisie.",
            "**Technique défensive.** Elle remplace la compétence dans la Défense active : [Trait de la défense + rang de la technique]. Elle coûte une action, comme toute Défense active.",
            "**Technique passive.** Son effet s’applique en permanence, sans action.",
            "**Préparation, contre, réserve.** Le texte de la technique précise quand et comment elle se déclenche."
          ]
        },
        {
          "type": "p",
          "texte": "Une action ne porte qu’une technique à la fois ; les effets passifs se cumulent avec elle."
        },
        {
          "type": "p",
          "texte": "Certaines techniques oratoires portent le nom d’une technique de combat (Feinte, Coup bas, Désarmer…). Ce sont des techniques distinctes, qui s’apprennent séparément."
        }
      ]
    },
    {
      "titre": "Rappel du système d’Intrigue",
      "blocs": [
        {
          "type": "p",
          "texte": "Une Influence est un jet de [Trait + compétence] en gardant [Trait] dés, contre la Défense passive de la cible (10 + Esprit + Panache + dés de Réputation maximum). La cible peut lui opposer une Défense active (Trait + compétence, selon le tableau) en sacrifiant une action. Les dommages se lancent avec [Trait + compétence] en gardant [Trait] ; ce qui dépasse l’armure d’Humeur devient de la Tension. On est vaincu à 5 × Détermination points de Tension. Une Frustration absorbe 5 × Esprit points d’Influence, au prix de −1g0 à tous les tests sociaux ; on est aussi vaincu lorsque les Frustrations atteignent le rang de Détermination."
        }
      ]
    },
    {
      "titre": "Voir le style : difficultés",
      "blocs": [
        {
          "type": "p",
          "texte": "Les continents sont la Théah, l’Empire du Croissant, l’Ifri, l’Aztlan, les Mille Nations et le Cathay."
        },
        {
          "type": "table",
          "lignes": [
            [
              "École de l’adversaire",
              "ND"
            ],
            [
              "L’adversaire n’a aucune école, ou a la même que le personnage",
              "10"
            ],
            [
              "École de la même Nation que le personnage",
              "15"
            ],
            [
              "École du même continent que le personnage",
              "20"
            ],
            [
              "École d’un autre continent",
              "25"
            ],
            [
              "École à l’enseignement fermé (Académie inquisitoriale, Harems impériaux, Fraternité de la Côte…)",
              "30"
            ],
            [
              "L’adversaire est un Grand Maître de son école",
              "+10"
            ]
          ]
        }
      ]
    }
  ],
  "ecoles": [
    {
      "nom": "Cour de Glenayre",
      "partie": "Écoles de Théah",
      "region": "Avalon",
      "nation": "Avalon",
      "metiers": [
        "Courtisan",
        "Intendant"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Commander",
        "Danse",
        "Diplomatie",
        "Droit",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Marchandage",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Désarmer"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Avalon"
        },
        {
          "nom": "Force d’âme"
        },
        {
          "nom": "Logorrhée"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je vous écoute, messire. Je vous écoute depuis une heure, et vous n’avez toujours rien dit. »",
      "description": [
        "La cour de Glenayre est celle de la reine Elaine d’Avalon : elle se tient au château du même nom, qui couronne Carleon, la capitale, cité magique dressée sur des falaises noires au-dessus de la Mer du Commerce. Le château n’a que dix ans. La Reine y siège dans une salle du trône aux murs blancs comme l’écume, où des arbres vivants s’enlacent à des piliers veinés d’or ; des centaines de diplomates, de courtisans et de chevaliers y tiennent à l’aise, et la magie du lieu porte sa voix jusqu’au dernier d’entre eux. Les envoyés de tout Terra louent les maisons voisines pour rester à portée de la cour.",
        "Dans une cour où tout s’entend, on apprend à durer : parler sans rien promettre, encaisser sans broncher, rappeler l’autre aux convenances. L’école use l’adversaire plus qu’elle ne l’abat, et peine à conclure face à plus patient qu’elle."
      ],
      "niveaux": {
        "apprenti": "Le courtisan ajoute 2 points par RM à sa Défense passive.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur toutes ses Défenses actives.",
        "maitre": "Une fois par tour, il peut effectuer une Défense active sans dépenser de dé d’action."
      },
      "notes": []
    },
    {
      "nom": "Compagnie Cranna",
      "partie": "Écoles de Théah",
      "region": "Avalon",
      "nation": "Avalon",
      "metiers": [
        "Comédien",
        "Espion"
      ],
      "competences_influence": [
        "Chant",
        "Comédie",
        "Création littéraire",
        "Danse",
        "Duperie",
        "Éloquence",
        "Galvaniser",
        "Inciter",
        "Interrogatoire",
        "Narrer",
        "Persifler",
        "Séduction"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Citations célèbres"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Avalon"
        },
        {
          "nom": "Impromptu"
        },
        {
          "nom": "Réplique"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je ne mens jamais, milady. Je joue — et vous avez payé votre place. »",
      "description": [
        "Edward Cranna est un dramaturge avalonien, et sa troupe l’instrument de ses pièces : il y invente des héros bravaches taillés pour ses comédiens. Pour le rôle-titre de The King of Blades (« le Roi des Lames »), il engagea Ronan Lehane, un bretteur formé à l’Académie de Duellistes Valroux, tant son jeu d’épée l’avait impressionné ; la première actrice, la fougueuse Lenora, venait des Marches. La compagnie paie bien et joue aussi la tragédie vodaccie traditionnelle — c’est au dernier acte de l’une d’elles que Lenora fut poignardée à mort, en scène, par une actrice masquée.",
        "Ses comédiens tiennent un rôle hors de scène aussi sûrement que sur les planches : à la cour, on ne leur parle jamais à visage découvert. Ils citent, répliquent, improvisent, toujours dans la peau d’un autre. Démasqué, le comédien perd l’essentiel de ses moyens."
      ],
      "niveaux": {
        "apprenti": "Le comédien bénéficie d’une augmentation gratuite sur ses jets de Comédie. Il maîtrise en outre un rôle (identité, rang, manières) : pour le percer à jour, il faut remporter une opposition de [Esprit + Comportementalisme] contre son [Panache + Comédie]. Tant que le rôle tient, l’Humeur qu’on lui oppose est celle qu’inspire le personnage joué.",
        "compagnon": "Il gagne un rang en Comédie, qui peut ainsi atteindre le rang 6, et maîtrise désormais trois rôles.",
        "maitre": "Il peut contrefaire une personne précise qu’il a observée au moins une heure : jet de [Esprit + Comédie] contre un ND de 25, réduit de 5 par heure d’observation supplémentaire (minimum 10). Il maîtrise un nombre de rôles égal à deux fois son rang de Comédie."
      },
      "notes": []
    },
    {
      "nom": "Seanchaí",
      "partie": "Écoles de Théah",
      "region": "Avalon",
      "nation": "Inismore",
      "metiers": [
        "Barde",
        "Courtisan"
      ],
      "competences_influence": [
        "Cancanier",
        "Chant",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Compliments mielleux"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Avalon"
        },
        {
          "nom": "Mot d’esprit"
        },
        {
          "nom": "Ouverture cinglante"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Asseyez-vous, ô roi. La chanson est longue, et vous n’y êtes pas à votre avantage. »",
      "description": [
        "En Inismore, on ne se déclare pas barde tout seul : le dalta, l’apprenti, doit un jour se présenter devant les maîtres bardes — les seanchaí — pour faire valider sa formation. Le titre a son pendant dans les Marches des Highlands, où le seanchaidh, le « guerrier-poète », est à la fois conteur et historien, versé dans les lois et les coutumes anciennes.",
        "Gardiens des histoires du pays, ils font et défont une réputation d’un couplet, et connaissent assez la coutume pour l’opposer à qui l’oublie. Leur art veut un auditoire : en aparté, il perd de son mordant."
      ],
      "niveaux": {
        "apprenti": "Le barde bénéficie d’une augmentation gratuite sur ses jets de Chant. Lorsqu’il loue publiquement quelqu’un (voir « Louange et blâme »), celui-ci gagne 1 + RM points de Rang social au lieu de 1.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses Défenses actives, et ajoute 5 points à sa Défense passive contre les Influences par Chant, Charmer et Danse.",
        "maitre": "Il gagne un rang en Ouverture cinglante, qui peut ainsi atteindre le rang 6, et ses Ouvertures cinglantes lancent et gardent un dé de dommages supplémentaire (+1g1)."
      },
      "notes": []
    },
    {
      "nom": "Saoi de l’Aosdána",
      "partie": "Écoles de Théah",
      "region": "Avalon",
      "nation": "Inismore",
      "metiers": [
        "Artiste",
        "Courtisan"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Narrer",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [
        "Chant",
        "Création littéraire"
      ],
      "techniques": [
        {
          "nom": "Échappatoire"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Avalon"
        },
        {
          "nom": "Impromptu"
        },
        {
          "nom": "Vers truculents"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Votre portrait est achevé, monseigneur. J’ai peint ce que j’ai vu ; j’en suis navré. »",
      "description": [
        "L’Aosdána est une association d’artistes inishs soutenue par l’État ; le titre de saoi (« sage ») est le plus grand honneur qu’elle décerne, réservé aux artistes d’exception. L’île ne manque pas de scènes où les entendre : à Liumech, le cabaret Stelladora accueille des artistes venus de toute l’Inismore. On prête au saoi le coude léger, un sourire qui désarme et le sens de l’entraide — et l’on sait qu’il se mettra en danger pour protéger un artiste, d’où qu’il vienne en Théah.",
        "L’œuvre est leur arme : commandée par un protecteur, elle élève ; improvisée sous le nez d’un rival, elle le ridiculise. Mais le saoi fait passer les siens avant lui : il suffit de s’en prendre à un autre artiste pour qu’il sorte de sa réserve et s’expose."
      ],
      "niveaux": {
        "apprenti": "Lorsqu’il consacre une œuvre à quelqu’un (voir « Louange et blâme »), celui-ci gagne 1 + RM points de Rang social au lieu de 1. Il bénéficie aussi d’une augmentation gratuite sur ses jets de Charmer.",
        "compagnon": "Il gagne un rang en Impromptu, qui peut ainsi atteindre le rang 6.",
        "maitre": "Répartie-réflexe : à tout moment, qu’il lui reste des dés d’action ou non, il peut tenter une Défense active sans en dépenser, mais son rang de compétence compte alors pour moitié (arrondi à l’inférieur). Si elle échoue, il ne peut pas tenter d’autre Défense active jusqu’au prochain tour. Elle est impossible quand toute Défense active lui est interdite, et ne peut jamais servir à une Réplique."
      },
      "notes": []
    },
    {
      "nom": "Los Grandes",
      "partie": "Écoles de Théah",
      "region": "Castille",
      "nation": "Castille",
      "metiers": [
        "Courtisan",
        "Érudit"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [
        "Création littéraire",
        "Droit",
        "Éloquence",
        "Philosophie",
        "Théologie"
      ],
      "techniques": [
        {
          "nom": "Esprit acéré"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Castille"
        },
        {
          "nom": "Mur d’insultes"
        },
        {
          "nom": "Voler la parole"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Répétez cela plus haut, señor. Je veux que toute la salle sache pourquoi vous quitterez la ville. »",
      "description": [
        "En Castille, le terme Grande désigne tout noble possédant des terres, mais il s’entend d’abord de ceux qui dirigent l’un des cinq ducados. Ces familles ont longtemps régné en rois et en reines sur leurs terres, et le peuple les traite toujours comme tels : elles y font la loi et y rendent la justice, tant qu’elles ne contrarient ni un ordre du roi Sandoval ni les plans de l’Inquisition. Le monarque lui-même n’a jamais été que le plus faible des Grandes, chargé de maintenir l’équilibre entre des maisons plus riches et mieux armées que la sienne.",
        "De cet équilibre est né un art de cour où rien ne se règle en privé. Un Grande ne plaide pas, il prend la salle à témoin : chaque mot est pesé pour ceux qui écoutent autant que pour celui qu’il vise, car l’honneur castillian n’existe que dans le regard d’autrui. Les héritiers des maisons ducales s’y forment dès l’enfance, entre les précepteurs qui leur enseignent le droit, la théologie et les lettres, et les réceptions où ils voient leurs aînés défaire un rival d’une phrase sans jamais hausser le ton. L’école coupe la parole, enchaîne les traits et écrase les seconds couteaux sous le mépris ; elle ne cherche pas à convaincre l’adversaire, mais à lui retirer la considération de l’assistance.",
        "Le verbe est souvent la dernière arme qui leur reste, et ils en usent d’autant plus volontiers en public. C’est aussi la limite du style : sans galerie, il perd son ressort. Dans un tête-à-tête, un cabinet fermé ou une salle d’interrogatoire, le Grande n’a plus personne à prendre à témoin, et un adversaire indifférent au qu’en-dira-t-on lui échappe."
      ],
      "niveaux": {
        "apprenti": "Devant au moins trois témoins de qualité (Rang social de 10 ou plus), le courtisan lance un dé non gardé supplémentaire sur ses jets d’Influence.",
        "compagnon": "Dans les mêmes conditions, il bénéficie d’une augmentation gratuite sur ses jets d’Étiquette, et ajoute à ses dommages d’Influence 1 point par témoin de qualité (maximum 5).",
        "maitre": "Chaque Frustration qu’il inflige en public lui rapporte 1 point de Rang social."
      },
      "notes": []
    },
    {
      "nom": "Concilio de la Razón",
      "partie": "Écoles de Théah",
      "region": "Castille",
      "nation": "Castille",
      "metiers": [
        "Intendant",
        "Prêtre"
      ],
      "competences_influence": [
        "Chant",
        "Commander",
        "Création littéraire",
        "Diplomatie",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Marchandage",
        "Narrer",
        "Philosophie",
        "Théologie"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Castille"
        },
        {
          "nom": "Réplique"
        },
        {
          "nom": "Répondre par une question"
        },
        {
          "nom": "Rompre l’échange"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Vous souhaitez parler au roi ? Vous lui parlez. Je suis son oreille — et, à l’occasion, sa main. »",
      "description": [
        "El Concilio de la Razón est la première puissance gouvernementale de Castille. Huit cardinaux y siègent : un par ducado, un pour le « ducado de Ultramar », un pour la famille Sandoval et un pour la Cité vaticine. Ils servent jusqu’à la mort, à moins de se retirer — ce qui, sous Verdugo, exige sa bénédiction. C’est ce conseil qui a refusé au jeune roi le titre de Rex Castilium, qui dissèque et reformule chacun de ses décrets au point que l’on parle de « monarchie conditionnelle », et qui l’a fait installer à la Cité vaticine. Pris un à un, ses membres peuvent sembler tempérés et aimables ; tous estiment que le Concilio gouvernera mieux qu’un enfant.",
        "Leurs secrétaires et auditeurs pratiquent l’art de ne jamais répondre : une question en appelle une autre, jusqu’à ce que l’audience soit levée. Habitués à n’être pas contredits, ils attaquent peu et mal."
      ],
      "niveaux": {
        "apprenti": "L’administrateur bénéficie d’une augmentation gratuite sur ses Défenses actives effectuées avec Diplomatie, Philosophie ou Théologie. Hors Intrigue, cette augmentation vaut pour ses jets d’opposition avec ces compétences.",
        "compagnon": "Il gagne un rang en Réplique, qui peut ainsi atteindre le rang 6.",
        "maitre": "L’augmentation gratuite s’étend à toutes ses Défenses actives, et il ajoute 5 points à sa Défense passive."
      },
      "notes": []
    },
    {
      "nom": "Séminaire maxentin",
      "partie": "Écoles de Théah",
      "region": "Castille",
      "nation": "Cité vaticine (Castille)",
      "metiers": [
        "Prêtre",
        "Professeur"
      ],
      "competences_influence": [
        "Chant",
        "Convaincre",
        "Création littéraire",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Narrer",
        "Philosophie",
        "Théologie"
      ],
      "competences_au_choix": [
        "Droit"
      ],
      "techniques": [
        {
          "nom": "Argutie"
        },
        {
          "nom": "Chausse-trappe"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Castille"
        },
        {
          "nom": "Feinte"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je vous accorde la majeure. Je vous accorde la mineure. La conclusion, en revanche, vous déshonore. »",
      "description": [
        "À l’extrémité orientale de la Cité vaticine, le Séminaire maxentin compte parmi les plus grandes universités de Théah. Il doit son nom au hiérophante Maxentius, qui le fonda à la suite d’un débat théologique ; on y vient du monde entier, dès douze ans pour la première année, et des écoles préparatoires occupent son enceinte. Bien qu’il vive sous le nez de l’Inquisition, il n’épouse pas la vision du cardinal Verdugo.",
        "On y dispute des jours entiers selon les règles de l’école : argument, objection, piège. Hors du terrain des idées — devant la raillerie ou le charme — le séminariste est moins à l’aise."
      ],
      "niveaux": {
        "apprenti": "Il bénéficie d’une augmentation gratuite sur ses jets de Théologie ou de Philosophie.",
        "compagnon": "Il gagne un rang en Théologie ou en Philosophie (au choix), qui peut ainsi atteindre le rang 6.",
        "maitre": "Au début de chaque Intrigue, il ajoute à sa réserve un nombre de dés de Réputation égal à son rang de Philosophie. Ces dés ne comptent pas dans sa Défense passive."
      },
      "notes": []
    },
    {
      "nom": "Académie inquisitoriale",
      "partie": "Écoles de Théah",
      "region": "Castille",
      "nation": "Cité vaticine (Castille)",
      "metiers": [
        "Bourreau",
        "Prêtre"
      ],
      "competences_influence": [
        "Chant",
        "Création littéraire",
        "Diplomatie",
        "Duperie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Interrogatoire",
        "Intimidation",
        "Narrer",
        "Philosophie",
        "Théologie"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Analyse comportementale"
        },
        {
          "nom": "Coup bas"
        },
        {
          "nom": "Désarmer"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Castille"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Nous avons tout notre temps, mon fils. Reprenons depuis le début. »",
      "description": [
        "L’Académie inquisitoriale loge entre les murs de la Haute chancellerie — jadis cour suprême du droit vaticin, devenue maison mère de l’Inquisition, que Verdugo a fait rebâtir en fort en étoile à la mode vodaccie. On y entre volontaire, à tout âge, souvent poussé par le prêtre de sa paroisse ; beaucoup d’élèves sont des orphelins de l’île Vaticine. La vie y est rigoureuse et coupée du monde.",
        "On y enseigne à faire parler et à faire taire. L’inquisiteur ne discute pas, il instruit : question après question, il cherche la faille et s’y tient. Sa réputation le précède, ce qui lui ferme autant de portes qu’elle lui en ouvre."
      ],
      "niveaux": {
        "apprenti": "L’inquisiteur bénéficie d’une augmentation gratuite sur ses jets d’Interrogatoire et d’Intimidation.",
        "compagnon": "Il gagne un rang en Interrogatoire, qui peut ainsi atteindre le rang 6.",
        "maitre": "Sa Moralité, même négative, lui donne des dés de Réputation (1 par tranche de 10 points, en valeur absolue), qu’il peut ajouter à ceux de son Rang social dans une même Intrigue."
      },
      "notes": []
    },
    {
      "nom": "Chancellerie eisenöre",
      "partie": "Écoles de Théah",
      "region": "Eisen",
      "nation": "Eisen",
      "metiers": [
        "Commandement",
        "Intendant"
      ],
      "competences_influence": [
        "Commander",
        "Diplomatie",
        "Droit",
        "Étiquette",
        "Galvaniser",
        "Marchandage",
        "Persifler"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Allusion brutale"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Eisen"
        },
        {
          "nom": "Hausser le ton"
        },
        {
          "nom": "Remarque acerbe"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Vous mangez à ma table depuis trois mois. Dites-moi ce que vous y avez apporté. »",
      "description": [
        "L’Eisen sort déchirée de la guerre, et ce qui y tient encore debout le doit souvent à des gens sans titre. Wilma Probst en est le modèle : fille ordinaire qui apprit à lire très tôt, elle devint page à la cour de l’imperator, porta les messages du gouvernement puis des barons, et étudia sur son temps libre la politique et les rouages de la bureaucratie eisenöre. Bras droit de Niklas Träge, elle est aujourd’hui le gouverneur de fait de Freiburg ; les matins où la Cité libre est encore debout, les gens bien informés savent qui remercier.",
        "Ces intendants ne séduisent pas, ils ordonnent, et une phrase lapidaire sur les parasites leur tient lieu d’éloquence. Peu habitués à ce qu’on leur réponde avec esprit, ils s’en trouvent vite embarrassés."
      ],
      "niveaux": {
        "apprenti": "Quand une Influence adverse échoue contre sa Défense passive, l’intendant gagne une augmentation gratuite par tranche de 5 points de marge d’échec, à utiliser sur sa prochaine Influence contre cet adversaire. Elles sont perdues à la fin du tour, ou si l’adversaire l’attaque de nouveau avant qu’il ne s’en serve.",
        "compagnon": "Il bénéficie d’une augmentation gratuite par RM sur ses jets de Commander.",
        "maitre": "Patience : lorsqu’il porte une Influence avec une action gardée en réserve, il lance un dé de dommages non gardé supplémentaire par phase passée à attendre (maximum : son Esprit). Il ne peut garder ainsi qu’un seul dé d’action à la fois ; tant qu’il attend, ses autres dés ne servent qu’à se défendre ou à être mis en réserve."
      },
      "notes": []
    },
    {
      "nom": "L’Ami du Roi",
      "partie": "Écoles de Théah",
      "region": "Montaigne",
      "nation": "Montaigne",
      "metiers": [
        "Courtisan"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Allusion brutale"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Montaigne"
        },
        {
          "nom": "Rappel humiliant"
        },
        {
          "nom": "Remarque acerbe"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« L’acier ou l’esprit ? Choisissez l’acier, mon cher : une épée, au moins, cela s’emprunte. »",
      "description": [
        "« Ami du Roi » : ainsi nomme-t-on les courtisans les plus proches du souverain de Montaigne, ceux qui peuvent user de la faveur royale pour régler un problème. Leur théâtre est le château du Soleil, le nouveau palais de l’Empereur Léon Alexandre, tout en galas et en fêtes interminables réservés à des invités choisis. La règle du lieu est simple : qui amuse l’Empereur fait fortune, qui l’ennuie finit ses jours en prison, et qui l’insulte monte à la guillotine. Blasé, il bannit sans façon ceux qui ne lui plaisent pas.",
        "L’école est la plus agressive de Théah : rien n’y est trop bas, et l’on gagne en faisant fuir l’adversaire de la salle de bal. Elle sait mal reculer."
      ],
      "niveaux": {
        "apprenti": "Le courtisan ajoute 3 points aux dommages de chacune de ses Influences.",
        "compagnon": "Il peut dépenser un dé de Rang social pour obliger un adversaire à relancer une Défense active réussie contre lui ; le second résultat s’applique.",
        "maitre": "Chaque point de marge de son jet d’Influence au-delà de la Défense passive de la cible ajoute 1 point aux dommages (maximum : 5 × son Esprit)."
      },
      "notes": [
        "L’école n’enseigne qu’un métier ; en compensation, l’élève reçoit 3 points à répartir dans les compétences de Courtisan."
      ]
    },
    {
      "nom": "Voix des sans-voix",
      "partie": "Écoles de Théah",
      "region": "Montaigne",
      "nation": "Montaigne",
      "metiers": [
        "Arnaqueur",
        "Politicien"
      ],
      "competences_influence": [
        "Agitation",
        "Comédie",
        "Corruption",
        "Diplomatie",
        "Duperie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Montaigne"
        },
        {
          "nom": "Hausser le ton"
        },
        {
          "nom": "Logorrhée"
        },
        {
          "nom": "Relancer sur un tiers"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Qui je suis ? Personne, monsieur. Seulement, nous sommes dix mille comme moi devant votre porte. »",
      "description": [
        "La Voix des sans-voix parle pour ceux qui ne le peuvent pas, par impuissance ou par crainte, dans un pays où l’Empereur impose bien des épreuves à son peuple. Sa règle d’honneur tient en un refus : écarter toute solution qui l’avantagerait elle-même mais nuirait à ceux qu’elle représente. Son arme tient en deux mots — « J’accuse ! » — lancés assez haut pour faire fléchir une bande de gros bras.",
        "Avocats des humbles, pamphlétaires, tribuns de taverne : l’école apprend à tenir une foule et à retourner contre les puissants leurs propres mots. Dans un salon fermé, sans peuple derrière elle, sa voix porte moins."
      ],
      "niveaux": {
        "apprenti": "Le tribun bénéficie d’une augmentation gratuite sur ses jets d’Agitation et de Galvaniser.",
        "compagnon": "Il reçoit l’avantage Orateur. Lorsqu’il s’adresse à une foule ou parle au nom d’un groupe d’au moins dix personnes présentes, il bénéficie de deux augmentations gratuites sur ses Influences.",
        "maitre": "Il gagne un rang en Éloquence, qui peut ainsi atteindre le rang 6. Les gains et les pertes de Rang social que provoquent ses discours sont augmentés de 1."
      },
      "notes": []
    },
    {
      "nom": "Universités de Buché",
      "partie": "Écoles de Théah",
      "region": "Montaigne",
      "nation": "Montaigne",
      "metiers": [
        "Avoué",
        "Professeur"
      ],
      "competences_influence": [
        "Convaincre",
        "Création littéraire",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Interrogatoire"
      ],
      "competences_au_choix": [
        "Théologie"
      ],
      "techniques": [
        {
          "nom": "Argutie"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Montaigne"
        },
        {
          "nom": "Logorrhée"
        },
        {
          "nom": "Mur d’insultes"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Objection recevable. Passons donc aux onze autres raisons pour lesquelles vous vous trompez. »",
      "description": [
        "Capitale du Valdoc, Buché est une ville portuaire calme et étendue, bâtie de pierre rouge — et le plus important paradis fiscal de Théah. C’est aussi un pôle de l’enseignement supérieur : dans ses universités progressistes, étudiants et professeurs sont choisis au mérite plutôt qu’à la fortune de leur famille, et le Collège invisible y place des érudits vaticins comme tuteurs et professeurs. Chaque nuit, maîtres et érudits de toute la Théah y débattent de sujets pointus, parfois tabous, malgré les arrestations que mène le ministère de la Culture. Elles tournent au spectacle, et l’on dit qu’un orateur qui n’a pas encore défendu ses idées devant un tribunal n’est pas un professeur accompli.",
        "Habituée aux amphithéâtres où l’on écoute jusqu’au bout, l’école raisonne longuement : elle est lente à frapper."
      ],
      "niveaux": {
        "apprenti": "Le magister bénéficie d’une augmentation gratuite sur ses jets de Convaincre. Rompu aux débats comme aux prétoires, il récupère 5 × RM points de Tension supplémentaires par nuit de repos.",
        "compagnon": "Il gagne un rang en Argutie, qui peut ainsi atteindre le rang 6, et bénéficie d’une augmentation gratuite sur ses Influences lorsqu’il s’adresse à un auditoire (amphithéâtre, prétoire, brutes sociales).",
        "maitre": "S’il a conservé au moins un dé d’action en réserve à la fin d’un tour, il obtient deux actions supplémentaires au début du tour suivant."
      },
      "notes": []
    },
    {
      "nom": "Comédien à privilège",
      "partie": "Écoles de Théah",
      "region": "Montaigne",
      "nation": "Montaigne",
      "metiers": [
        "Arnaqueur",
        "Comédien"
      ],
      "competences_influence": [
        "Chant",
        "Comédie",
        "Création littéraire",
        "Danse",
        "Duperie",
        "Éloquence",
        "Galvaniser",
        "Narrer",
        "Persifler"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Détourner l’attention"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Montaigne"
        },
        {
          "nom": "Fondre en larmes"
        },
        {
          "nom": "Vers truculents"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Madame la marquise s’est reconnue dans la pièce ? J’en suis flatté. Je la croyais moins lucide. »",
      "description": [
        "En Montaigne, nul ne monte sur scène sans permis. Le ministère de la Culture — propagande et censure comprises — est tenu d’une main ferme par Maurice de Thoulieu, petit homme plein d’esprit, amateur d’art progressiste. Son administration, qui compte des escadrons de soldats spécialement entraînés, contrôle chaque œuvre et chaque représentation pour qu’elles soient conformes à l’Empereur et à sa réputation. Même les artistes de rue doivent solliciter leur permis, et une troupe qui prend des libertés avec une pièce approuvée risque la corde.",
        "Les troupes qui jouent avec cette permission apprennent à plaire au pouvoir tout en moquant chacun. Leur talent est le mimétisme : ce qu’un comédien a vu faire, il le refait. Il invente peu ; sans modèle à imiter, il reste court."
      ],
      "niveaux": {
        "apprenti": "Après avoir vu quelqu’un porter une Influence au cours de la scène, le comédien peut dépenser un dé de Réputation pour employer la même compétence d’Influence au rang de son modèle (sans dépasser son propre rang de Comédie). Il la conserve une semaine.",
        "compagnon": "De la même façon, il peut reproduire une technique oratoire qu’il a vu utiliser, au rang 1 + RM, pendant un mois.",
        "maitre": "De la même façon, il peut reproduire la capacité d’Apprenti d’une école qu’il a vue à l’œuvre, pendant un an. Il ne garde qu’un seul emprunt de chaque sorte à la fois."
      },
      "notes": []
    },
    {
      "nom": "Poseł",
      "partie": "Écoles de Théah",
      "region": "Sarmatie",
      "nation": "Fédération sarmatienne",
      "metiers": [
        "Diplomate",
        "Politicien"
      ],
      "competences_influence": [
        "Agitation",
        "Convaincre",
        "Corruption",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Coupure"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Sarmatie"
        },
        {
          "nom": "Relancer sur un tiers"
        },
        {
          "nom": "Voler la parole"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« L’honorable sénateur a parlé une heure. La Chambre lui répondra en un mot : non. »",
      "description": [
        "Depuis la Liberté dorée, le Sejm est scindé en deux : le Sénat, où les seize familles de l’ancienne noblesse continuent de voter, et l’Izba Poselska — la Chambre des députés —, où siège la nouvelle noblesse. La chambre basse n’est pas encore rodée : ses posłowie ne tiennent séance qu’à la demande du roi Stanisław Ier, dont la santé complique tout ; ils tombent rarement d’accord, et la plupart des lois proposées finissent en confettis après une seule séance. Ils s’entendent sur un point : l’ancienne noblesse a fait son temps, et l’on rejette volontiers une loi du Sénat pour le seul plaisir de le contrarier.",
        "Ces députés ont appris la politique sur le tas : couper la parole, renvoyer la balle, faire bloc. Ils sont redoutables à plusieurs, et bien plus vulnérables isolés."
      ],
      "niveaux": {
        "apprenti": "Lorsqu’il est porte-parole de son camp, le député bénéficie d’une augmentation gratuite sur ses jets d’Éloquence et de Diplomatie, en Intrigue comme en dehors. Chaque allié qui réussit l’action Assister à son profit lui apporte 2 points de plus.",
        "compagnon": "Veto : une fois par Intrigue, il peut effectuer une Défense active au profit d’un allié présent (ou de lui-même) sans dépenser de dé d’action, avec une augmentation gratuite.",
        "maitre": "Il reçoit l’avantage Unis nous sommes forts. Il ajoute 1 point à sa Défense passive par allié présent dans son camp (maximum 5) et peut, une fois par tour, puiser un dé de Réputation dans la réserve d’un allié consentant."
      },
      "notes": []
    },
    {
      "nom": "Mówca",
      "partie": "Écoles de Théah",
      "region": "Sarmatie",
      "nation": "Fédération sarmatienne",
      "metiers": [
        "Diplomate",
        "Professeur"
      ],
      "competences_influence": [
        "Convaincre",
        "Corruption",
        "Création littéraire",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Intrigant"
      ],
      "competences_au_choix": [
        "Droit",
        "Théologie"
      ],
      "techniques": [
        {
          "nom": "Compliments mielleux"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Sarmatie"
        },
        {
          "nom": "Réveiller la honte"
        },
        {
          "nom": "Rompre l’échange"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Vous n’êtes pas l’homme que vous jouez ce soir. Je le sais, et vous le savez aussi. »",
      "description": [
        "« Il y a du bon en chaque personne » : le mówca — l’orateur — est une figure de la Fédération sarmatienne, ce pays où, depuis la Liberté dorée, une noblesse nouvelle vote à l’Izba Poselska face aux seize vieilles familles du Sénat, et où la chambre basse peine à s’accorder sur quoi que ce soit. Sa gloire n’est pas de l’emporter, mais de résoudre un problème en persuadant quelqu’un d’écouter sa conscience ; certains, dit-il, ont juste besoin d’un peu d’aide.",
        "Médiateur plus que jouteur, il ne cherche pas à vaincre son interlocuteur : il désarme les querelles en parlant à ce que chacun a de meilleur. Il répugne à blesser ; face à un adversaire sans scrupule, il lui manque le coup qui tue."
      ],
      "niveaux": {
        "apprenti": "L’orateur reçoit un rang en Sincérité, qu’il traite comme une compétence de base. Il bénéficie d’une augmentation gratuite sur ses jets de Sincérité et de Réveiller la honte.",
        "compagnon": "Ses Influences par Sincérité ignorent 2 points d’armure d’Humeur par RM. Lorsqu’il utilise l’action Calmer, la Tension retirée est doublée.",
        "maitre": "Il reçoit l’avantage C’était un malentendu. Cri du cœur : Annoncer cette capacité une fois par Intrigue, avant une Influence par Sincérité. Si la cible devait prendre une Frustration, elle en reçoit une deuxième."
      },
      "notes": []
    },
    {
      "nom": "Losejas",
      "partie": "Écoles de Théah",
      "region": "Sarmatie",
      "nation": "Curonie (Fédération sarmatienne)",
      "metiers": [
        "Avoué",
        "Marchand"
      ],
      "competences_influence": [
        "Convaincre",
        "Création littéraire",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Interrogatoire",
        "Marchandage"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Analyse comportementale"
        },
        {
          "nom": "Changer de sujet"
        },
        {
          "nom": "Chausse-trappe"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Sarmatie"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Relisez la troisième ligne. Non, lentement. Voilà : c’est exactement ce que vous avez signé. »",
      "description": [
        "Sanderis veut dire « marché ». Dans la Fédération sarmatienne, on appelle losejas (au pluriel, losejai) celui qui se lie, par un accord aussi lourd que contraignant, à un dievas — une créature surnaturelle qui voit et entend tout ce que perçoit son partenaire. Chacun joue contre l’autre : le losejas cherche le vrai nom entier du dievas pour le détruire, le dievas cherche à corrompre le losejas pour rendre le contrat caduc et recouvrer sa liberté. Aussi trouve-t-on, discrètement, des gens pour conseiller ceux qui veulent établir des « Marchés sans faille ».",
        "Qui a appris à négocier avec de tels partenaires pèse chaque mot d’un accord — et repère ceux que l’autre n’a pas pesés. L’école est patiente et procédurière ; l’éloquence pure et l’émotion la prennent de court."
      ],
      "niveaux": {
        "apprenti": "Le négociateur bénéficie d’une augmentation gratuite sur ses jets de Marchandage et de Droit.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses Défenses actives contre les Influences par Duperie, Corruption et Séduction : qui a marchandé avec un dievas devient difficile à tenter.",
        "maitre": "Il gagne un rang en Chausse-trappe, qui peut ainsi atteindre le rang 6. Lors d’une Intrigue réussie ayant pour but le marchandage d’un bien ou service, il peut considérer l’Humeur de sa cible comme plus favorable de deux crans (deux lignes plus haut dans le tableau d’Humeur) dans le cadre de l’accord."
      },
      "notes": []
    },
    {
      "nom": "Tamatama",
      "partie": "Écoles de Théah",
      "region": "Ussura",
      "nation": "Ussura (province de Veche)",
      "metiers": [
        "Bateleur",
        "Courtisan"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [
        "Narrer"
      ],
      "techniques": [
        {
          "nom": "Détourner l’attention"
        },
        {
          "nom": "Échappatoire"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Ussura"
        },
        {
          "nom": "Gestuelle élaborée"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Riez, knias, riez ! C’est gratuit — le reste, vous le paierez en sortant. »",
      "description": [
        "Les Tamatama sont une ethnie originaire des lointains territoires du sud-est de l’Agnivarsa. Leurs caravanes parcourent l’Ussura le long des rivières, d’une grande ville à l’autre, ou par d’anciens chemins que les étrangers ne connaissent pas ; on les trouve aujourd’hui surtout dans la province de Veche. Dīnistes pour la plupart, ils se marient rarement hors de leur peuple et occupent la position « étrange mais confortable » de peuple artiste : musiciens, danseurs, acteurs. Les Khazaris en voyage suivent volontiers leurs caravanes, échangeant chansons et détails de cartes.",
        "On les invite pour rire, et l’on ne se méfie pas. On s’en prend difficilement à un amuseur — mais on ne l’écoute pas davantage quand il devient sérieux."
      ],
      "niveaux": {
        "apprenti": "Les piques glissent sur qui fait profession d’amuser : le bateleur ajoute 2 points à son armure d’Humeur. Il bénéficie d’une augmentation gratuite sur ses jets de Danse et de Narrer.",
        "compagnon": "Quand une Influence l’amène à prendre une Frustration, celui qui la lui a portée subit en retour 2g1 points d’Influence : on ne s’acharne pas impunément sur un saltimbanque.",
        "maitre": "Chacune de ses Frustrations le soigne également de 5 points de Tension. Il gagne un rang en Détourner l’attention, qui peut ainsi atteindre le rang 6."
      },
      "notes": []
    },
    {
      "nom": "Knias Douma",
      "partie": "Écoles de Théah",
      "region": "Ussura",
      "nation": "Ussura",
      "metiers": [
        "Intendant",
        "Politicien"
      ],
      "competences_influence": [
        "Agitation",
        "Commander",
        "Corruption",
        "Diplomatie",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant",
        "Marchandage"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Ussura"
        },
        {
          "nom": "Force d’âme"
        },
        {
          "nom": "Hausser le ton"
        },
        {
          "nom": "Répondre par une question"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Mon grand-père a dit non à ton grand-père. Pourquoi te dirais-je autre chose ? »",
      "description": [
        "La Knias Douma rassemble, en principe, les conseillers du Czar. Elle compte cinq sièges, chacun réservé à l’une des grandes familles de boyards — le premier aux Novgorov, dont l’archiduc la préside par tradition — et c’est d’ordinaire elle qui détient le vrai pouvoir en Ussura : au fil des ans, ces familles ont presque toutes appris à manipuler habilement le souverain. Aujourd’hui, la querelle de succession la déborde, et personne ne gouverne vraiment.",
        "Ses membres ne brillent pas : ils pèsent. À quiconque veut les presser, ils opposent la coutume, la terre et le silence. Loin de leurs usages, ils perdent pied."
      ],
      "niveaux": {
        "apprenti": "On ne donne pas d’ordre à un knias : il bénéficie d’une augmentation gratuite sur ses Défenses actives effectuées avec Intimidation (qu’on oppose généralement à Commander et à Intimidation). Hors Intrigue, cette augmentation vaut pour ses jets d’opposition d’Intimidation. Il reçoit aussi un rang en Intimidation, qu’il traite comme une compétence de base.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses jets de Commander et de Droit — de deux lorsqu’il défend la coutume établie.",
        "maitre": "Son armure d’Humeur ne peut pas être réduite par l’action Sonder, et la première Frustration qu’il prend au cours d’une Intrigue n’entraîne aucun malus."
      },
      "notes": []
    },
    {
      "nom": "Scalde",
      "partie": "Écoles de Théah",
      "region": "Vestenmennavenjar",
      "nation": "Vestenmennavenjar",
      "metiers": [
        "Courtisan",
        "Skalde"
      ],
      "competences_influence": [
        "Cancanier",
        "Chant",
        "Charmer",
        "Création littéraire",
        "Danse",
        "Diplomatie",
        "Éloquence",
        "Énigmes",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant",
        "Mode",
        "Narrer",
        "Persifler",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Citations célèbres"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Vestenmennavenjar"
        },
        {
          "nom": "Impromptu"
        },
        {
          "nom": "Rappel humiliant"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je vois ici Sven au bras fort, et Ingunn qui ne recule pas. Et toi, Harald — que dirai-je de toi ? »",
      "description": [
        "Au Vestenmennavenjar, ceux qui mémorisent et narrent les légendes se nomment les scaldes. Leur charge est grave : on y croit qu’une âme ne persiste que si les vivants se souviennent de son nom, et c’est le scalde qui entretient ces noms dans les esprits. Gardien de la tradition, il est un livre d’histoire vivant, qui connaît la vie de tous ceux qu’il a rencontrés ; selon le souvenir qu’il garde de vous, il vous dépeindra en héros ou en scélérat.",
        "D’un simple récit, il peut détruire une réputation. Mais il a rarement affronté un courtisan de métier, et peine alors à placer ses coups."
      ],
      "niveaux": {
        "apprenti": "Lorsqu’il vante quelqu’un dans ses récits (voir « Louange et blâme »), celui-ci gagne 1 + RM points de Rang social au lieu de 1. Il bénéficie aussi d’une augmentation gratuite sur ses jets de Narrer.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses jets de Chant, d’Énigmes et de Narrer.",
        "maitre": "Il monopolise la parole : à chaque tour, il peut effectuer une Interruption gratuite."
      },
      "notes": []
    },
    {
      "nom": "Guildmästaren",
      "partie": "Écoles de Théah",
      "region": "Vestenmennavenjar",
      "nation": "Vestenmennavenjar (Ligue de Vendel)",
      "metiers": [
        "Marchand",
        "Politicien"
      ],
      "competences_influence": [
        "Agitation",
        "Corruption",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant",
        "Marchandage"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Allusion brutale"
        },
        {
          "nom": "Coup bas"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Vestenmennavenjar"
        },
        {
          "nom": "Ouverture cinglante"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Tout le monde ici vous doit quelque chose, dites-vous ? Curieux. J’ai racheté ces créances ce matin. »",
      "description": [
        "Le Vestenmennavenjar n’obéit à aucun dirigeant noble : ce qui s’y rapproche le plus d’un gouvernement, c’est la Ligue de Vendel, qui fixe pratiques et normes, relayées aux jarls par les carls. Elle se rassemble au comptoir de la Guilde, le plus grand bâtiment de la cité de Vendel : neuf présidents et quatre-vingt-onze membres y contrôlent l’économie de la Théah — et, selon certains, sa destinée. La paix du pays ne doit rien aux armes et tout à la prospérité. Les Guildmästaren sont de ces membres qui participent à la gestion des guildes.",
        "Ils parlent chiffres, parts et contrats, et savent ce que chacun doit à qui. Leur argument favori reste la bourse : sans elle, ils sont à moitié désarmés."
      ],
      "niveaux": {
        "apprenti": "Pot-de-vin : avant un jet social, il peut engager des guilders (cadeaux, pots-de-vin, largesses) pour ajouter 1 point au résultat par tranche de 50 guilders, jusqu’à +10.",
        "compagnon": "Il gagne un rang en Corruption, qui peut ainsi atteindre le rang 6, et son plafond pour Pot-de-vin passe à +20 (soit 1 000 guilders).",
        "maitre": "Chaque journée de largesses où il dépense au moins 300 guilders (sauf pour corrompre) lui retire une Frustration, en plus des récupérations normales. Pot-de-vin lui coûte moitié moins cher."
      },
      "notes": []
    },
    {
      "nom": "Le Grand Jeu",
      "partie": "Écoles de Théah",
      "region": "Vodacce",
      "nation": "Vodacce",
      "metiers": [
        "Courtisan",
        "Espion"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Duperie",
        "Étiquette",
        "Inciter",
        "Interrogatoire",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Coupure"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Vodacce"
        },
        {
          "nom": "Feinte"
        },
        {
          "nom": "Réplique"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Vous avez très bien joué, mon ami. Il ne vous a manqué que de savoir à quel jeu. »",
      "description": [
        "En Vodacce, personne n’est spectateur : du noble au roturier, du plus jeune au plus vieux, chacun est pris dans la toile du Grand Jeu, et bien peu en occupent le centre. Il se joue partout, des bacchanales au confessionnal, et sa règle est la cruauté — une cruauté pratique, sans colère, dans un pays où ne rien faire passe pour une faute. Les Vodaccis disent que seul Theus voit plus et pardonne moins que les Princes ; qui a offensé l’un d’eux n’a d’autre refuge que la cour d’un autre, et ce refuge se paie toujours.",
        "L’école enseigne à attendre la faute de l’autre : laisser venir, parer, puis frapper à l’endroit découvert. Qui attend trop, cependant, laisse l’initiative à plus brutal que lui."
      ],
      "niveaux": {
        "apprenti": "Quand une Influence adverse échoue de 5 points ou plus contre sa Défense passive, le courtisan gagne une augmentation gratuite sur sa prochaine action d’Influence contre cet adversaire, à utiliser avant la fin du tour suivant.",
        "compagnon": "Il gagne un rang en Feinte, qui peut ainsi atteindre le rang 6, et bénéficie d’une augmentation gratuite sur ses jets d’Intrigant.",
        "maitre": "Lorsqu’il porte une Influence avec une action gardée en réserve, il lance sur son jet d’Influence un dé non gardé supplémentaire par phase passée à attendre (maximum : son Esprit)."
      },
      "notes": []
    },
    {
      "nom": "La Passione",
      "partie": "Écoles de Théah",
      "region": "Vodacce",
      "nation": "Vodacce",
      "metiers": [
        "Courtisan",
        "Courtisane"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Duperie",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [
        "Création littéraire",
        "Jenny",
        "Masseur"
      ],
      "techniques": [
        {
          "nom": "Effluves parfumés"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Vodacce"
        },
        {
          "nom": "Feinte"
        },
        {
          "nom": "Flèches poétiques"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Vous rougissez, prince. C’est charmant ; c’est aussi tout ce que je voulais savoir. »",
      "description": [
        "La Passione est l’académie de courtisanerie des Vestini, et sa maîtresse, Desiderata, la courtisane la plus célèbre de Vodacce. Elle veut que ses élèves apprennent les armes en même temps que les arts de société, pour savoir se défendre à la cour comme dans la rue ; on la voit aussi les mener dans les bas quartiers de Bassifondi pour y distribuer des vivres, et elle y a plus d’une fois offert une place à l’école sans droit d’entrée. Chaque année, l’académie donne la Tarantella, la Danse des Araignées, où les rôles s’inversent : les courtisanes vont au bal à visage découvert, sous un nom d’emprunt, tandis que prétendants et maris doivent en prendre le masque, la tenue et les manières.",
        "On y enseigne à lire un visage, à tourner un vers, à faire d’un compliment une lame. Ses élèves paraissent inoffensifs jusqu’à l’instant où ils cessent de l’être. L’école mise sur la surprise ; une fois dévoilée, elle n’a plus cet avantage."
      ],
      "niveaux": {
        "apprenti": "L’élève bénéficie d’une augmentation gratuite sur ses jets de Séduction, ainsi que sur ses jets de Sincérité ou de Duperie lorsqu’il utilise l’action Sonder.",
        "compagnon": "Tant qu’il n’a porté aucune Influence contre un adversaire depuis le début de l’Intrigue, celui-ci subit deux augmentations de malus sur ses Influences contre lui.",
        "maitre": "Il dispose d’un dé d’action supplémentaire à chaque tour."
      },
      "notes": [
        "L’école est ouverte aux deux sexes."
      ]
    },
    {
      "nom": "Comédien du Carnivale",
      "partie": "Écoles de Théah",
      "region": "Vodacce",
      "nation": "Vodacce",
      "metiers": [
        "Arnaqueur",
        "Comédien"
      ],
      "competences_influence": [
        "Chant",
        "Comédie",
        "Création littéraire",
        "Danse",
        "Duperie",
        "Éloquence",
        "Galvaniser",
        "Narrer",
        "Persifler"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Échappatoire"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Vodacce"
        },
        {
          "nom": "Gestuelle élaborée"
        },
        {
          "nom": "Vers truculents"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Ce n’est pas moi qui l’ai dit, signore : c’est le masque. Plaignez-vous à lui. »",
      "description": [
        "Le Carnivale est le plus ancien et le plus aimé des festivals de Potenza ; son origine est oubliée — triomphe d’un Prince sur ses rivaux, fête religieuse ou rite païen déguisé, selon qui raconte. Toute la ville le célèbre, et tant qu’il dure chacun peut adresser la parole à chacun et se conduire à sa guise ; celui qui ne semble pas s’y abandonner risque de finir dans le canal. Seuls les mascherari, les faiseurs de masques, savent qui se cache derrière chaque visage : cela fait de leur guilde l’une des plus puissantes de la cité, et la dépositaire de ses secrets les moins avouables.",
        "Derrière le masque, on peut tout dire, et les comédiens vodaccis ne s’en privent pas. Leur jeu est physique, bavard, insolent : la grimace et le geste comptent autant que le mot. Pris au sérieux, ils perdent leur meilleure protection."
      ],
      "niveaux": {
        "apprenti": "Il bénéficie d’une augmentation gratuite sur ses jets de Persifler et de Comédie.",
        "compagnon": "Il gagne un rang en Gestuelle élaborée, qui peut ainsi atteindre le rang 6.",
        "maitre": "Il reçoit l’avantage Sens de l’humour (Grand guignol). Les bonus de Gestuelle élaborée sont doublés."
      },
      "notes": []
    },
    {
      "nom": "Nonce du Hieros",
      "partie": "Écoles de Théah",
      "region": "Église des Prophètes",
      "nation": "Cité vaticine (toutes Nations vaticines)",
      "metiers": [
        "Diplomate",
        "Prêtre"
      ],
      "competences_influence": [
        "Chant",
        "Convaincre",
        "Corruption",
        "Création littéraire",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Intrigant",
        "Narrer",
        "Philosophie",
        "Théologie"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Coupure"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Nation d’affectation"
        },
        {
          "nom": "Réveiller la honte"
        },
        {
          "nom": "Voler la parole"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je ne vous menace pas, Majesté. Je vous rappelle seulement qui vous jugera en dernier. »",
      "description": [
        "Le Hieros désigne l’ensemble de l’Église des Prophètes. Elle s’organise en pyramide d’autorités régionales, au sommet de laquelle le hiérophante est choisi parmi les archevêques ; les cardinaux sont des archevêques affectés à des conciles particuliers, pour conseiller un souverain — le Haut Roi de Castille, par exemple — ou le hiérophante lui-même. Mais le siège est vide : il n’y a pas de hiérophante, et c’est le cardinal Verdugo qui en remplit la fonction. Pour l’instant.",
        "Ses envoyés représentent l’Église auprès des cours : diplomates en soutane, ils savent rappeler à chacun ce qu’il doit à sa foi. Leur autorité ne vaut que devant des croyants."
      ],
      "niveaux": {
        "apprenti": "S’il a pu assister à un office dans la journée qui précède, le nonce lance et garde un dé supplémentaire (+1g1) sur ses Défenses actives pendant le premier tour de l’Intrigue, sinon +1g0. Il bénéficie aussi d’une augmentation gratuite sur ses jets de Diplomatie.",
        "compagnon": "Le nonce bénéficie d’une augmentation gratuite à ses jets de Théologie. Un adversaire lance et garde un dé de moins (−1g1) sur ses Influences de Théologie contre lui.",
        "maitre": "Il obtient sans difficulté asile et coopération de la part des fidèles qu’il rencontre. Il gagne en outre un rang d’Esprit, et le maximum de ce Trait augmente à 6."
      },
      "notes": []
    },
    {
      "nom": "Fraternité de la Côte",
      "partie": "Écoles de Théah",
      "region": "Mers de Théah",
      "nation": "Nations pirates",
      "metiers": [
        "Maistrance",
        "Racketteur"
      ],
      "competences_influence": [
        "Commander",
        "Corruption",
        "Diplomatie",
        "Inciter",
        "Intimidation",
        "Persifler"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Nations pirates"
        },
        {
          "nom": "Injures"
        },
        {
          "nom": "Mur d’insultes"
        },
        {
          "nom": "Remarque acerbe"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Un vote ? Parfait. Que ceux qui veulent ce freluquet pour capitaine le disent en me regardant. »",
      "description": [
        "En mer, les pirates se lient par des « chartes », des accords d’entraide et d’enrichissement mutuels. La Fraternité de la Côte est allée plus loin : chaque navire y est un État de la grande Nation pirate, et chaque capitaine a une voix au Conseil des capitaines, qui se réunit au Seau de sang. Sa Charte fut signée par neuf fondateurs, leurs sangs mêlés dans un bol : élection annuelle des capitaines, part de butin réservée aux réparations, flotte commune pour défendre Aragosta, cartes secrètes mises en commun — et chasse à tout navire arborant la Tache noire, cette marque que l’on imprime aussi au fer sur le marin qui trahit l’accord.",
        "À bord, on emporte un vote avec sa voix autant qu’avec son sabre : l’école est faite de bordées d’injures, de bravades et d’un cuir épais. Dans un salon, elle choque plus qu’elle ne convainc."
      ],
      "niveaux": {
        "apprenti": "Le pirate bénéficie d’une augmentation gratuite sur ses jets d’Intimidation et d’Inciter.",
        "compagnon": "Il en a entendu d’autres : une augmentation gratuite sur ses Défenses actives contre les Influences par Persifler, Intimidation et Inciter.",
        "maitre": "Il peut employer ses dés de Réputation martiale à la place de ceux de Rang social dans n’importe quelle Intrigue (Défense passive comprise). Une Intrigue par Intimidation réussie ne baisse pas l’Humeur de la cible à son encontre."
      },
      "notes": []
    },
    {
      "nom": "Kavi, style Damu",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Empire du Croissant",
      "nation": "Persis",
      "metiers": [
        "Artiste",
        "Érudit"
      ],
      "competences_influence": [
        "Charmer",
        "Éloquence",
        "Étiquette",
        "Narrer"
      ],
      "competences_au_choix": [
        "Chant",
        "Création littéraire",
        "Droit",
        "Philosophie",
        "Théologie"
      ],
      "techniques": [
        {
          "nom": "Argutie"
        },
        {
          "nom": "Chausse-trappe"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Empire du Croissant"
        },
        {
          "nom": "Flèches poétiques"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Premier vers : tu es puissant. Deuxième vers : tu es craint. Écoute bien le troisième. »",
      "description": [
        "Dans l’Empire du Croissant, perdre l’honneur est plus grave que perdre la vie, car la famille en porte le poids : la Kavita, le duel de poésie, y est donc l’un des arts les plus redoutés. Les deux adversaires, à quelques pas l’un de l’autre, composent ensemble un poème de trois bayts (strophes) devant un arbitre et un public, sur un enjeu convenu d’avance. C’est le grand poète persique Damu qui, il y a près d’un siècle, en a fixé l’étiquette : lassé de voir ses meilleurs élèves vider leurs querelles par la violence, et des joutes durer des jours, il les limita à trois bayts et au coucher du soleil. Le style qui porte son nom expose idées et thèmes simplement, pour être compris de tous ; sa maîtresse actuelle, la poétesse errante Ranya, n’a jamais perdu un duel.",
        "La simplicité du Damu est trompeuse : chaque bayt prépare le suivant, et le dernier referme le piège. Il lui faut du temps ; un adversaire plus vif peut l’emporter avant qu’il ait fini."
      ],
      "niveaux": {
        "apprenti": "Le kavi bénéficie d’une augmentation gratuite sur ses jets de Philosophie et d’Éloquence. S’il avait gardé au moins une action de réserve au début d’un nouveau tour, il gagne +1g0 à tous ses tests d’Intrigue jusqu’à la fin du tour (sauf s’il garde à nouveau une action en réserve).",
        "compagnon": "Lorsqu’il porte une Influence avec une action gardée en réserve, il ajoute à ses dommages 2 points par phase passée à attendre (maximum +10 dégâts).",
        "maitre": "Il peut atteindre le rang 6 en Philosophie et Éloquence. Après une Influence réussie par Philosophie ou Éloquence, il peut dépenser un dé de Réputation pour ajouter aux dommages 3 × l’Esprit de sa cible."
      },
      "notes": []
    },
    {
      "nom": "Kavi, style Chamsin",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Empire du Croissant",
      "nation": "Sarmion",
      "metiers": [
        "Artiste",
        "Courtisan"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Narrer",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [
        "Chant",
        "Création littéraire"
      ],
      "techniques": [
        {
          "nom": "Esprit acéré"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Empire du Croissant"
        },
        {
          "nom": "Mot d’esprit"
        },
        {
          "nom": "Rappel humiliant"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Le vent du désert ne discute pas avec la dune, émir. Il passe, et elle n’est plus là. »",
      "description": [
        "Le Chamsin est le style de Ruach, l’un des poètes les plus célèbres de l’Empire du Croissant. D’une loyauté sans faille envers le peuple du Sarmion, il ne révèle jamais son vrai nom et ne paraît que voilé ; on sait seulement qu’il a reçu l’entraînement des chavras, les guerriers d’élite sarmionais, tout de vitesse et d’attaques venues de tous les angles. Sa langue vaut son agilité, et il ne cache pas son dédain pour les sots. Les kaviyon — les poètes duellistes — reconnaissent ce style à ses insultes aussi élégantes que brutales, et à sa façon d’attaquer d’emblée pour déstabiliser.",
        "C’est le style du trait : un mot, bien placé, qui reste. Il blesse plus qu’il ne convainc, et ses victimes ne pardonnent pas."
      ],
      "niveaux": {
        "apprenti": "Le kavi ajoute 3 points par RM au résultat de ses jets d’Éloquence et d’Inciter.",
        "compagnon": "Une fois par tour, sans dépenser d’action, il peut défier un adversaire dans une opposition d’Esprit. S’il l’emporte, celui-ci subit une augmentation de malus sur toutes ses actions jusqu’à la fin du tour.",
        "maitre": "Il gagne un rang en Mot d’esprit, qui peut ainsi atteindre le rang 6. Chaque Intrigue qu’il remporte en public lui rapporte 2 points de Rang social supplémentaires."
      },
      "notes": []
    },
    {
      "nom": "Harems impériaux",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Empire du Croissant",
      "nation": "Anatol Ayh",
      "metiers": [
        "Bateleur",
        "Courtisane"
      ],
      "competences_influence": [
        "Cancanier",
        "Duperie",
        "Séduction"
      ],
      "competences_au_choix": [
        "Création littéraire",
        "Danse",
        "Étiquette",
        "Jenny",
        "Masseur",
        "Mode",
        "Narrer"
      ],
      "techniques": [
        {
          "nom": "Contact charnel"
        },
        {
          "nom": "Effluves parfumés"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Empire du Croissant"
        },
        {
          "nom": "Fondre en larmes"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Le vizir vous attend, seigneur. Vous lui direz que je vous ai retenu : il comprendra. »",
      "description": [
        "Les harems impériaux sont d’abord la maison des partenaires de l’Impératrice, de leurs enfants et de leurs domestiques : un lieu interdit à tous, où l’intrus est mis à mort sur-le-champ par les eunuques de garde. Il y en a deux, nommés d’après la couleur des voiles : le « noir » pour les femmes, que dirige l’Hôtesse du harem, et le « blanc » pour les hommes, que gère l’Eunuque blanc ; chacun porte une tunique au col de fourrure, des bijoux dans les cheveux et une masse d’argent. Le harem dominant est toujours celui du sexe opposé au souverain, et son gérant, nommé Chef des harems, siège au Divan impérial — aujourd’hui l’Ifrien Bomani Chike, vieux lion patient à qui aucune intrigue n’échappe.",
        "Femmes et hommes y apprennent que la proximité du pouvoir est une arme. Un parfum, une main posée, des larmes au bon moment : tout y est langage. L’école a besoin d’approcher sa cible ; tenue à distance, elle perd ses moyens."
      ],
      "niveaux": {
        "apprenti": "L’élève ajoute 3 points par RM au résultat de ses jets de Séduction et Danse, que ce soit via une Influence ou non.",
        "compagnon": "Il peut, une fois par tour, porter une Influence par Hypnotisme (Trait : Panache ; Défense active : Détermination + Qui-vive). La Tension éventuellement infligée ignore l’armure d’Humeur de la cible.",
        "maitre": "Il reçoit l’avantage Beauté du Diable et gagne un rang en Séduction, qui peut ainsi atteindre le rang 6."
      },
      "notes": []
    },
    {
      "nom": "Griot",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Ifri",
      "nation": "Manden",
      "metiers": [
        "Barde",
        "Diplomate"
      ],
      "competences_influence": [
        "Cancanier",
        "Chant",
        "Charmer",
        "Convaincre",
        "Corruption",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Intrigant"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Citations célèbres"
        },
        {
          "nom": "Compliments mielleux"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Manden"
        },
        {
          "nom": "Relancer sur un tiers"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je connais le nom de ton père, et celui de son père avant lui. Veux-tu que je dise ce qu’ils ont fait ? »",
      "description": [
        "En Ifri, un griot est à la fois orateur, chanteur et musicien : il a la charge de mémoriser et de réciter des bibliothèques entières — histoire, politique, vie publique —, apprend les chants et les danses de chaque caste et s’accompagne volontiers du balafon. Gardiens des contes de jadis, les griots servent aussi de messagers : entre gens civilisés, on ne s’envoie pas des missives, on s’envoie un griot. La plus célèbre, Youssou Sende, favorite du mansa, passe pour retenir tout ce qu’elle entend ; si les Mandénians ne devaient avoir qu’une voix, ce serait la sienne.",
        "La parole d’un griot engage plus que lui : elle porte la mémoire d’une lignée. Il vaut par ceux qu’il représente ; parlant pour lui seul, il pèse moins."
      ],
      "niveaux": {
        "apprenti": "Le griot bénéficie d’une augmentation gratuite sur ses jets de Chant et d’Éloquence. En cas de victoire d’Intrigue dans le but de défendre ou louer publiquement quelqu’un (voir « Louange et blâme »), celui-ci gagne 1 + RM points de Rang social au lieu de 1 (en plus de ses propres gains).",
        "compagnon": "Parole portée : lorsqu’il parle au nom d’un tiers consentant (son protecteur, sa lignée), il utilise les dés de Réputation de celui-ci, et peut faire valoir l’Humeur que son interlocuteur éprouve envers le représenté plutôt qu’envers lui-même.",
        "maitre": "Il gagne un rang en Compliments mielleux, qui peut ainsi atteindre le rang 6. Quand il parle au nom d’un tiers, il peut relancer n’importe quel jet d’Influence ou de Défense active, une fois par tour."
      },
      "notes": []
    },
    {
      "nom": "Très-Haut",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Ifri",
      "nation": "Khémet",
      "metiers": [
        "Dilettante",
        "Diplomate"
      ],
      "competences_influence": [
        "Charmer",
        "Convaincre",
        "Corruption",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Intrigant",
        "Mode"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Khémet"
        },
        {
          "nom": "Gestuelle élaborée"
        },
        {
          "nom": "Masque facial"
        },
        {
          "nom": "Politesse outrancière"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Vous vous êtes adressé à moi sans y être invité. Je ferai comme si le vent avait parlé. »",
      "description": [
        "Au Khémet, les très-hauts sont la caste dirigeante, distincte des simples citoyens. Leurs ancêtres servaient les ennéades comme émissaires et gérants des terres, intermédiaires entre le peuple et les joks ; depuis le Pacte conclu au couronnement du premier roi, ils s’estiment touchés par le divin. Ce droit de gouverner a son prix : rester à l’écart des enez — avec qui ils ne peuvent ni se marier ni avoir d’enfant — et observer des règles strictes dans tous leurs rapports. La caste garde son sang et ses secrets en se mariant entre soi.",
        "Leur maintien est une cuirasse : on ne les interrompt pas, on ne les presse pas, on ne les regarde pas de trop près. Privés du protocole — à l’étranger, ou face à qui s’en moque — ils sont à découvert."
      ],
      "niveaux": {
        "apprenti": "Face à un adversaire de Rang social inférieur à 10, le très-haut ajoute 3 points par RM à sa Défense passive.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses jets d’Étiquette. Quiconque lui porte une Influence par Persifler, Intimidation ou Inciter subit une augmentation de malus : on ne lui parle pas ainsi.",
        "maitre": "Il gagne un rang en Gestuelle élaborée, qui peut ainsi atteindre le rang 6. Protocole : au début d’une Intrigue, il peut interdire une compétence d’Influence à tous les participants, lui compris, pour toute sa durée."
      },
      "notes": []
    },
    {
      "nom": "Tepantlato",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Aztlan",
      "nation": "Alliance nahuacane",
      "metiers": [
        "Avoué",
        "Diplomate"
      ],
      "competences_influence": [
        "Convaincre",
        "Corruption",
        "Création littéraire",
        "Diplomatie",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Interrogatoire",
        "Intrigant"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Argutie"
        },
        {
          "nom": "Changer de sujet"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Alliance nahuacane"
        },
        {
          "nom": "Répondre par une question"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Le cas s’est présenté sous le troisième juge de Pepechotlan. Souhaitez-vous que je récite l’arrêt ? »",
      "description": [
        "Dans l’Alliance nahuacane, tout citoyen, même de basse extraction, peut intenter un procès à n’importe qui. Le tepantlato est l’avocat qui l’y assiste : ses honoraires contribuent à l’entretien des tribunaux, et l’État peut offrir ses services à un plaideur après examen de sa situation. Les juges qu’il affronte sont d’anciens coursiers, secrétaires, avocats ou enseignants montés en grade jusqu’à diriger un palais de justice, voire la cour suprême de Tecuehtitlān ; un juge corrompu risque la mort ou l’esclavage. Longtemps, seuls les faits majeurs furent gravés dans la pierre des murs publics : juges et avocats devaient donc savoir par cœur tous les jugements, même mineurs.",
        "Le précédent est son arme. Il plaide pour autrui ; attaqué en personne, sur un terrain sans règle, il est moins sûr de lui."
      ],
      "niveaux": {
        "apprenti": "L’avocat bénéficie d’une augmentation gratuite sur ses jets de Droit et d’Interrogatoire.",
        "compagnon": "Il plaide pour autrui : lorsqu’il utilise les actions Assister ou Renforcer, le bonus apporté à son allié est doublé. Il peut aussi effectuer une Défense active à la place d’un allié présent, en dépensant son propre dé d’action.",
        "maitre": "Il gagne un rang en Droit, qui peut ainsi atteindre le rang 6. Précédent : une fois par Intrigue, quand le jet de dommages d’une Influence vaincrait son client ou lui-même, il peut le faire relancer avec un malus de −2g2 ; le second résultat s’applique."
      },
      "notes": []
    },
    {
      "nom": "Pochteca",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Aztlan",
      "nation": "Alliance nahuacane",
      "metiers": [
        "Espion",
        "Gérant de comptoir"
      ],
      "competences_influence": [
        "Corruption",
        "Diplomatie",
        "Duperie",
        "Inciter",
        "Interrogatoire",
        "Marchandage",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Changer de sujet"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Alliance nahuacane"
        },
        {
          "nom": "Politesse outrancière"
        },
        {
          "nom": "Relancer sur un tiers"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Ce n’est pas un présent, honoré juge. C’est un échantillon. Les présents viendront plus tard. »",
      "description": [
        "Le Pochteca est une Société secrète de l’Alliance nahuacane, fondée en 1474 par douze familles marchandes liées par un pacte avec le Grand orateur. Elle compte douze guildes, que dirigent des « Mères » et des « Pères » réunis une fois l’an à Pepechotlan. Ses marchands voyagent incognito, écoutent beaucoup, nouent des alliances et fouinent dans les secrets de leurs ennemis ; face à un dirigeant abusif, la société préfère le pot-de-vin et la pression à l’éclat.",
        "Ses membres négocient avec une politesse sans faille, paient ce qu’il faut à qui il faut, et laissent d’autres porter les mauvaises nouvelles. Ils évitent l’affrontement direct — parfois trop."
      ],
      "niveaux": {
        "apprenti": "Le marchand bénéficie d’une augmentation gratuite sur ses jets de Corruption et de Marchandage.",
        "compagnon": "Une fois par tour, il peut effectuer une Défense active avec Corruption ou Marchandage sans dépenser de dé d’action.",
        "maitre": "Quand le Pochteca inflige de la Tension par Marchandage ou Corruption, l’armure d’Humeur de la cible est divisée par deux, pour cette Influence seulement."
      },
      "notes": []
    },
    {
      "nom": "Scribe de la Cahal It’zat",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Aztlan",
      "nation": "Tzak K’an",
      "metiers": [
        "Courtisan",
        "Érudit"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Danse",
        "Diplomatie",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [
        "Création littéraire",
        "Droit",
        "Éloquence",
        "Philosophie",
        "Théologie"
      ],
      "techniques": [
        {
          "nom": "Citations célèbres"
        },
        {
          "nom": "Coup bas"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Tzak K’an"
        },
        {
          "nom": "Voler la parole"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Ma reine n’a rien dit de tel. Elle l’a pensé ; c’est moi qui ai choisi les mots. »",
      "description": [
        "Au Tzak K’an, manier les mots est l’engagement d’une vie : les scribes, généralement choisis pour leur ascendance, commencent dès qu’ils savent tenir un pinceau. La plupart n’apprennent que le nécessaire aux besoins locaux ; quelques privilégiés sont envoyés à la Cahal It’zat, la « Place du scribe », que la majorité des Tzak K’aniens tient pour une légende, tant le chemin en est gardé par des ruses magiques, des pièges et une nature hostile. C’est une petite ville bâtie à l’image de l’univers, dont chaque pierre est gravée de glyphes ; elle maintient une écriture unique par-dessus les langues des cités-États, où ses élèves repartent conseiller rois et reines.",
        "Les meilleurs y étudient plus de dix ans, parfois aux côtés d’un futur ennemi politique. Gens de l’ombre, ils brillent moins quand ils doivent parler en leur propre nom."
      ],
      "niveaux": {
        "apprenti": "Le scribe bénéficie d’une augmentation gratuite sur ses jets d’Étiquette et d’Éloquence.",
        "compagnon": "Conseiller de l’ombre : lorsqu’il utilise les actions Assister ou Renforcer, il bénéficie d’une augmentation gratuite par RM sur son jet.",
        "maitre": "Il ajoute ses rangs de [Recherches + Philosophie] au résultat de ses jets de techniques oratoires et Influences."
      },
      "notes": []
    },
    {
      "nom": "Hoyane",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Mille Nations",
      "nation": "Enohto (Peuple des Accords)",
      "metiers": [
        "Diplomate",
        "Intendant"
      ],
      "competences_influence": [
        "Commander",
        "Convaincre",
        "Corruption",
        "Diplomatie",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Intrigant",
        "Marchandage"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Enohto"
        },
        {
          "nom": "Force d’âme"
        },
        {
          "nom": "Répondre par une question"
        },
        {
          "nom": "Réveiller la honte"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Nous avons tous parlé. Maintenant, cherchons la phrase que chacun pourra répéter chez lui. »",
      "description": [
        "À Ganataje, autour du feu central, le Grand Conseil des Hoyane marchande, débat et sollicite des faveurs au nom des cinq nations du Peuple des Accords — pendant que généraux et conseillers de chacune s’emploient en coulisse à peser sur ses décisions. Les Hoyane ne siègent que par la volonté des Mères de clan : ce sont elles qui forment la génération suivante, qui prêtent le wampum du clan auquel tiennent les droits et pouvoirs de la charge, et qui peuvent le reprendre si le Hoyane les offense. La loi des Accords de paix n’admet que des hommes à ce siège, et toute délibération doit s’y mesurer à la Grande Loi de paix.",
        "La parole donnée y engage un clan entier, et l’union prime sur la victoire. L’école cherche l’accord ; elle sait mal écraser."
      ],
      "niveaux": {
        "apprenti": "Le conseiller bénéficie d’une augmentation gratuite sur ses jets de Diplomatie et de Convaincre. Il reçoit aussi un rang en Intimidation, qu’il traite comme une compétence de base.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses Défenses actives contre les Influences via Diplomatie et Convaincre.",
        "maitre": "Quand il remporte une Intrigue par Intimidation, l’Humeur du vaincu envers lui s’améliore d’un cran au lieu de se dégrader. Apaisement : une fois par Intrigue, il peut consacrer une action à retirer [Panache × RM] points de Tension à tous les participants, alliés comme adversaires."
      },
      "notes": []
    },
    {
      "nom": "Taúpowaw",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Mille Nations",
      "nation": "Wabaandaa (Terres de l’Aube)",
      "metiers": [
        "Guérisseur",
        "Prêtre"
      ],
      "competences_influence": [
        "Chant",
        "Création littéraire",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Narrer",
        "Philosophie",
        "Théologie"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Analyse comportementale"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Wabaandaa"
        },
        {
          "nom": "Masque facial"
        },
        {
          "nom": "Rompre l’échange"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Tu as rêvé d’eau, cette nuit. Ne dis pas non : dis-moi plutôt ce qui s’y noyait. »",
      "description": [
        "Les peuples des Terres de l’Aube forment la confédération Wabaandaa : plus de soixante-dix groupes de villages, chacun doté de son sachem et de son taúpowaw — celui qui dirige et celui qui soigne —, tous unis sous un Grand Sachem. Les premiers taúpowaws tenaient de Weliaq l’art de rêver et de s’aventurer dans le Royaume des Rêves, ainsi que les chants et les danses sacrés qui guérissent. Les prédicateurs objectionnistes d’Avalon les traitent de sorciers qui tiendraient leur peuple par la magie noire ; les gens de l’Aube, d’esprit pratique, en rient.",
        "On vient à eux pour être écouté, et l’on repart en ayant dit plus qu’on ne voulait. Leur parole apaise ; elle n’est pas faite pour humilier."
      ],
      "niveaux": {
        "apprenti": "Le taúpowaw bénéficie d’une augmentation gratuite sur ses jets de Narrer et de Chant. Il effectue ses jets de Sonder et d’Analyse comportementale avec Diagnostic, à la place de la compétence habituelle.",
        "compagnon": "Lecture des rêves : il bénéficie de deux augmentations gratuites sur ses jets de Sonder et d’Analyse comportementale.",
        "maitre": "Chant de guérison : lorsqu’il utilise l’action Calmer, il retire deux fois plus de points de Tension. Hors Intrigue, une Scène de réconfort passée en sa compagnie soigne 1 Frustration de plus."
      },
      "notes": []
    },
    {
      "nom": "Guān",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Cathay",
      "nation": "Shenzhou",
      "metiers": [
        "Gwai Liao (Bureaucrate)",
        "Politicien"
      ],
      "competences_influence": [
        "Agitation",
        "Convaincre",
        "Corruption",
        "Diplomatie",
        "Droit",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant",
        "Mode"
      ],
      "competences_au_choix": [
        "Création littéraire"
      ],
      "techniques": [
        {
          "nom": "Changer de sujet"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Shenzhou"
        },
        {
          "nom": "Masque facial"
        },
        {
          "nom": "Politesse outrancière"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Ce misérable fonctionnaire n’oserait contredire Votre Seigneurie. Le règlement, hélas, s’en charge. »",
      "description": [
        "Au Shenzhou, ce sont les examens qui placent chacun : on étudie de l’enfance à la fin de l’adolescence, et plus on en réussit, plus on a de chances de s’élever — même si les pauvres, faute d’instruction, passent rarement le premier, et si les surveillants s’achètent. Le guān est le magistrat local. Il loge et travaille avec sa famille au yamen, veille à l’économie du lieu, tranche les litiges et supervise les constructions ; certains s’efforcent d’être justes et honorables, d’autres jugent selon le plus gros pot-de-vin.",
        "Formés à la lettre des textes, ils enrobent chaque refus de politesse et chaque attaque d’un compliment. Leur art suppose un interlocuteur qui respecte les formes ; un rustre les déconcerte."
      ],
      "niveaux": {
        "apprenti": "Le magistrat apprend une sixième technique oratoire, Compliments mielleux, au rang 1.",
        "compagnon": "Il bénéficie d’une augmentation gratuite sur ses Défenses actives effectuées avec Étiquette (hors Intrigue, sur ses jets d’opposition d’Étiquette), et ignore les effets des techniques Politesse outrancière et Compliments mielleux employées contre lui.",
        "maitre": "Il gagne un rang en Politesse outrancière ou en Compliments mielleux (au choix) ; l’une et l’autre peuvent atteindre le rang 6."
      },
      "notes": []
    },
    {
      "nom": "Opéra du Shenzhou",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Cathay",
      "nation": "Shenzhou",
      "metiers": [
        "Comédien",
        "Politicien"
      ],
      "competences_influence": [
        "Agitation",
        "Chant",
        "Comédie",
        "Corruption",
        "Création littéraire",
        "Danse",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Galvaniser",
        "Inciter",
        "Intrigant",
        "Narrer",
        "Persifler"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Détourner l’attention"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Shenzhou"
        },
        {
          "nom": "Flèches poétiques"
        },
        {
          "nom": "Fondre en larmes"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Prenez place, seigneur. Dans la pièce de ce soir, il y a un rôle pour vous, et toute la salle l’a déjà reconnu. »",
      "description": [
        "Depuis dix ans, la dynastie Tang tient le Shenzhou d’une main de fer, et l’art y sert le pouvoir. Le gouvernement paie des musiciens pour parcourir le Cathay : leurs chants disent combien le pays est paisible et beau depuis l’avènement de la nouvelle dynastie, et les hautes classes, soucieuses de paraître cultivées, leur font bon accueil. Opéra, théâtre et danse racontent de même les hauts faits du régime, à grand renfort de costumes éclatants et de maquillages spectaculaires où chaque couleur annonce la nature du personnage. Les rebelles ont retenu la leçon : plusieurs montent à leur tour sur scène pour raconter leur cause, contre le gouvernement ou au profit des pauvres, et la jeunesse qui les admire vient au spectacle vêtue comme ses personnages favoris.",
        "L’école ne plaide pas, elle met en scène : un air, un geste, des larmes à point nommé, et l’adversaire se retrouve dans le rôle que la salle doit haïr. Tout y passe par l’émotion ; devant qui s’en tient aux faits et aux textes, le chant porte moins."
      ],
      "niveaux": {
        "apprenti": "Le chanteur bénéficie d’une augmentation gratuite sur ses jets de Chant et de Comédie.",
        "compagnon": "Distribuer les rôles : une fois par Intrigue, après avoir infligé de la Tension à une cible par Chant, Comédie ou Narrer, il lui attribue un rôle devant l’assistance. Jusqu’à la fin de l’Intrigue, lui et ses alliés bénéficient d’une augmentation gratuite sur leurs Influences contre cette cible.",
        "maitre": "Il peut atteindre le rang 6 en Chant. La salle prend parti : quand il réussit l’action Modifier l’Ambiance par Chant, Comédie ou Danse, l’Humeur de tous ses adversaires envers lui s’améliore d’un cran, et non celle de la seule cible principale."
      },
      "notes": []
    },
    {
      "nom": "Daesa",
      "partie": "Écoles d’au-delà de la Théah",
      "region": "Cathay",
      "nation": "Han",
      "metiers": [
        "Courtisan",
        "Diplomate"
      ],
      "competences_influence": [
        "Cancanier",
        "Charmer",
        "Convaincre",
        "Corruption",
        "Danse",
        "Diplomatie",
        "Éloquence",
        "Étiquette",
        "Inciter",
        "Intrigant",
        "Mode",
        "Séduction",
        "Sincérité"
      ],
      "competences_au_choix": [],
      "techniques": [
        {
          "nom": "Coupure"
        },
        {
          "nom": "Désarmer"
        },
        {
          "nom": "Exploiter les faiblesses",
          "variante": "Han"
        },
        {
          "nom": "Politesse outrancière"
        },
        {
          "nom": "Voir le style"
        }
      ],
      "citation": "« Je n’ai encore rien dit, Excellence. C’est vous qui parlez depuis une heure — et je vous en remercie. »",
      "description": [
        "Au Han, le rang social passe avant tout. Les nobles y sont tenus d’être instruits, disciplinés et vertueux : leurs titres se gagnent aux examens civils et ne se transmettent que sur trois générations, si bien que chaque famille pousse ses enfants à refaire la preuve de son mérite. Les plus brillants obtiennent les postes de prestige ; le daesa — l’ambassadeur — occupe l’une de ces positions de privilège. Il sert une cour où l’on ne s’accorde sur rien, sous un roi, Taejo, que l’on dit au bord de la folie.",
        "Formé à observer avant de parler, il étudie son vis-à-vis, lui ferme poliment les sujets dangereux, puis ne frappe qu’à coup sûr. Sa retenue lui coûte l’initiative."
      ],
      "niveaux": {
        "apprenti": "Au moment de porter une Influence, l’ambassadeur peut sacrifier un dé d’action, ce qui lui permet de lancer et garder un dé de plus (+1g1) aux tests d’Influence et aux dommages pendant cette action.",
        "compagnon": "Lorsqu’il a un dé en réserve, il lance et garde un dé supplémentaire (+1g1) sur toutes ses Défenses actives et Influences. Sa technique Exploiter les faiblesses vaut désormais pour tout le Cathay.",
        "maitre": "Le Daesa obtient un dé d’action supplémentaire lors des Intrigues."
      },
      "notes": []
    }
  ],
  "techniques": [
    {
      "nom": "Allusion brutale",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Chancellerie eisenöre"
        },
        {
          "nom": "Guildmästaren"
        },
        {
          "nom": "L’Ami du Roi"
        }
      ],
      "citation": "« Vous parlez beaucoup, pour quelqu’un qu’on n’a pas invité. »",
      "description": [
        "Une phrase courte et sèche, lancée pour désarçonner avant l’assaut véritable. Le courtisan fait son jet d’Influence avec [Trait + Allusion brutale] contre la Défense passive de la cible + 10. S’il réussit, il inflige 0g1 dommages, et toutes les actions de la cible subissent une augmentation de malus. Ces effets durent jusqu’à ce que la cible dépense un dé d’action pour se ressaisir, ou jusqu’à la fin du tour en cours."
      ]
    },
    {
      "nom": "Analyse comportementale",
      "type": "Préparation",
      "ecoles": [
        {
          "nom": "Académie inquisitoriale"
        },
        {
          "nom": "Losejas"
        },
        {
          "nom": "Taúpowaw"
        }
      ],
      "description": [
        "Le courtisan tente de percer les failles de caractère de son interlocuteur. Avant l’Intrigue (après l’avoir observé le temps d’une scène) ou en y consacrant l’action Sonder, il fait un jet de [Esprit + Comportementalisme] contre un ND de 5 par point d’Esprit de la cible, plus 5 par rang de maîtrise de la cible si elle sort d’une école de courtisan. En cas de réussite, il ignore l’armure d’Humeur de la cible pendant 5 × [rang d’Analyse comportementale] phases."
      ]
    },
    {
      "nom": "Argutie",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Kavi, style Damu"
        },
        {
          "nom": "Séminaire maxentin"
        },
        {
          "nom": "Tepantlato"
        },
        {
          "nom": "Universités de Buché"
        }
      ],
      "citation": "« … d’où il suit, par simple nécessité, que vous avez tort. Mais je ne vous vise en rien. »",
      "description": [
        "Un argumentaire construit, qui démontre qu’il ne peut en être autrement. Le courtisan fait son jet d’Influence avec [Esprit + Argutie] et deux augmentations. S’il réussit, la cible ne peut opposer de Défense active ni à cette Influence, ni à la prochaine qu’elle subit. En contrepartie, les dommages de l’Argutie subissent un malus de −1g1."
      ]
    },
    {
      "nom": "Changer de sujet",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Guān"
        },
        {
          "nom": "Losejas"
        },
        {
          "nom": "Pochteca"
        },
        {
          "nom": "Tepantlato"
        }
      ],
      "citation": "« Assez parlé de généalogie ; et si nous parlions de vos comptes ? »",
      "description": [
        "Une seconde chance quand la conversation s’enlise sur un terrain défavorable. Lorsque sa Défense active vient d’échouer, le courtisan peut dépenser un nouveau dé d’action (ou une Interruption) pour retenter sa défense avec [Esprit + Changer de sujet]. S’il réussit, l’Influence est évitée et l’attaquant (ainsi que ses éventuels alliés) ne peut plus employer contre lui la compétence d’Influence qu’il vient d’utiliser, jusqu’à la fin du prochain tour, ou jusqu’à ce que « Changer de sujet » soit à nouveau utilisé sur la même cible."
      ]
    },
    {
      "nom": "Chausse-trappe",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Kavi, style Damu"
        },
        {
          "nom": "Losejas"
        },
        {
          "nom": "Séminaire maxentin"
        }
      ],
      "citation": "« — J’ai toujours dit ce que je pensais. — Voilà donc pourquoi l’on vous entend si peu. »",
      "description": [
        "Le courtisan lance un sujet anodin, l’adversaire s’y engage, et la nasse se referme. Quand une Influence adverse passe sa Défense passive, il peut tenter une Défense active avec [Esprit + Chausse-trappe], jamais en Interruption, d’une difficulté égale au jet d’Influence de l’attaquant mais en prenant deux augmentations. S’il réussit, l’Influence échoue et se retourne contre son auteur : celui-ci lance son propre jet de dommages en gardant les dés les plus faibles, et les subit, réduits par sa propre armure d’Humeur."
      ]
    },
    {
      "nom": "Citations célèbres",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Compagnie Cranna"
        },
        {
          "nom": "Griot"
        },
        {
          "nom": "Scalde"
        },
        {
          "nom": "Scribe de la Cahal It’zat"
        }
      ],
      "citation": "« Comme l’écrivait un auteur que vous n’avez sans doute pas lu… »",
      "description": [
        "Pourquoi réinventer ce que d’autres ont si bien dit ? Chaque Influence réussie du courtisan inflige 2 points de dommages supplémentaires par rang dans cette technique."
      ]
    },
    {
      "nom": "Compliments mielleux",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Griot"
        },
        {
          "nom": "Guān",
          "precision": "sixième technique, dès l’Apprenti"
        },
        {
          "nom": "Mówca"
        },
        {
          "nom": "Seanchaí"
        }
      ],
      "citation": "« Quelle audace, ce chapeau ! Peu de gens oseraient, à votre âge. »",
      "description": [
        "Difficile de répondre à une attaque enrobée de sucre sans passer pour un ingrat. Le ND des Défenses actives opposées aux Influences du courtisan augmente de 2 par rang dans cette technique."
      ]
    },
    {
      "nom": "Contact charnel",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Harems impériaux"
        }
      ],
      "description": [
        "Une main sur l’avant-bras, une épaule frôlée : il est difficile de tenir son propos quand l’autre est si près. Le courtisan doit être au contact de sa cible et porter son Influence par Séduction, Danse, Masseur ou Jenny. Il fait son jet avec [Trait + Contact charnel]. S’il réussit, il n’inflige pas de dommages, mais l’armure d’Humeur de la cible est réduite à zéro : il lui faut dépenser une action et réussir un jet de Détermination contre un ND égal au résultat du jet d’Influence pour retirer cet effet.",
        "Cette technique vaut pour toute cible sensible au charme du courtisan."
      ]
    },
    {
      "nom": "Coup bas",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Académie inquisitoriale"
        },
        {
          "nom": "Guildmästaren"
        },
        {
          "nom": "Scribe de la Cahal It’zat"
        }
      ],
      "citation": "« Dites-moi, votre frère est-il toujours… en voyage ? »",
      "description": [
        "Le courtisan frappe un point sensible, grâce à une information ou une rumeur (fondée ou non, du moment qu’elle est réelle et pas inventée sur le coup) recueillie avant l’Intrigue (sans elle, la technique est inutilisable). Il fait son jet d’Influence avec [Trait + Coup bas]. S’il réussit, la cible encaisse 0g1 dommages qui ignorent son armure d’Humeur, et subit un malus de 3 × [rang] à tous ses jets jusqu’à la fin de la scène. Cette technique n’est utilisable qu’une fois par Intrigue contre un même adversaire.",
        "Après l’Intrigue, l’Humeur de la victime envers le courtisan se dégrade d’un cran."
      ]
    },
    {
      "nom": "Coupure",
      "type": "Contre",
      "ecoles": [
        {
          "nom": "Daesa"
        },
        {
          "nom": "Le Grand Jeu"
        },
        {
          "nom": "Nonce du Hieros"
        },
        {
          "nom": "Poseł"
        }
      ],
      "citation": "« — Je tenais à dire… — … que vous vous retirez ? Sage décision. »",
      "description": [
        "Le courtisan parle le premier. Quand un adversaire lui porte une Influence, il peut dépenser une action (en cours ou en réserve, mais pas une Interruption) pour faire un jet de [Esprit + Coupure] contre la Défense passive de l’attaquant. S’il réussit, il inflige 2g2 dommages, contre lesquels celui-ci ne peut pas utiliser de Défense active. Si ces dommages infligent de la Tension à l’attaquant, ou l’obligent à prendre une Frustration, l’Influence que celui-ci s’apprêtait à porter est annulée ; sinon, elle se résout normalement."
      ]
    },
    {
      "nom": "Désarmer",
      "type": "Contre",
      "ecoles": [
        {
          "nom": "Académie inquisitoriale"
        },
        {
          "nom": "Cour de Glenayre"
        },
        {
          "nom": "Daesa"
        }
      ],
      "citation": "« Vous n’allez tout de même pas parler d’argent devant la duchesse. »",
      "description": [
        "Le courtisan rend un sujet socialement impossible à aborder. Il ne peut utiliser cette technique que lorsqu’une Influence adverse vient d’échouer contre sa Défense passive. Il dépense un dé d’action et fait un jet d’opposition de [Esprit + Désarmer + 5] contre [Esprit + compétence d’Influence employée] de l’adversaire. S’il l’emporte, cette compétence d’Influence est interdite à l’adversaire jusqu’à la fin de l’Intrigue. Cette technique n’est utilisable qu’une fois par Intrigue contre un même adversaire."
      ]
    },
    {
      "nom": "Détourner l’attention",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Comédien à privilège"
        },
        {
          "nom": "Opéra du Shenzhou"
        },
        {
          "nom": "Tamatama"
        }
      ],
      "citation": "« Tiens, n’est-ce pas votre épouse, là-bas, au bras du capitaine ? »",
      "description": [
        "Le courtisan attire l’attention de son adversaire sur un élément extérieur. Il fait un jet de [Trait + Détourner l’attention] contre la Défense passive de la cible + 20. S’il réussit, il n’inflige pas de dommages, mais la Défense passive de la cible tombe à 5 et ses Défenses actives subissent une pénalité de 10 points tant qu’elle n’a pas dépensé une action (à son tour ou en Interruption) pour reprendre le fil. Cette technique n’est utilisable qu’une fois par Intrigue.",
        "C’est la version d’école de l’action Diversion, ouverte à tous : plus difficile à placer, mais nettement plus lourde."
      ]
    },
    {
      "nom": "Échappatoire",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Comédien du Carnivale"
        },
        {
          "nom": "Saoi de l’Aosdána"
        },
        {
          "nom": "Tamatama"
        }
      ],
      "citation": "« — Vous dansez comme un ours. — Et vous m’avez pourtant invité deux fois. »",
      "description": [
        "Le courtisan esquive et reprend la main. Lorsqu’une Influence adverse échoue contre lui (du fait de sa Défense passive ou active), il peut réduire son prochain dé d’action de 1 par rang dans cette technique, sans descendre en dessous de la phase en cours."
      ]
    },
    {
      "nom": "Effluves parfumés",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Harems impériaux"
        },
        {
          "nom": "La Passione"
        }
      ],
      "description": [
        "Parfum, encens, fleurs coupées : le courtisan a préparé le terrain avant la scène. Tout adversaire à portée de conversation subit un malus de [rang] à ses jets d’Influence contre lui. La technique est sans effet en plein vent ou à distance."
      ]
    },
    {
      "nom": "Esprit acéré",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Kavi, style Chamsin"
        },
        {
          "nom": "Los Grandes"
        }
      ],
      "citation": "« Vous chantez comme vous dansez, madame ; et vous dansez comme vous raisonnez. »",
      "description": [
        "Deux piques dans la même tirade. En une seule action, le courtisan fait deux jets d’Influence contre la même cible : l’un avec la compétence d’Influence de son choix, comme à l’accoutumée, l’autre avec [Trait + Esprit acéré], chacun contre sa Défense passive + 10. La cible doit se défendre séparément contre chacun (donc dépenser deux dés d’action pour deux Défenses actives). Chaque Influence réussie garde un dé de moins aux dommages."
      ]
    },
    {
      "nom": "Exploiter les faiblesses",
      "type": "Réserve",
      "ecoles_texte": "toutes (chacune pour sa Nation)",
      "ecoles": [],
      "description": [
        "À force de fréquenter les cours d’une Nation, le courtisan en connaît les travers. Face à un adversaire formé par une école de cette Nation, il dispose par scène de [rang] dés non gardés, à ajouter à ses jets d’Influence, de Défense active ou de dommages. Chaque école enseigne cette technique pour sa propre Nation ; un courtisan formé dans plusieurs pays connaît d’autant plus de points faibles."
      ]
    },
    {
      "nom": "Feinte",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "La Passione"
        },
        {
          "nom": "Le Grand Jeu"
        },
        {
          "nom": "Séminaire maxentin"
        }
      ],
      "citation": "« Votre discours était admirable, monsieur… c’est votre secrétaire qu’il faut féliciter, je crois ? »",
      "description": [
        "Le courtisan porte d’abord une Influence ordinaire, sans rien annoncer. Si elle passe la Défense passive mais que la cible la pare par une Défense active, il peut alors déclarer qu’il s’agissait d’une feinte : il refait son jet avec [Esprit + Feinte] contre le résultat de cette Défense active + une augmentation. S’il réussit, l’Influence porte et la cible ne peut plus tenter de Défense active jusqu’à la fin du tour. S’il échoue, son adversaire bénéficie d’une augmentation gratuite sur toutes ses Influences contre lui jusqu’à la fin de la phase suivante."
      ]
    },
    {
      "nom": "Flèches poétiques",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Kavi, style Damu"
        },
        {
          "nom": "La Passione"
        },
        {
          "nom": "Opéra du Shenzhou"
        }
      ],
      "description": [
        "Le courtisan attaque en vers, et l’on improvise mal une réponse rimée. Il fait son jet d’Influence avec [Esprit + Flèches poétiques] et ajoute au résultat le double de son rang de Création littéraire. Pour se défendre, la cible doit réussir sa Défense active avec une augmentation par rang de maîtrise du courtisan."
      ]
    },
    {
      "nom": "Fondre en larmes",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Comédien à privilège"
        },
        {
          "nom": "Harems impériaux"
        },
        {
          "nom": "Opéra du Shenzhou"
        }
      ],
      "description": [
        "Rien de plus déstabilisant que des larmes au milieu d’une attaque. Une fois par Intrigue, le courtisan peut effectuer sa Défense active sans dépenser d’action, avec [Panache + Fondre en larmes] contre [Panache × 5] de la cible, à la place de n’importe quelle défense exigée par le tableau. Une seule fois par Intrigue : passé l’effet de surprise, la technique ne prend plus."
      ]
    },
    {
      "nom": "Force d’âme",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Cour de Glenayre"
        },
        {
          "nom": "Hoyane"
        },
        {
          "nom": "Knias Douma"
        }
      ],
      "description": [
        "Le courtisan a endurci son amour-propre. Chaque rang dans cette technique ajoute 3 à sa Tension maximum."
      ]
    },
    {
      "nom": "Gestuelle élaborée",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Comédien du Carnivale"
        },
        {
          "nom": "Tamatama"
        },
        {
          "nom": "Très-Haut"
        }
      ],
      "description": [
        "Une tirade appuyée par le geste et l’attitude pèse plus lourd que les mêmes mots dits seuls. Tant que son interlocuteur le voit, le courtisan ajoute [rang] au résultat de ses jets d’Influence et de Défense active."
      ]
    },
    {
      "nom": "Hausser le ton",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Chancellerie eisenöre"
        },
        {
          "nom": "Knias Douma"
        },
        {
          "nom": "Voix des sans-voix"
        }
      ],
      "citation": "« IL SUFFIT ! »",
      "description": [
        "Une incartade bruyante, faite pour couper le souffle. Le courtisan fait son jet d’Influence avec [Trait + Hausser le ton] ; la Défense active que la cible lui oppose subit une augmentation de malus. S’il réussit, il lance 2g2 dommages, qui n’infligent pas de Tension : si le total dépasse l’armure d’Humeur de la cible, celle-ci perd son prochain dé d’action, plus un dé par tranche de deux augmentations."
      ]
    },
    {
      "nom": "Impromptu",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Compagnie Cranna"
        },
        {
          "nom": "Saoi de l’Aosdána"
        },
        {
          "nom": "Scalde"
        }
      ],
      "citation": "« Un instant, que je trouve la rime… “baron” ? Ah : “fanfaron”. Voilà qui tombe bien. »",
      "description": [
        "Un couplet tourné sur-le-champ, un croquis sur un coin de nappe, une pantomime : le courtisan improvise une œuvre aux dépens de sa cible, sous ses yeux. Il porte son Influence par Chant, Comédie, Création littéraire, Danse ou Narrer, et fait son jet avec [Trait + Impromptu] contre la Défense passive de la cible réduite de 2 × [rang]. Les dommages sont normaux. Cette action n’est possible qu’une fois par tour."
      ]
    },
    {
      "nom": "Injures",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Fraternité de la Côte"
        }
      ],
      "citation": "« Bougre de marin d’eau douce ! Forban de gouttière ! Graine de potence ! »",
      "description": [
        "Le courtisan a un vocabulaire à faire pâlir une jenny. Il ne fait pas de jet contre la Défense passive : son Influence la franchit d’office. Il lance [Gaillardise + Injures], et la cible ne peut s’en défendre que via une Défense active de [Détermination + Éloquence] contre ce résultat. Les dommages sont normaux. Cette technique puissante n’est pas à utiliser en toute situation : si le cadre ne s’y prête pas (dans une cour, en présence de nobles, devant un clergé…), le courtisan perd 2 points de Rang social ou Moralité pour chaque usage de cette action, ou si elle est utilisée plus d’une fois par Intrigue."
      ]
    },
    {
      "nom": "Logorrhée",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Cour de Glenayre"
        },
        {
          "nom": "Universités de Buché"
        },
        {
          "nom": "Voix des sans-voix"
        }
      ],
      "citation": "« … et figurez-vous que ma tante — celle de Crieux, pas l’autre — disait toujours… mais je m’égare. Où en étais-je ? Ah oui… »",
      "description": [
        "Le courtisan ne cesse de parler ; impossible d’y glisser une invective. Tant qu’il n’a porté aucune Influence lors de ce tour, chaque rang dans cette technique augmente sa Défense passive de 2 points."
      ]
    },
    {
      "nom": "Masque facial",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Guān"
        },
        {
          "nom": "Taúpowaw"
        },
        {
          "nom": "Très-Haut"
        }
      ],
      "description": [
        "Impossible de savoir si une tirade a fait mouche. Le courtisan ajoute un point par rang à sa Défense passive et active."
      ]
    },
    {
      "nom": "Mot d’esprit",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Kavi, style Chamsin"
        },
        {
          "nom": "Seanchaí"
        }
      ],
      "citation": "« On dit le duc généreux : il donne en effet son avis à tout le monde. »",
      "description": [
        "Le mot qui reste. Difficile à improviser, il exige un jet d’Influence avec [Esprit + Mot d’esprit] et trois augmentations. S’il réussit, le courtisan porte aussitôt, en plus des dommages normaux, une Influence supplémentaire, sans dépenser d’autre dé d’action. Elle doit être portée par une compétence différente dépendant de l’Esprit et fait l’objet d’un nouveau jet, sans modificateur, contre la Défense passive de la cible. Celle-ci doit se défendre séparément contre chacun des deux jets, que ce soit par sa Défense passive ou par une Défense active."
      ]
    },
    {
      "nom": "Mur d’insultes",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Fraternité de la Côte"
        },
        {
          "nom": "Los Grandes"
        },
        {
          "nom": "Universités de Buché"
        }
      ],
      "citation": "« Vous, taisez-vous. Vous, on ne vous a rien demandé. Et vous, derrière, cessez de ricaner. »",
      "description": [
        "Des remarques rapides, appuyées, sans grande finesse : la technique sert à balayer les seconds couteaux. Pour chaque rang que le courtisan possède dans cette technique de Courtisan, ajoutez deux fois ce dernier aux résultats des jets d’Influence contre des brutes."
      ]
    },
    {
      "nom": "Ouverture cinglante",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Guildmästaren"
        },
        {
          "nom": "Seanchaí"
        }
      ],
      "citation": "« Ah, vous voilà. On m’avait pourtant promis une soirée agréable. »",
      "description": [
        "Le courtisan attaque dès les premiers mots. Cette action peut être utilisée comme Interruption en n’utilisant qu’un seul dé d’action, durant la première phase du premier tour de l’Intrigue. Si un autre personnage possède cette technique, le personnage possédant le rang le plus élevé dans cette technique l’utilisera, puis on utilise les règles d’initiative classiques entre ces personnages (Panache, total d’initiative, …)."
      ]
    },
    {
      "nom": "Politesse outrancière",
      "type": "Passive",
      "ecoles": [
        {
          "nom": "Daesa"
        },
        {
          "nom": "Guān"
        },
        {
          "nom": "Pochteca"
        },
        {
          "nom": "Très-Haut"
        }
      ],
      "citation": "« Votre Excellence me fait trop d’honneur en daignant me contredire. »",
      "description": [
        "Un ennemi ferait-il preuve de tant d’égards ? Dans le doute, les attaques se font moins franches. Tant que le courtisan s’en tient lui-même aux formes (ni Persifler, ni Intimidation, ni Inciter, ni Sincérité, ni Séduction de sa part depuis le début de l’Intrigue), il ajoute deux fois son rang dans cette technique à son armure d’Humeur."
      ]
    },
    {
      "nom": "Rappel humiliant",
      "type": "Offensive (sans jet)",
      "ecoles": [
        {
          "nom": "Kavi, style Chamsin"
        },
        {
          "nom": "L’Ami du Roi"
        },
        {
          "nom": "Scalde"
        }
      ],
      "citation": "« Vous revoilà ? J’ai encore en mémoire votre sortie de l’autre soir — toute la cour aussi. »",
      "description": [
        "Au cours d’une Intrigue contre un adversaire qui a subi une Frustration à cause du courtisan, le courtisan peut consacrer une action, sans jet, à lui rappeler ses déboires. L’adversaire perd [rang] dés de Réputation pour la durée de cette Intrigue, ainsi que les bonus de Défense passive et active que lui donne Voir le style.",
        "La Défense passive de la cible n’est pas modifiée : elle repose sur le maximum de dés, non sur la réserve."
      ]
    },
    {
      "nom": "Relancer sur un tiers",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Griot"
        },
        {
          "nom": "Pochteca"
        },
        {
          "nom": "Poseł"
        },
        {
          "nom": "Voix des sans-voix"
        }
      ],
      "citation": "« Moi, en retard ? Demandez donc au comte à quelle heure il a quitté votre salon. »",
      "description": [
        "Le courtisan détourne sur un autre le trait qui le visait. Après avoir subi les dommages d’une Influence, il peut dépenser un dé d’action pour les réduire de [rang]g2 points. Il lui faut un tiers (présent ou non) sur qui renvoyer l’attention.",
        "L’Humeur de ce tiers envers le courtisan se dégrade d’un cran."
      ]
    },
    {
      "nom": "Remarque acerbe",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Chancellerie eisenöre"
        },
        {
          "nom": "Fraternité de la Côte"
        },
        {
          "nom": "L’Ami du Roi"
        }
      ],
      "citation": "« Vous sentez l’écurie, baron. Non, ne protestez pas : tout le monde l’a remarqué. »",
      "description": [
        "Une attaque grossière, mais difficile à réfuter. Le courtisan annonce la technique et fait son jet d’Influence avec [Esprit + Remarque acerbe]. Si elle porte, il lance [rang] dés non gardés supplémentaires aux dommages. En contrepartie, sa propre Défense passive tombe à 10 jusqu’à sa prochaine action, et il ne peut utiliser aucune Défense active jusqu’à la fin de sa prochaine action."
      ]
    },
    {
      "nom": "Réplique",
      "type": "Défensive puis offensive",
      "ecoles": [
        {
          "nom": "Compagnie Cranna"
        },
        {
          "nom": "Concilio de la Razón"
        },
        {
          "nom": "Le Grand Jeu"
        }
      ],
      "citation": "« — Cette perruque se portait la saison dernière. — Vous avez raison : je n’aurais jamais dû vous imiter. »",
      "description": [
        "Le courtisan retourne l’attaque à l’envoyeur. Il tente d’abord une Défense active avec [Trait + Réplique + 10]. S’il y parvient, il porte aussitôt, sans dépenser d’autre dé d’action, une Influence contre son adversaire : il lance [Trait + moitié de son rang de Réplique (arrondie au supérieur) + moitié de son rang dans la compétence d’Influence employée (arrondie à l’inférieur)] contre la Défense passive adverse +10 (à laquelle il peut opposer une Défense active, mais sans bonus). La Réplique ne peut pas être utilisée lors d’une Interruption."
      ]
    },
    {
      "nom": "Répondre par une question",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Concilio de la Razón"
        },
        {
          "nom": "Hoyane"
        },
        {
          "nom": "Knias Douma"
        },
        {
          "nom": "Tepantlato"
        }
      ],
      "citation": "« — Où étiez-vous hier soir ? — Pourquoi cela vous importe-t-il tant ? »",
      "description": [
        "Le courtisan répond à toute attaque par une question, ce qui finit par exaspérer. Il peut utiliser cette technique comme Défense active, avec [Esprit + Répondre par une question]. S’il réussit, la prochaine Influence de cet adversaire contre lui subit une augmentation de malus, +1 malus pour chaque augmentation prise lors du jet. En cas d’échec, l’adversaire devra néanmoins lancer ses dégâts avec un malus de −1g1. Cette technique n’est utilisable qu’une fois par tour."
      ]
    },
    {
      "nom": "Réveiller la honte",
      "type": "Offensive (blocage)",
      "ecoles": [
        {
          "nom": "Hoyane"
        },
        {
          "nom": "Mówca"
        },
        {
          "nom": "Nonce du Hieros"
        }
      ],
      "citation": "« Entre gens de goût, cette conversation devient malséante. N’est-ce pas ? »",
      "description": [
        "Le courtisan suggère que l’échange est indigne, et s’oblige du même coup à la même réserve. Il fait un jet de [Esprit + Réveiller la honte] contre la Défense passive de la cible. S’il réussit, il n’inflige pas de dommages, mais aucun des deux ne peut plus porter d’Influence contre l’autre tant que dure l’impasse (les autres actions ou cibles restent permises), jusqu’à la fin du tour. Pour en sortir, l’adversaire doit utiliser un dé d’action et remporter un jet d’opposition de [Esprit + Compétence de son choix] contre celui du courtisan. Ce dernier peut utiliser des dés d’action pour renforcer son emprise : chacun lui donne une augmentation gratuite sur cette opposition. L’impasse cesse d’elle-même si l’un des deux courtisans subit de la Tension d’une autre source."
      ]
    },
    {
      "nom": "Rompre l’échange",
      "type": "Défensive",
      "ecoles": [
        {
          "nom": "Concilio de la Razón"
        },
        {
          "nom": "Mówca"
        },
        {
          "nom": "Taúpowaw"
        }
      ],
      "citation": "« Cessons là. »",
      "description": [
        "Sortir d’une joute sans y laisser trop de plumes. Face à une Influence qui le vaincrait, le courtisan peut tenter une Défense active avec [Trait + Rompre l’échange] et deux augmentations. S’il réussit, il n’encaisse rien, perd 1 point de Rang social, et l’Intrigue s’achève sans vainqueur ni vaincu.",
        "Différence avec l’action S’en aller : ici, la sortie est honorable et n’entraîne pas d’autre répercussion."
      ]
    },
    {
      "nom": "Vers truculents",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Comédien à privilège"
        },
        {
          "nom": "Comédien du Carnivale"
        },
        {
          "nom": "Saoi de l’Aosdána"
        }
      ],
      "citation": "« À trop compter ses sous, messire, on oublie de compter ses amis — il est vrai que ce serait vite fait. »",
      "description": [
        "Le courtisan emprunte aux comédies les vers qui font rire la galerie aux dépens de sa cible. Le jet d’Influence et les dommages se font avec le Panache, quelle que soit la compétence qui porte la tirade, mais avec un malus d’une augmentation. Devant un public, la cible subit [rang × 2] dégâts supplémentaires."
      ]
    },
    {
      "nom": "Voir le style",
      "type": "Préparation",
      "ecoles_texte": "toutes",
      "ecoles": [],
      "description": [
        "Reconnaître l’école d’un adversaire, c’est prévoir ses coups. Au début de chaque Intrigue, le courtisan peut tenter un jet de [Esprit + Voir le style] contre le ND donné par la table « Voir le style : difficultés » (voir les règles en début de page), avec le nombre d’augmentations de son choix. S’il réussit, il reconnaît l’école de son adversaire et gagne contre lui, pour la durée de l’Intrigue, 1 point de Défense passive par rang dans cette technique, plus 2 par augmentation prise. Un adversaire qui maîtrise plusieurs écoles et change de style en cours d’Intrigue annule ce bonus."
      ]
    },
    {
      "nom": "Voler la parole",
      "type": "Offensive",
      "ecoles": [
        {
          "nom": "Los Grandes"
        },
        {
          "nom": "Nonce du Hieros"
        },
        {
          "nom": "Poseł"
        },
        {
          "nom": "Scribe de la Cahal It’zat"
        }
      ],
      "citation": "« Un instant, mon ami : laissez finir ceux qui ont quelque chose à dire. »",
      "description": [
        "Le courtisan parle plus fort, ou au milieu de la phrase de l’autre, sans jamais paraître grossier. Avant le test d’Influence de sa cible (ou toute autre action de celle-ci qui n’est pas une Interruption), il peut effectuer une Interruption avec un test de [Panache + Voler la parole] contre [Panache + Esprit de la cible] × 5. S’il réussit, celle-ci ne peut pas opposer de Défense active. Les dommages sont normaux, et le courtisan n’utilisera qu’une action pour cette Interruption au lieu des deux habituelles."
      ]
    }
  ]
};
