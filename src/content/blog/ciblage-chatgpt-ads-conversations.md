---
title: "Ciblage ChatGPT Ads : comment l'annonce est déclenchée"
description: "Context hints, géographie, plateformes : comment ChatGPT Ads choisit d'afficher votre annonce selon la conversation, ce que vous contrôlez, ce qu'on ignore."
date: 2027-01-01
categorie: "ChatGPT Ads"
---

Sur ChatGPT Ads, il n'y a pas de mots-clés. Une annonce est déclenchée quand le système juge qu'elle est pertinente pour la conversation en cours, à partir de vos « context hints » (des descriptions de produits, d'usages ou de besoins), de votre annonce et de votre page de destination. Vous orientez la diffusion, vous ne la commandez pas.

Pour un e-commerçant habitué à Google Ads, c'est le changement le plus déroutant. Voici ce que dit la documentation d'OpenAI, comment en tirer une structure de compte, et ce qui reste opaque.

**En bref :**

- Les context hints décrivent votre offre ; ce ne sont pas des mots-clés à correspondance exacte.
- La géographie, la plateforme et les audiences se règlent séparément, au niveau de la campagne.
- Il n'y a pas de rapport des termes de recherche : vous ne verrez pas les conversations.
- Ma règle : un groupe d'annonces, une intention.

## Comment ChatGPT décide-t-il d'afficher une annonce ?

ChatGPT évalue la pertinence de votre annonce à partir de plusieurs signaux : la conversation, le titre et la description de l'annonce, le contenu de la page de destination, et vos context hints. C'est la logique que je présente dans [le guide complet ChatGPT Ads](/blog/chatgpt-ads-guide-ecommerce).

Deux garde-fous s'ajoutent, selon [la politique publicitaire d'OpenAI](https://openai.com/policies/ad-policies/). D'abord, l'annonce doit passer la relecture (ses textes, ses images et sa page). Ensuite, elle ne s'affiche que dans les conversations compatibles avec la politique de placement : pas de contexte « brand unsafe » (sujets violents, haineux, illicites) ni de contexte sensible (détresse, santé personnelle, difficultés financières graves).

Ce qu'OpenAI ne documente pas : le poids de chaque signal, le seuil de pertinence, la manière dont plusieurs annonceurs sont départagés au-delà de l'enchère pondérée par la pertinence ([voir les enchères](/blog/budget-cout-chatgpt-ads)).

## Que sont les context hints ?

Les context hints sont des informations que vous ajoutez à un groupe d'annonces pour décrire vos produits, leurs usages ou les besoins qu'ils couvrent. La documentation précise qu'ils ne sont pas des mots-clés à correspondance exacte et qu'ils ne remplacent pas les réglages de géographie, de plateforme ou d'audience. Un groupe peut en contenir jusqu'à 2 000.

OpenAI recommande des hints précis, et donne des exemples dans [son aide sur les context hints](https://help.openai.com/en/articles/20001521-write-context-hints-for-chatgpt-ads). Dans le même esprit, voici comment je les écrirais pour une boutique de décoration (exemple fictif) :

| Trop vague | Plus utile |
|---|---|
| Décoration | Luminaires d'appoint chaleureux pour petit salon ou studio |
| Cadeau | Idée de cadeau de crémaillère à moins de 50 € |
| Linge de maison | Draps en lin respirants pour dormir au frais l'été |

Une règle de la documentation mérite d'être soulignée : vouloir toucher un public ne rend pas votre offre pertinente. Si vos hints décrivent un usage que votre produit ne couvre pas vraiment, vous n'obtenez ni meilleure diffusion ni meilleure conversion.

## Ce que vous pouvez régler en dehors des hints

Le ciblage se joue à trois niveaux, que je résume ainsi :

1. **Géographie** (campagne) : pays, puis régions, villes ou codes postaux selon disponibilité. Pour les campagnes basées sur un flux produits, le ciblage est uniquement national (voir [flux produits ChatGPT Ads](/blog/flux-produits-chatgpt-ads)).
2. **Plateforme** (campagne) : d'après la documentation développeur, trois groupes d'inventaire existent : application iOS, application Android et web (ordinateur et navigateur mobile). Par défaut, tout est inclus.
3. **Audiences** : listes clients et prospects, utilisables en inclusion ou exclusion. **Pas en France** : les audiences personnalisées ne sont pas disponibles pour l'Espace économique européen, ni les annonces personnalisées ([détails RGPD](/blog/chatgpt-ads-france-rgpd)).

Ces réglages se combinent : respecter l'un n'annule pas les autres. Ils sont décrits dans [la documentation OpenAI sur le ciblage](https://learn.chatgpt.com/ads/campaign-targeting), qui évolue vite. Vérifiez ce que votre Ads Manager propose réellement.

## Structurer ses groupes d'annonces par intention

Un groupe d'annonces par intention est la seule structure que je recommande au départ. Comme vous ne voyez pas les conversations, l'intention est votre unique levier de lecture : si un groupe performe, vous savez quel besoin fonctionne.

**Exemple : boutique de décoration, 3 groupes pour une campagne test.**

1. *Petits espaces* : hints sur le mobilier gain de place, annonce sur « un salon de 20 m² qui respire », page catégorie correspondante.
2. *Cadeaux de crémaillère* : hints sur les idées cadeaux, annonce avec la fourchette de prix, page « cadeaux ».
3. *Ambiance chaleureuse en hiver* : hints sur lumières d'appoint et textiles, page de la collection.

Chaque groupe a ses hints, son annonce (voir [rédiger une annonce ChatGPT Ads](/blog/rediger-annonce-chatgpt-ads)) et sa page. Ne mélangez pas deux intentions : un groupe qui parle à la fois de cadeaux et de chaleur nocturne brouille le signal.

## Ce qui manque par rapport à Google Ads

Trois outils familiers n'ont pas d'équivalent documenté, à ma connaissance :

- **Le rapport des termes de recherche** : OpenAI ne partage que des statistiques agrégées.
- **Les mots-clés négatifs** : je n'ai pas trouvé de fonction équivalente dans la documentation. Votre protection passe par des hints précis et par vos exclusions de produits dans le flux.
- **La correspondance exacte** : aucune garantie qu'une conversation donnée déclenche une annonce donnée.

Conséquence pratique : pilotez par groupe, avec des tests courts, et comparez les groupes entre eux. Il n'existe pas encore de données publiques fiables sur le taux de pertinence ou de clics par type d'intention.

## Par où commencer

1. Listez 10 conversations réelles que vos clients pourraient avoir avant d'acheter chez vous. Vous pouvez les simuler vous-même dans ChatGPT.
2. Regroupez-les en 2 ou 3 intentions.
3. Écrivez 3 à 5 hints par intention, en phrases descriptives.
4. Vérifiez que l'annonce et la page racontent la même chose.
5. Laissez tourner au moins deux semaines avant de couper un groupe.

Si vous voulez un regard extérieur sur vos intentions et vos hints avant de dépenser, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a) : parlons de ChatGPT Ads pour votre catalogue.

## Questions fréquentes

### Peut-on cibler par mots-clés sur ChatGPT Ads ?

Non. La diffusion repose sur le contexte de la conversation et sur vos context hints, qui ne sont pas des mots-clés à correspondance exacte. Vous guidez la diffusion sans la garantir.

### Combien de context hints faut-il renseigner ?

La limite est de 2 000 par groupe d'annonces, mais il n'est pas nécessaire de la remplir. Mieux vaut quelques descriptions précises et cohérentes qu'une longue liste générique.

### Peut-on cibler les anciens visiteurs de son site ?

Pas en France. Les audiences personnalisées et les annonces personnalisées ne sont pas disponibles dans l'Espace économique européen. Le remarketing reste à faire sur Google et Meta.

### Verra-t-on les conversations qui ont déclenché l'annonce ?

Non. Les annonceurs ne voient ni les conversations ni l'historique des utilisateurs, seulement des statistiques agrégées.

## À lire aussi

- [Audience de ChatGPT en France](/blog/audience-chatgpt-france-chatgpt-ads) : combien de personnes ce ciblage peut réellement atteindre.
- [Créer sa première campagne ChatGPT Ads](/blog/creer-campagne-chatgpt-ads) : où saisir les hints dans l'Ads Manager.
- [Structurer ses campagnes Performance Max](/blog/structurer-performance-max-ecommerce) : une autre logique de ciblage par signaux, pour comparer avec Google.
