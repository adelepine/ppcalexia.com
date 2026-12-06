---
title: "Les 10 KPI à suivre pour piloter ses publicités e-commerce"
description: "ROAS, MER, CPA, marge après pub, CAC : les 10 KPI e-commerce à suivre pour piloter Google, Meta et ChatGPT Ads, avec un tableau de bord type à copier."
date: 2026-12-21
categorie: "Stratégie"
---

Pour piloter vos publicités e-commerce, 10 indicateurs suffisent : 4 pour savoir si vous gagnez de l'argent (chiffre d'affaires, dépense publicitaire, MER, marge après pub), 3 pour comprendre pourquoi (coût par commande, panier moyen, taux de conversion) et 3 pour piloter chaque plateforme (ROAS, CPC et part de nouveaux clients). Tout le reste est du bruit tant que ces dix-là ne sont pas lus chaque semaine.

Sur les comptes que je gère, je vois souvent des tableaux de bord de 40 colonnes qui n'indiquent pas si l'entreprise gagne de l'argent. Cet article vous donne le tableau de bord que je recommande, avec la formule et le rôle de chaque KPI.

**En bref :**

- Un bon tableau de bord part du chiffre d'affaires et de la marge réels (voir [le ROAS cible](/blog/calculer-roas-cible-rentabilite)), pas des chiffres des plateformes.
- Le [MER](/blog/mer-roas-blended) (chiffre d'affaires total divisé par la dépense pub totale) est le garde-fou entre plateformes.
- Chaque KPI doit répondre à une décision : couper, maintenir ou augmenter.
- Un KPI sans seuil écrit à l'avance ne sert à rien.

## Pourquoi seulement 10 KPI ?

Un KPI utile déclenche une décision, sinon c'est de la décoration. Dix indicateurs se lisent en un quart d'heure, ce qui permet de tenir un rythme hebdomadaire. Au-delà, on survole.

Mon principe : un KPI de résultat (est-ce que ça rapporte ?), un KPI de diagnostic (pourquoi ?), et un KPI de pilotage (que fait-on lundi ?). Les trois niveaux sont dans le tableau ci-dessous.

## Les 10 KPI, leur formule et la décision qu'ils servent

| N° | KPI | Formule | Décision |
|---|---|---|---|
| 1 | **Chiffre d'affaires HT** | Source : back-office (Shopify, WooCommerce…) | Point de départ, jamais la plateforme pub |
| 2 | **Dépense publicitaire totale** | Google + Meta + autres canaux | Contrôle du budget |
| 3 | **MER** | CA HT total ÷ dépense pub totale | Est-ce que l'ensemble est sain ? |
| 4 | **Marge après publicité** | CA HT × taux de marge − dépense pub | Gagne-t-on de l'argent ? |
| 5 | **Coût par commande (CPA)** | Dépense pub ÷ nombre de commandes | Compare à la marge par commande |
| 6 | **Panier moyen** | CA HT ÷ commandes | Levier : offres, bundles, seuil de livraison |
| 7 | **Taux de conversion** | Commandes ÷ sessions | Problème de trafic ou de site ? |
| 8 | **ROAS par plateforme** | Valeur déclarée ÷ dépense, par canal | Qui reçoit plus ou moins de budget ? |
| 9 | **CPC (et CTR)** | Dépense ÷ clics ; clics ÷ impressions | Diagnostic : annonce, concurrence |
| 10 | **Part de nouveaux clients et CAC** | Nouveaux clients ÷ clients ; dépense ÷ nouveaux | Acquisition ou simple récupération ? |

Précisions : utilisez le chiffre d'affaires HT (hors taxes), idéalement net des retours. Pour la marge, partez de votre marge brute après coût des produits et de la livraison, comme pour le ROAS cible.

## Exemple chiffré : un mois d'une boutique de décoration (fictive)

Exemple : une boutique de décoration imaginaire, sur un mois. Les chiffres sont inventés pour l'illustration.

| KPI | Valeur du mois |
|---|---|
| Chiffre d'affaires HT | 60 000 € |
| Dépense pub (Google 7 000 + Meta 5 000) | 12 000 € |
| MER | 60 000 ÷ 12 000 = **5,0** |
| Commandes | 600 |
| Panier moyen | 60 000 ÷ 600 = **100 €** |
| Coût par commande | 12 000 ÷ 600 = **20 €** |
| Sessions | 20 000 |
| Taux de conversion | 600 ÷ 20 000 = **3 %** |
| Marge brute (40 %) | 24 000 € |
| **Marge après pub** | 24 000 − 12 000 = **12 000 €** |
| Nouveaux clients | 360 (60 % des commandes) |
| CAC | 12 000 ÷ 360 = **environ 33 €** |

Lecture : avec 40 % de marge, la boutique est rentable tant que son MER dépasse 2,5 (1 ÷ 0,40). À 5,0 elle a de la marge, mais le CAC de 33 € pour une commande à 40 € de marge brute (100 € × 40 %) signifie que l'acquisition d'un nouveau client ne se rembourse qu'avec une deuxième commande. C'est le genre de lecture que le ROAS seul ne donne pas.

## Comment lire les KPI ensemble

Un KPI isolé trompe. Voici trois lectures croisées que j'utilise.

1. **MER stable mais ROAS plateforme en hausse** : une plateforme s'attribue des ventes qui existaient déjà. Voir [pourquoi chaque plateforme s'attribue la même vente](/blog/attribution-chaque-plateforme-meme-vente).
2. **CPA en hausse, panier et conversion stables** : la pression vient du CPC. Regardez l'annonce, la concurrence, le ciblage.
3. **CPA stable, taux de conversion en baisse** : problème de site ou de produit, pas de publicité.

Si votre ROAS Meta ne colle pas avec votre mesure GA4, ce n'est pas un bug : l'explication est dans [ROAS Meta vs GA4](/blog/roas-meta-vs-ga4-ecarts). Et côté mesure Google, [le tracking GA4 et Consent Mode](/blog/tracking-google-ads-ga4-consent-mode) conditionne la fiabilité de tout votre tableau de bord.

## Fréquence : quoi regarder, et quand

- **Chaque semaine** : MER, dépense, CPA, marge après pub. Quinze minutes, toujours le même jour.
- **Chaque mois** : panier moyen, taux de conversion, ROAS par plateforme, CAC. C'est le moment des arbitrages budget, voir l'article sur la répartition entre Google, Meta et ChatGPT Ads.
- **Chaque trimestre** : audit complet de la structure. Le point de départ côté Google est un audit Google Ads en 15 points.

Pour ChatGPT Ads, canal où il n'existe pas encore de données publiques fiables en France, appliquez les mêmes KPI avec un suivi UTM dans GA4, et jugez-le d'abord sur le coût par commande et la marge après pub. Si vous voulez construire ce tableau de bord sur votre boutique, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Quel est le KPI le plus important en e-commerce ?

La marge après publicité, parce qu'elle dit si vous gagnez de l'argent. Le ROAS et le MER ne sont que des ratios : ils n'ont de sens que comparés à votre marge.

### Quelle est la différence entre ROAS et MER ?

Le ROAS se calcule par plateforme, avec la valeur de conversions que la plateforme déclare. Le MER se calcule sur l'ensemble : chiffre d'affaires total divisé par la dépense publicitaire totale. Le MER ne dépend d'aucune attribution.

### Faut-il suivre le ROAS déclaré par chaque plateforme ?

Oui, comme indicateur de tendance et de comparaison entre campagnes, mais pas comme vérité. Chaque plateforme a sa fenêtre et sa méthode d'attribution, donc les sommes dépassent souvent le chiffre d'affaires réel.

### Combien de temps pour mettre en place ce tableau de bord ?

Un tableur suffit pour démarrer : une demi-journée pour poser les formules et brancher les exports. Automatiser vient ensuite, quand les décisions sont stabilisées.

## À lire aussi

- [Répartir son budget entre Google, Meta et ChatGPT Ads](/blog/repartir-budget-google-meta-chatgpt-ads) : utiliser ces KPI pour arbitrer entre canaux.
- [Quel budget Google Ads pour un e-commerce](/blog/budget-google-ads-ecommerce) : dimensionner l'enveloppe avant de la piloter.
- [Google Ads pas rentable : les 7 causes](/blog/google-ads-pas-rentable-causes) : quand les KPI sont au rouge, par où commencer.
