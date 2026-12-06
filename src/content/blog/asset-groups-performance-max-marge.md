---
title: "Asset groups Performance Max : combien en créer, découpés par marge"
description: "Combien d'asset groups créer dans Performance Max ? Ma méthode pour les découper par thème et par marge, sans diluer vos données ni compliquer le compte."
date: 2027-01-15
categorie: "Google Ads"
---

Un asset group Performance Max n'est pas un budget : c'est un lot de visuels, de textes et de produits regroupés autour d'un thème. Pour un e-commerce, la bonne réponse est en général **de 2 à 5 asset groups par campagne**, un par grande famille de produits, et de réserver le découpage par marge à des **campagnes séparées**, car c'est la campagne qui porte l'objectif de ROAS. Voici comment je décide, avec un exemple chiffré.

**En bref :**

- Un asset group regroupe des créations et une sélection de produits (via les groupes de fiches), mais l'enchère se règle au niveau de la campagne.
- Google autorise jusqu'à 100 asset groups par campagne, mais recommande peu de groupes larges, organisés par catégorie.
- Pour piloter par marge, séparez les campagnes selon la rentabilité et utilisez les étiquettes personnalisées.
- Mon point de départ : [un ROAS cible calculé depuis la marge](/blog/calculer-roas-cible-rentabilite), pas un chiffre trouvé en ligne.

## Qu'est-ce qu'un asset group, et qu'est-ce qu'il ne fait pas ?

Un asset group est un ensemble de créations centré sur un thème ou une audience, selon l'aide Google Ads : textes, images, logos, vidéos, URL finale, signaux d'audience, et pour un e-commerce, des groupes de fiches qui décident quels produits peuvent s'afficher.

Ce qu'il ne fait pas : **il n'a ni budget ni objectif de ROAS propre**. Le budget, la stratégie d'enchères, le pays et la langue sont réglés au niveau de la campagne. Autrement dit, si vous mettez des produits à 50 % de marge et d'autres à 15 % dans deux asset groups de la même campagne, ils recevront la même exigence de ROAS. C'est la source d'erreur la plus fréquente que je vois, et l'une des [causes de non-rentabilité de Google Ads](/blog/google-ads-pas-rentable-causes).

## Combien d'asset groups créer ?

Il existe une limite technique de 100 asset groups par campagne (documentation Google Ads API), mais ce n'est pas une cible. Le guide créatif de Google pour Performance Max recommande de créer un petit nombre d'asset groups larges, selon les grandes catégories de l'activité, puis d'y ajouter des assets au fil du temps.

Ma règle pratique :

- **un asset group par univers client**, c'est-à-dire un thème qui justifie des visuels et des messages différents (par exemple luminaires, textile, vaisselle) ;
- **pas d'asset group sans matière** : si vous n'avez pas de quoi remplir correctement les créations (Google en conseille un grand nombre, jusqu'à 20 images, 5 logos, 5 vidéos et 25 textes dans son guide), mieux vaut regrouper ;
- **assez de volume par groupe** : l'algorithme a besoin de conversions pour apprendre, comme je l'explique dans l'article sur [la période d'apprentissage](/blog/periode-apprentissage-google-ads).

Mon avis : au-delà de cinq asset groups dans une même campagne, vous diluez presque toujours les données sans gain de pertinence.

## Pourquoi découper par marge, et à quel niveau ?

Découper par marge protège votre rentabilité, mais cela se fait par **campagne**, pas par asset group. Le seuil de rentabilité d'un ROAS est simple : 1 divisé par le taux de marge (avant publicité). Plus la marge est faible, plus le ROAS exigé est élevé.

Exemple fictif : une boutique de décoration, trois familles de produits :

| Famille | Marge brute (hypothèse) | ROAS d'équilibre (1 ÷ marge) | Traitement |
|---|---|---|---|
| Bougies et senteurs | 55 % | 1,8 | Campagne « marge haute », ROAS cible plus bas pour gagner du volume |
| Luminaires | 35 % | 2,9 | Campagne « marge moyenne » |
| Meubles d'appoint | 18 % | 5,6 | Campagne « marge faible », ROAS cible élevé, ou produits exclus |

Ces chiffres sont inventés pour l'exemple. Avec 35 % de marge, il faut un ROAS d'au moins 2,9 pour ne pas perdre d'argent avant frais fixes ; viser 3 revient à dégager à peine de quoi payer les coûts autres que la publicité. Le détail du calcul est dans mon article sur le ROAS cible.

Si vous préférez ne pas multiplier les campagnes, l'autre option est de transmettre la marge elle-même à Google, grâce à la valeur de conversion basée sur la marge.

## Comment mettre en place le découpage, pas à pas ?

Voici la séquence que j'applique sur un compte e-commerce :

1. **Calculez la marge par famille de produits**, frais de livraison et retours compris, pas la marge catalogue brute.
2. **Étiquetez le catalogue** : une étiquette personnalisée « marge haute / moyenne / basse » dans Merchant Center (voir l'article sur les étiquettes personnalisées).
3. **Créez une campagne par niveau de marge**, avec son budget et son ROAS cible ; dans chacune, un groupe de fiches limité aux produits ayant l'étiquette correspondante.
4. **Dans chaque campagne, créez 2 à 4 asset groups** par univers client, avec des visuels dédiés.
5. **Excluez les produits non rentables** à ce niveau de coût par clic, plutôt que de les laisser tirer le ROAS vers le bas.
6. **Revoyez après quatre à six semaines**, sans toucher à tout en même temps.

Le groupe de fiches (listing group) est ce qui relie l'asset group au catalogue. Selon l'aide Google Ads, un asset group peut en contenir jusqu'à 1 000, mais Google rappelle qu'un grand nombre n'est pas une bonne pratique et recommande de passer par des étiquettes personnalisées.

## Que lire dans les résultats pour juger vos asset groups ?

Jugez-les sur la contribution à la rentabilité, pas sur le « Ad Strength » seul. Trois repères :

- **Les combinaisons d'assets** (onglet Combinaisons du rapport d'asset group) montrent quelles associations de créations ressortent.
- **La part de chaque asset group dans la dépense et la valeur de conversion**, à comparer à son poids dans votre chiffre d'affaires.
- **Le rapport Insights** de la campagne, pour repérer des audiences ou des catégories de recherche qui ressortent : voir lire le rapport insights de Performance Max.

Ne supprimez pas un asset group après quelques jours de faible dépense. Laissez-lui le temps d'apprendre, puis jugez sur au moins un cycle d'achat complet.

## Et le budget dans tout ça ?

Plus vous créez de campagnes, plus chacune a besoin de volume. Si votre budget mensuel est limité, deux campagnes bien alimentées valent mieux que quatre campagnes affamées. Pour le dimensionnement, consultez mon guide sur [le budget Google Ads d'un e-commerce](/blog/budget-google-ads-ecommerce), et pour l'architecture d'ensemble, [comment structurer vos campagnes Performance Max](/blog/structurer-performance-max-ecommerce).

Pour que nous construisions ensemble ce découpage à partir de vos marges réelles, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Combien d'asset groups faut-il par campagne Performance Max ?

Pour un e-commerce, 2 à 5 en général, un par grand thème de produits. La limite technique est de 100, mais Google conseille peu de groupes larges, et chaque groupe supplémentaire dilue les données et demande des créations à maintenir.

### Peut-on fixer un ROAS cible différent par asset group ?

Non. La stratégie d'enchères et l'objectif de ROAS se règlent au niveau de la campagne. Pour des exigences de rentabilité différentes, il faut des campagnes distinctes, ou passer par une valeur de conversion qui intègre la marge.

### Faut-il créer un asset group par produit ?

Non, sauf si le produit est une locomotive qui mérite ses propres visuels. Pour un catalogue, regroupez par famille et laissez les groupes de fiches et le flux faire le travail de ciblage produit.

### Que faire des produits à très faible marge ?

Soit une campagne dédiée avec un ROAS cible élevé, soit une exclusion pure et simple du catalogue publicitaire. Un produit qui ne peut pas atteindre son ROAS d'équilibre ne devrait pas consommer de budget.

## À lire aussi

- [Étiquettes personnalisées Merchant Center](/blog/etiquettes-personnalisees-merchant-center) pour marquer vos produits par niveau de marge.
- [Valeur de conversion basée sur la marge](/blog/valeur-de-conversion-basee-sur-la-marge) pour piloter Google Ads au profit.
- [Rapport insights Performance Max](/blog/rapport-insights-performance-max) pour lire ce que vos asset groups produisent.
- Pour choisir le bon type de campagne : [Demand Gen ou Performance Max : quand utiliser quoi](/blog/demand-gen-ou-performance-max)
