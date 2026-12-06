---
title: "MER et ROAS blended : la métrique qui évite de se tromper"
description: "Le MER (ROAS blended) divise votre chiffre d'affaires total par votre dépense pub totale : calcul, seuil de rentabilité et limites, avec un exemple chiffré."
date: 2027-01-04
categorie: "Stratégie"
---

Le MER (marketing efficiency ratio), aussi appelé ROAS blended, est le chiffre d'affaires total de la boutique divisé par la dépense publicitaire totale, tous canaux confondus. Il évite le piège classique : additionner les ROAS déclarés par Google et Meta, qui se disputent les mêmes ventes, et croire que l'on gagne plus d'argent qu'en réalité.

Je l'utilise comme garde-fou sur chaque compte. Il ne remplace pas le ROAS par plateforme, qui reste utile pour comparer des campagnes. Il le recoupe.

**En bref :**

- MER = chiffre d'affaires HT total ÷ dépense publicitaire totale.
- Il ne dépend d'aucune attribution : il part du back-office, pas des plateformes.
- Son seuil d'équilibre est 1 ÷ taux de marge. À 40 % de marge, il faut un MER supérieur à 2,5.
- Il dit si l'ensemble va bien, pas quelle campagne agir.

## Qu'est-ce que le MER, concrètement ?

Le MER répond à une seule question : pour 1 € dépensé en publicité, combien d'euros de chiffre d'affaires encaisse la boutique, toutes sources confondues ? Le numérateur vient de votre back-office (Shopify, WooCommerce…), le dénominateur additionne ce que vous avez payé à Google, Meta, ChatGPT Ads et aux autres.

Contrairement au ROAS d'une plateforme, il inclut les ventes que personne n'a revendiquées : trafic direct, e-mail, référencement naturel. C'est à la fois sa force (aucun biais d'attribution) et sa limite (il ne dit pas ce qui est incrémental). Pour ceux qui découvrent le ROAS, voyez d'abord [le calcul du ROAS cible à partir de la marge](/blog/calculer-roas-cible-rentabilite).

## Pourquoi la somme des ROAS plateformes ment

Chaque plateforme mesure avec sa propre fenêtre et sa propre méthode, et revendique la vente si son annonce a été vue ou cliquée avant l'achat. Un même client peut donc apparaître à la fois chez Google et chez Meta. J'explique le mécanisme dans [pourquoi chaque plateforme s'attribue la même vente](/blog/attribution-chaque-plateforme-meme-vente), et les écarts avec GA4 dans [ROAS Meta vs GA4](/blog/roas-meta-vs-ga4-ecarts).

Le résultat : la somme des ventes déclarées dépasse souvent le chiffre d'affaires réel. Le MER, calculé sur le CA du back-office, ne peut pas dépasser la réalité.

## Exemple chiffré : une boutique de décoration (fictive)

Exemple : une boutique de décoration imaginaire, un mois donné. Les chiffres sont inventés.

| Source | Dépense | Ventes déclarées | ROAS déclaré |
|---|---|---|---|
| Google Ads | 6 000 € | 30 000 € | 5,0 |
| Meta Ads | 4 000 € | 20 000 € | 5,0 |
| **Total plateformes** | **10 000 €** | **50 000 €** | **5,0** |
| Chiffre d'affaires réel (back-office, HT) | | **38 000 €** | |
| **MER** | | 38 000 ÷ 10 000 = | **3,8** |

Les plateformes revendiquent 50 000 € de ventes, mais la boutique n'en a encaissé que 38 000 €. Le ROAS « apparent » de 5,0 est donc surévalué par rapport au MER de 3,8, car 12 000 € de ventes sont comptés par les deux plateformes.

Avec une marge de 40 %, le seuil d'équilibre est 1 ÷ 0,40 = 2,5. À 3,8, la boutique dégage une marge après publicité de 38 000 × 0,40 − 10 000 = 5 200 €. Sans le MER, elle aurait calculé à partir de 50 000 € et cru gagner 10 000 €.

## Comment fixer un MER cible

Le MER cible vient de votre marge, pas d'un benchmark. La formule :

**MER d'équilibre = 1 ÷ taux de marge** (marge brute après coût des produits, de la livraison et des frais de paiement).

| Taux de marge | MER d'équilibre |
|---|---|
| 25 % | 4,0 |
| 40 % | 2,5 |
| 50 % | 2,0 |

Je vise toujours au-dessus de l'équilibre, car la publicité n'est pas la seule charge de l'entreprise. Combien au-dessus dépend de vos charges fixes et de votre objectif de croissance. Si vous êtes au point d'équilibre au MER, vous ne gagnez rien après les coûts de structure.

Il n'existe pas de « bon MER » universel, et je me méfie des chiffres moyens qui circulent sans source : le bon MER est celui qui dépasse votre seuil d'équilibre avec la marge dont vous avez besoin. Ce point rejoint la question [du budget Google Ads adapté à votre e-commerce](/blog/budget-google-ads-ecommerce).

## Comment l'utiliser pour piloter

Voici ma méthode en quatre étapes.

1. **Calculez-le chaque semaine** et sur 28 jours glissants, pour lisser les décalages entre clic et achat.
2. **Notez les changements** : budget, nouvelle campagne, promotion, jour férié.
3. **Comparez deux semaines** : si vous augmentez le budget de 20 % et que le MER baisse nettement, vous êtes au-delà du rendement acceptable. S'il tient, vous pouvez continuer.
4. **Croisez avec les ROAS plateformes** : si le MER est stable mais qu'un ROAS grimpe, la plateforme récupère des ventes qui existaient déjà.

Le MER fait partie des 10 KPI du tableau de bord e-commerce, aux côtés de la marge après pub et du CAC. Et pour répartir l'enveloppe entre canaux à partir de ces lectures, voir les 3 scénarios de répartition de budget.

## Les limites du MER

Un indicateur sans limites n'existe pas. Celles du MER :

- **Il ne dit pas quel canal fonctionne.** Un MER correct peut cacher une campagne qui détruit de la valeur et une autre qui sauve le tout.
- **Il ne distingue pas nouveaux et anciens clients.** Une grosse campagne e-mail ou une promotion peuvent le gonfler sans lien avec la publicité.
- **Il bouge avec la saisonnalité et les soldes**, indépendamment de vos réglages.
- **Il n'est pas incrémental.** Pour savoir si une campagne apporte des ventes en plus, il faut un test, voir [l'incrémentalité sur Google Ads](/blog/incrementalite-google-ads).

Mon avis : le MER est le meilleur indicateur unique pour un e-commerçant, parce qu'il est impossible à tricher, mais il ne suffit jamais seul. Si vous voulez le mettre en place sur votre boutique et fixer un seuil à partir de vos marges, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Le MER et le ROAS blended sont-ils la même chose ?

Oui, dans l'usage courant : les deux désignent le chiffre d'affaires total divisé par la dépense publicitaire totale. « MER » est le terme le plus répandu, « ROAS blended » (ROAS mixte) le plus parlant pour ceux qui connaissent déjà le ROAS.

### Faut-il calculer le MER avec ou sans taxes ?

Hors taxes, et idéalement net des retours et remboursements. Comparez toujours des chiffres HT à des dépenses publicitaires HT pour éviter de fausser le seuil d'équilibre.

### Quel MER viser ?

Au minimum, le seuil d'équilibre calculé avec votre marge (1 ÷ taux de marge), puis davantage selon vos charges et vos ambitions. Il n'existe pas de chiffre universel fiable, donc méfiez-vous des valeurs « idéales » sans source.

### Comment suivre le MER d'un nouveau canal comme ChatGPT Ads ?

Ajoutez sa dépense au dénominateur et observez le MER global avant et pendant le test, en gardant le reste stable. Il n'existe pas encore de données publiques fiables sur ce canal : le MER est justement utile parce qu'il ne dépend pas de son attribution.

## À lire aussi

- [Les 10 KPI à suivre pour piloter ses publicités e-commerce](/blog/kpi-publicites-ecommerce-tableau-de-bord) : le tableau de bord qui intègre le MER.
- [Répartir son budget entre Google, Meta et ChatGPT Ads](/blog/repartir-budget-google-meta-chatgpt-ads) : comment utiliser le MER pour arbitrer.
- [Meta Ads pas rentable : les 7 causes](/blog/meta-ads-pas-rentable-causes) : quand le MER est trop bas, ce qu'il faut vérifier côté Meta.
