---
title: "Attribution : pourquoi chaque plateforme s'attribue la même vente"
description: "Google, Meta et GA4 revendiquent chacun la même commande. Pourquoi l'attribution gonfle vos résultats, et comment piloter malgré tout avec des chiffres fiables."
date: 2027-01-13
categorie: "Stratégie"
---

Quand un client achète, Google Ads, Meta Ads et GA4 peuvent chacun déclarer la vente comme la leur. Ce n'est pas de la triche : chaque outil applique sa propre règle d'attribution, et aucune n'est faite pour partager. Résultat, la somme des ventes « attribuées » dépasse souvent vos ventes réelles. Ma règle : traitez chaque plateforme comme un avocat qui plaide pour lui-même, et jugez sur les ventes de votre boutique.

**En bref :**
- Chaque plateforme voit seulement ses propres points de contact et se crédite la vente.
- Le chiffre d'affaires cumulé des plateformes dépasse presque toujours le chiffre d'affaires réel.
- Pilotez avec un indicateur global (le [MER](/blog/mer-roas-blended)) et utilisez chaque plateforme pour comparer ses campagnes entre elles.
- Les tests d'incrémentalité tranchent mieux que n'importe quel modèle.

## Comment une même vente est-elle comptée plusieurs fois ?

Un acheteur voit une annonce Instagram lundi, clique sur une annonce Google Shopping mercredi et achète jeudi. Meta compte la vente (annonce vue dans la fenêtre), Google Ads aussi (clic dans la fenêtre), et GA4 l'attribue à son propre canal. Trois outils, une commande, trois crédits.

Ce n'est pas une erreur de configuration : aucune plateforme ne voit ce que fait l'autre. Voir aussi le cas Meta/GA4 dans [ROAS Meta vs GA4](/blog/roas-meta-vs-ga4-ecarts).

## Quelles règles chaque outil applique-t-il ?

| Outil | Ce qu'il compte (principe) | Biais naturel |
|---|---|---|
| Meta Ads | Clic sur annonce (fenêtre de 7 jours par défaut) ou vue (1 jour par défaut) | Favorise Meta, compte la vue sans clic |
| Google Ads | Interactions avec ses annonces, selon le modèle choisi (souvent piloté par les données) | Favorise Google, surtout la marque |
| GA4 | Visites mesurées et canaux, selon son modèle | Dépend du consentement et des UTM |
| Votre boutique | Commandes réelles, sans attribution | Ne dit pas d'où elles viennent |

Les réglages exacts changent : par exemple, Meta a retiré début 2026 certaines fenêtres de vue longues (selon des sources spécialisées). Vérifiez toujours les paramètres de votre propre compte.

## Pourquoi la marque gonfle les résultats ?

La publicité sur votre propre marque capte des clients qui allaient acheter de toute façon, et en réclame le crédit. Un client qui a vu une annonce Meta puis cherche votre nom sur Google clique sur l'annonce de marque : Google se crédite la vente. C'est l'une des raisons pour lesquelles je sépare toujours la marque du reste, et c'est un biais de lecture à garder en tête.

## Exemple : 100 ventes, 160 attribuées

Exemple fictif : boutique de décoration, 100 commandes dans le mois, 8 000 € de chiffre d'affaires, 2 400 € de dépense publicitaire (Google 1 400 €, Meta 1 000 €).

| Source | Ventes revendiquées | CA revendiqué |
|---|---|---|
| Google Ads | 60 | 4 800 € |
| Meta Ads | 70 | 5 600 € |
| Somme | 130 | 10 400 € |
| Réalité boutique | 100 | 8 000 € |

La somme dépasse la réalité de 30 %. Pris à la lettre, le ROAS Google est de 3,43 et celui de Meta de 5,6. Le MER (chiffre d'affaires total ÷ dépense totale) est de 8 000 ÷ 2 400 = **3,33**. C'est ce dernier chiffre qui reflète votre économie. Pour le seuil à atteindre, voir [calculer son ROAS cible](/blog/calculer-roas-cible-rentabilite).

## Que faire des chiffres de chaque plateforme ?

Ne les jetez pas : utilisez-les pour ce pour quoi ils sont bons. Dans une plateforme, comparer deux campagnes ou deux créas avec la même règle d'attribution reste pertinent, car le biais s'applique de la même façon aux deux. Ce qui n'est pas pertinent, c'est de comparer le ROAS de Google au ROAS de Meta, ou de les additionner.

Un exemple concret : si votre campagne Meta A affiche un ROAS de 4 et la campagne B de 2, la A est probablement meilleure, même si le chiffre absolu est gonflé. En revanche, dire « Meta est meilleur que Google parce que 5,6 est supérieur à 3,43 » ne veut rien dire, puisque chacune mesure avec sa propre règle et ses propres fenêtres.

Autre réflexe utile : gardez un tableau mensuel à trois colonnes (dépense totale, chiffre d'affaires réel, marge). Il est aride, mais il ne ment pas, et il vous protège des discours enthousiastes des tableaux de bord de plateformes, des agences et parfois des consultants.

## Comment piloter malgré l'attribution biaisée ?

Appuyez-vous sur quatre repères :

1. **MER** (revenu total ÷ dépense totale) comme boussole globale.
2. **ROAS de plateforme** uniquement pour comparer des campagnes d'une même plateforme.
3. **Tests d'incrémentalité** (coupure ou groupe témoin) pour valider un canal. Voir [l'incrémentalité côté Google Ads](/blog/incrementalite-google-ads).
4. **Tracking propre**, avec consentement correct : voir [Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode).

Mon avis : si vous ne retenez qu'une métrique, retenez le MER, et regardez-le chaque semaine. Si vous voulez la mettre en place sur votre boutique, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Quelle plateforme croire quand elles se contredisent ?
Aucune seule. Utilisez les ventes réelles de votre boutique comme référence et comparez les plateformes entre elles avec un réglage constant.

### Un modèle d'attribution « data-driven » règle-t-il le problème ?
Il répartit mieux le crédit à l'intérieur d'une plateforme, mais ne voit pas les autres. Il n'élimine donc pas la double comptabilisation entre Google, Meta et le reste.

### Faut-il un outil d'attribution tiers ?
Pas au départ. Pour une PME, le MER et quelques tests d'incrémentalité suffisent largement. Un outil dédié se justifie quand vos budgets et la complexité des canaux le demandent.

### L'attribution est-elle plus difficile avec le RGPD ?
Oui. Le consentement réduit ce que chaque outil peut mesurer, ce qui accentue les écarts. Les plateformes utilisent de la modélisation pour compenser.

## À lire aussi

- [Les 10 KPI à suivre pour piloter ses publicités e-commerce](/blog/kpi-publicites-ecommerce-tableau-de-bord) : un tableau de bord type.
- [Répartir son budget entre Google, Meta et ChatGPT Ads](/blog/repartir-budget-google-meta-chatgpt-ads) : décider avec ces chiffres.
- [Quel budget Google Ads pour un e-commerce](/blog/budget-google-ads-ecommerce) : le cadrage budgétaire de départ.
