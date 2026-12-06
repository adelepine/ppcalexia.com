---
title: "Advantage+ ventes (ex-Shopping) : le guide pour e-commerçants"
description: "Advantage+ Shopping s'appelle désormais Advantage+ ventes. Ce que ça change, quand l'utiliser, comment la lancer et la juger sans vous fier au seul ROAS Meta."
date: 2026-12-11
categorie: "Meta Ads"
---

Advantage+ Shopping n'existe plus comme type de campagne à part : Meta l'a renommé Advantage+ ventes et a intégré son automatisation dans les campagnes de ventes classiques. Pour un e-commerçant, cela veut dire une seule chose : on ne choisit plus « quel type de campagne créer », on choisit **combien on automatise**. Voici comment s'y retrouver et comment juger les résultats.

Si vous démarrez, commencez par la [structure de compte Meta Ads qui fonctionne en e-commerce](/blog/structure-compte-meta-ads-ecommerce), puis revenez ici pour le détail de la campagne principale. Et gardez en tête que cette campagne ne vaut que par le signal que vous lui envoyez : voir [Pixel Meta et API Conversions](/blog/pixel-meta-api-conversions-ecommerce).

**En bref :**
- Advantage+ Shopping (ASC) a été renommé Advantage+ ventes, l'automatisation est la même mais les réglages ont évolué.
- Une campagne de ventes est « Advantage+ » quand le budget, l'audience et les emplacements sont tous en mode Advantage+.
- C'est mon point de départ par défaut pour un catalogue de quelques dizaines de produits ou plus.
- Le ROAS affiché par Meta ne suffit pas à la juger : comparez avec vos commandes réelles et vos nouveaux clients.

## Qu'est-ce qui a changé entre Advantage+ Shopping et Advantage+ ventes ?

Meta a annoncé en février 2025 le renommage d'Advantage+ Shopping en Advantage+ ventes, puis il a progressivement retiré l'ancien format. D'après les sources spécialisées qui suivent le journal des modifications de l'API Marketing de Meta, il n'est plus possible de créer, dupliquer ou modifier d'anciennes campagnes ASC par l'API depuis le 19 mai 2026. Dans le gestionnaire de publicités, la campagne de ventes prend leur place.

Concrètement, ce qui a bougé pour vous :

| | Ancien Advantage+ Shopping | Advantage+ ventes aujourd'hui |
|---|---|---|
| Ciblage | Aucun contrôle d'audience | Audience Advantage+, suggestions d'audience, exclusions d'audiences personnalisées |
| Plafond de budget clients existants | Disponible | Retiré (voir plus bas) |
| Création | Type de campagne dédié | Campagne de ventes standard avec budget, audience et emplacements Advantage+ |

Les limites exactes (nombre de publicités par ensemble, par exemple) changent régulièrement : vérifiez-les dans votre compte plutôt que dans un article.

## Pour quels e-commerces Advantage+ ventes fonctionne-t-elle ?

Elle fonctionne bien quand vous avez assez de ventes pour nourrir l'algorithme et plusieurs créations différentes à lui donner. Mon avis : c'est la bonne campagne principale pour la majorité des boutiques, mais pas la bonne première campagne d'une boutique qui n'a que quelques ventes par semaine.

Mes critères avant de lancer :

- le pixel et l'API Conversions remontent les achats avec leur valeur ;
- vous avez au moins 3 ou 4 angles de création réellement différents ;
- le budget permet d'obtenir un nombre suffisant d'achats par semaine (voir [comment calculer son budget Meta Ads](/blog/budget-meta-ads-ecommerce)) ;
- un catalogue produits est connecté si vous avez beaucoup de références (voir configurer le catalogue Meta).

Si votre budget est très limité, lisez d'abord Meta Ads avec un petit budget : la logique est différente.

## Comment lancer une campagne Advantage+ ventes ?

Créez une campagne avec l'objectif **Ventes**, choisissez le site web comme lieu de conversion, puis laissez le budget, l'audience et les emplacements en mode Advantage+. Les intitulés exacts varient selon la version du gestionnaire de publicités que vous voyez.

1. **Vérifiez le signal d'achat.** Dans le gestionnaire d'événements, l'événement `Purchase` doit remonter avec sa valeur et sa devise.
2. **Choisissez l'objectif Ventes** et l'événement d'optimisation Achat.
3. **Activez le budget de campagne Advantage+** (budget défini au niveau campagne).
4. **Laissez l'audience Advantage+ active.** Ajoutez en suggestions vos clients et visiteurs si vous le souhaitez, et en contrôle uniquement ce qui est nécessaire (pays, exclusions).
5. **Gardez les emplacements Advantage+**, sauf raison précise de marque.
6. **Chargez plusieurs créations** aux angles différents (problème résolu, preuve, comparaison, usage).
7. **Ne touchez à rien pendant plusieurs jours.** Chaque modification importante peut relancer l'apprentissage.

Sur la phase d'apprentissage, Meta indique qu'un ensemble de publicités en sort généralement après environ 50 résultats dans la semaine qui suit sa dernière modification importante, selon l'[aide de Meta sur la phase d'apprentissage](https://business.facebook.com/business/help/business/help/112167992830700/).

## Comment éviter que le budget parte sur vos clients existants ?

La règle : séparer nouveaux clients et clients existants, parce que Meta a retiré le plafond de budget dédié aux clients existants. Sans cette séparation, la campagne peut très bien dépenser surtout auprès de personnes qui allaient acheter de toute façon, et afficher un beau ROAS.

Ma méthode :

- créez une liste d'exclusion (vos clients des 180 derniers jours, par exemple) si votre objectif est l'acquisition ;
- ou séparez deux ensembles de publicités dans la même campagne, l'un orienté clients existants, l'autre nouveaux clients, et lisez leurs résultats séparément ;
- comparez les commandes de « nouveaux clients » dans votre back-office avec ce que Meta s'attribue.

Mon avis : un ROAS Meta élevé sans analyse des nouveaux clients, c'est une information incomplète. Pour comprendre pourquoi les chiffres de Meta et de GA4 divergent, lisez ROAS Meta vs GA4.

## Exemple chiffré : une boutique de décoration

Prenons une boutique fictive de décoration, à titre purement illustratif : panier moyen de 90 €, marge brute de 40 % après livraison, soit 36 € de marge par commande. Le ROAS d'équilibre est donc de 90 / 36 = **2,5** (voir [calculer son ROAS cible](/blog/calculer-roas-cible-rentabilite)).

La campagne affiche un ROAS Meta de 3,0 sur 1 000 € de dépense, soit 3 000 € de ventes attribuées, donc environ 33 commandes. Sur ces 33 commandes, vous constatez dans votre back-office que 15 viennent de clients déjà connus.

- Marge sur les 33 commandes : 33 × 36 € = 1 188 € pour 1 000 € dépensés. La campagne paraît rentable.
- Si on ne compte que les 18 nouveaux clients : 18 × 36 € = 648 € de marge de première commande pour 1 000 € dépensés. La première commande n'est pas rentable, elle ne le devient que si ces clients rachètent.

Cet exemple est fictif. Il montre la bonne question : combien coûte un **nouveau client**, et combien rapporte-t-il sur la durée ?

## Que faire si les résultats déçoivent ?

Avant de changer de type de campagne, vérifiez dans cet ordre : le suivi des achats, la diversité des créations, la taille du budget, puis l'offre et la page produit. La campagne est rarement le premier coupable. Les 7 causes les plus fréquentes d'une campagne Meta pas rentable vont dans ce sens.

Côté Google, le même raisonnement s'applique quand vous hésitez entre campagnes automatisées et contrôle : voir [Shopping standard ou Performance Max](/blog/shopping-standard-ou-performance-max).

Si vous voulez un regard extérieur sur votre compte, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a) : on regarde ensemble le signal, la structure et les créations.

## Questions fréquentes

### Advantage+ Shopping existe-t-elle encore ?
Plus comme type de campagne séparé. Meta l'a renommée Advantage+ ventes et son automatisation fait désormais partie des campagnes de ventes. Si un tutoriel vous demande de « créer une campagne ASC », il est probablement ancien.

### Advantage+ ventes est-elle meilleure qu'une campagne de ventes manuelle ?
Meta publie des résultats favorables, mais ce sont ses propres études, et il n'existe pas de donnée publique indépendante qui vaille pour votre boutique. Mon approche : la tester contre votre structure actuelle, sur la même période, en jugeant le coût par nouveau client et le chiffre d'affaires réel de la boutique.

### Faut-il un catalogue produits ?
Ce n'est pas obligatoire pour lancer la campagne, mais c'est utile dès que vous avez de nombreuses références. Le détail est dans l'article sur le catalogue Meta.

### Combien de temps avant de juger la campagne ?
Laissez passer la phase d'apprentissage et une à deux semaines d'achats avant de conclure. Couper une campagne après deux jours est l'erreur la plus fréquente que je vois.

## À lire aussi

- [Audiences Meta en 2026 : broad, lookalike ou intérêts ?](/blog/audiences-meta-ads-2026) : ce que l'audience Advantage+ change au ciblage.
- [Combien de créas tester sur Meta Ads](/blog/combien-de-creas-tester-meta-ads) : le carburant de la campagne.
- [Meta Ads pas rentable : les 7 causes](/blog/meta-ads-pas-rentable-causes) : quand les résultats ne suivent pas.
- Pour relier le catalogue à vos campagnes : [Catalogue Meta : configurer les annonces dynamiques produit](/blog/catalogue-meta-annonces-dynamiques)
