---
title: "Nouveaux clients dans Performance Max : réglage et limites"
description: "Comment activer l'objectif d'acquisition de nouveaux clients dans Performance Max, choisir le bon mode, et connaître ses limites avant d'y mettre du budget."
date: 2027-03-10
categorie: "Google Ads"
---

Performance Max peut être réglé pour valoriser davantage les nouveaux clients que les anciens : c'est l'**objectif d'acquisition de nouveaux clients** (new customer acquisition, ou NCA). Il se fonde sur vos listes de clients et sur un [suivi des achats fiable](/blog/tracking-google-ads-ga4-consent-mode), il demande une enchère basée sur la valeur, et il n'est jamais parfait : Google lui-même prévoit des cas où les conversions « clients existants » persistent. Voici comment le régler, et ce qu'il faut en attendre.

**En bref :**

- Deux modes principaux : **Valeur nouveau client** (recommandé par Google) et **Nouveaux clients uniquement**.
- Il faut un objectif de conversion « Achat », une liste de clients existants (Customer Match) et la balise Google.
- Le mode « uniquement » restreint la portée : je ne le conseille que dans des cas précis.
- Le réglage ne remplace ni les exclusions de marque ni une mesure d'[incrémentalité](/blog/incrementalite-google-ads).

## Que fait réellement l'objectif nouveaux clients ?

Il indique à Smart Bidding qu'une première commande vaut plus qu'une commande de client déjà connu, et ajuste les enchères en conséquence. Dans l'aide Google Ads, il fait partie des « objectifs de cycle de vie client » (customer lifecycle goals), disponibles pour Performance Max, Search, Shopping et Demand Gen selon les modes, et il s'appuie sur la stratégie d'enchères (ROAS cible ou maximiser la valeur de conversion).

Sans ce réglage, Performance Max cherche la conversion la moins chère, et la moins chère est souvent un client existant. Avec lui, l'algorithme accepte de payer plus cher pour une première commande, ce qui est cohérent si vous raisonnez en valeur de client sur la durée.

## Quel mode choisir ?

Choisissez **Valeur nouveau client** par défaut. D'après l'aide Google Ads, c'est le mode recommandé pour tous les annonceurs ayant un objectif d'achat : il favorise les nouveaux clients tout en gardant l'engagement des clients récurrents.

| Mode | Principe | Enchères compatibles | Mon avis |
|---|---|---|---|
| Valeur nouveau client | Enchérit plus haut pour un nouveau client | ROAS cible, maximiser la valeur | Le bon point de départ |
| Nouveau client à forte valeur | Distingue clients à forte valeur, nouveaux clients ordinaires, existants | ROAS cible, maximiser la valeur | Utile avec de bonnes listes de clients et du volume |
| Nouveaux clients uniquement | N'enchérit que pour de nouveaux clients | Valeur ou volume (CPA cible, maximiser les conversions) | Seulement avec budget d'acquisition strict |

Source : [aide Google Ads, objectifs de cycle de vie client](https://support.google.com/google-ads/answer/12080169?hl=en). Google ne recommande « Nouveaux clients uniquement » que si vous avez des budgets d'acquisition stricts ou des objectifs hors achat, et conseille alors une campagne séparée pour les clients existants.

Google publie aussi des résultats pour le mode Valeur nouveau client (hausse du ROAS, du ratio de nouveaux clients, baisse du coût d'acquisition). Ce sont des chiffres moyens communiqués par Google, sans détail méthodologique dans l'extrait que j'ai consulté : lisez-les comme un argument commercial, pas comme une promesse pour votre boutique.

## Comment le régler, pas à pas ?

Les libellés peuvent différer selon la version de l'interface. La logique, d'après l'aide Google Ads, est la suivante :

1. **Vérifiez le suivi des achats** : au moins un objectif de conversion « Achat » est requis pour les modes en valeur. Voir Google Ads, GA4 et Consent Mode v2.
2. **Préparez la liste de vos clients existants** (Customer Match) : exports de la boutique avec l'accord des personnes concernées, au regard du RGPD. Les conversions améliorées aident aussi à mieux relier achats et clients.
3. **Dans les paramètres de la campagne**, repérez la section « Acquisition de clients » (Customer acquisition), cochez l'ajustement des enchères pour gagner de nouveaux clients, et choisissez « Enchérir plus haut pour les nouveaux clients ».
4. **Indiquez la valeur d'un nouveau client** (Customer acquisition value). Google recommande de fixer une valeur telle que cette valeur plus la première commande représente ce qu'un client typique rapporte sur sa durée de vie.
5. **Ajustez le ROAS cible** en conséquence, puis laissez la campagne apprendre sans la modifier (voir la période d'apprentissage).

## Un exemple chiffré : combien valoriser un nouveau client ?

Exemple fictif : une boutique de décoration vend un panier moyen de 80 € à la première commande, avec 40 % de marge brute. Elle constate, en regardant son export de commandes, que ses clients repassent en moyenne une commande de 60 € dans l'année qui suit (hypothèse inventée pour l'illustration).

- Valeur de première commande : 80 €.
- Valeur annuelle estimée par client : 80 € + 60 € = 140 €.
- Valeur d'acquisition à renseigner (140 € - 80 €) : **60 €**.

Avec ce réglage, Google valorise un nouveau client à 140 € de chiffre d'affaires plutôt que 80 €. Attention à la prudence : calculez cette valeur à partir de votre propre historique, pas d'une moyenne trouvée en ligne, et préférez une estimation basse. Pour fixer le ROAS cible qui va avec, appliquez la méthode du [ROAS cible depuis la marge](/blog/calculer-roas-cible-rentabilite).

## Quelles sont les limites ?

L'objectif nouveaux clients est une incitation, pas un ciblage strict. Voici ce que j'observe dans la logique décrite par Google :

- **Il reste des conversions « clients existants »** : en mode Valeur, la campagne continue de servir les clients récurrents. L'aide Google précise que si la part de conversions récurrentes est élevée, on peut augmenter l'ajustement de valeur.
- **La détection dépend de vos données** : listes de clients à jour, balise Google correcte. Si la liste est mauvaise, le tri nouveaux/anciens l'est aussi.
- **Il ne règle pas le trafic de marque** : un client qui tape votre nom reste, pour l'algorithme, un acheteur très probable. Associez-le aux exclusions de marque.
- **Il ne prouve rien sur l'incrémentalité** : « nouveau client » signifie nouveau pour votre base, pas forcément gagné grâce à la publicité.
- **Les promotions de première commande** liées à Merchant Center sont documentées comme disponibles aux États-Unis seulement, d'après l'aide : ne comptez pas dessus en France.

Mon avis : activez le mode Valeur nouveau client si votre boutique a un taux de réachat réel, et ne le faites pas à un moment où vous touchez au reste de la campagne.

## Faut-il sortir de Performance Max pour acquérir ?

Pas forcément, mais si votre objectif est de faire connaître la marque avec des créations fortes, regardez [Demand Gen ou Performance Max](/blog/demand-gen-ou-performance-max). Et pour savoir à quel point ce travail se paie, suivez les nouveaux clients dans votre tableau de bord, avec les [KPI de pilotage](/blog/kpi-publicites-ecommerce-tableau-de-bord).

Pour mettre en place l'objectif avec vos listes de clients et votre valeur de client réelle, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Faut-il un minimum de clients pour activer l'objectif nouveaux clients ?

Il faut surtout des données fiables : la balise Google bien installée, une liste de clients existants et des conversions d'achat. Je n'ai pas trouvé de seuil chiffré officiel que je puisse citer ; si vous avez très peu de commandes, le résultat sera instable.

### Quelle est la différence entre « Valeur nouveau client » et « Nouveaux clients uniquement » ?

Le premier enchérit plus haut pour les nouveaux clients mais continue de servir les clients existants. Le second ne cible que les nouveaux clients, ce qui limite la portée et demande, selon Google, une campagne séparée pour les existants.

### La valeur de nouveau client doit-elle inclure ma marge ?

La valeur de conversion suit ce que vous remontez. Si vous pilotez à la marge, restez cohérent : même base pour la première commande et pour la valeur d'acquisition. Voir la valeur de conversion basée sur la marge.

### Les clients existants sont-ils vraiment exclus ?

Pas en mode Valeur : ils restent ciblables, avec une valeur moindre. En mode « uniquement », la campagne vise les nouveaux clients, mais la détection dépend de vos listes, donc des conversions « existants » peuvent subsister.

## À lire aussi

- [Exclusions de marque dans Performance Max](/blog/exclusions-de-marque-performance-max) pour ne pas payer pour des clients qui vous cherchaient déjà.
- [Performance Max e-commerce : comment structurer vos campagnes](/blog/structurer-performance-max-ecommerce) pour intégrer l'objectif dans une architecture saine.
- [Conversions améliorées Google Ads](/blog/conversions-ameliorees-google-ads) pour fiabiliser la mesure des achats.
