---
title: "ROAS Meta vs GA4 : pourquoi les chiffres ne concordent jamais"
description: "ROAS Meta plus élevé que GA4 ? Les 6 causes de l'écart (fenêtres d'attribution, view-through, consentement) et comment décider quel chiffre croire."
date: 2026-12-23
categorie: "Meta Ads"
---

Le ROAS affiché par Meta est presque toujours plus élevé que celui de GA4, et ce n'est pas un bug. Les deux outils ne comptent pas la même chose : Meta s'attribue une vente dès qu'une personne a vu ou cliqué sur une annonce, GA4 l'attribue selon son propre modèle et seulement aux visites qu'il a pu mesurer. Mon conseil : ne cherchez pas à les réconcilier à l'euro près, utilisez-les comme deux angles et tranchez avec les ventes réelles de votre boutique.

**En bref :**
- Meta compte les conversions après clic ET après simple vue, GA4 raisonne par visite et par canal.
- Les fenêtres, le modèle d'attribution et le consentement cookies expliquent l'essentiel de l'écart.
- La référence finale, ce sont les commandes et la marge de votre back-office.
- Pour piloter, regardez l'évolution dans le temps plutôt que l'écart absolu.

Le même mécanisme existe entre toutes les plateformes : il est détaillé dans l'article sur [pourquoi chaque plateforme s'attribue la même vente](/blog/attribution-chaque-plateforme-meme-vente). Côté installation, la qualité du signal dépend du [pixel Meta et de l'API Conversions](/blog/pixel-meta-api-conversions-ecommerce).

## Pourquoi Meta et GA4 donnent-ils deux ROAS différents ?

Parce qu'ils répondent à deux questions différentes. Meta répond à « quelles ventes ont été touchées par mes annonces ? » et GA4 à « de quelle source est venue la visite qui a acheté ? ». Six différences expliquent la plupart des écarts :

| Cause | Côté Meta | Côté GA4 |
|---|---|---|
| Fenêtre d'attribution | 7 jours après clic, 1 jour après vue par défaut | Modèle propre à GA4, basé sur les visites mesurées |
| Vue sans clic (view-through) | Comptée | Non comptée |
| Modèle | Attribue à Meta si une annonce a été vue/cliquée | Répartit entre canaux selon son modèle |
| Consentement | Mesure partielle, estimations | Mesure partielle, modélisation possible |
| Navigateurs/bloqueurs | Pixel + API Conversions limitent la perte | Dépend du suivi navigateur |
| Appareils | Utilisateurs connectés reliés entre appareils | Appareils souvent mal reliés |

## Quelle fenêtre d'attribution utilise Meta ?

Par défaut, Meta attribue un achat à une annonce si la personne a cliqué dans les 7 jours ou l'a vue dans le jour précédent. Début 2026, Meta a retiré les fenêtres de vue de 7 et 28 jours, selon [Dataslayer](https://www.dataslayer.ai/blog/meta-ads-attribution-window-removed-january-2026). Vérifiez toujours le réglage de votre compte (colonne « Paramètre d'attribution » dans les rapports), car il change selon l'ensemble de publicités.

## Que compte GA4, et que ne compte-t-il pas ?

GA4 ne voit que ce qui passe par une visite de votre site avec ses balises actives. Une personne qui voit une annonce Instagram sur mobile et achète le lendemain sur ordinateur via une recherche de votre marque sera attribuée à la recherche. Meta, lui, s'attribue la vente. Les deux ont leur logique.

Autre piège : la qualité des UTM. Si vos liens Meta n'ont pas de paramètres cohérents, GA4 classe une partie du trafic en « direct » ou « social non attribué ». Un contrôle de vos paramètres vaut dix heures de débat sur les chiffres. L'articulation avec Google est décrite dans [Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode).

## Comment réduire l'écart sans le supprimer ?

Quelques réglages le rapprochent sans jamais l'annuler. Utilisez des paramètres UTM cohérents sur tous vos liens Meta. Installez l'API Conversions en plus du pixel. Vérifiez que l'événement d'achat se déclenche une seule fois (les doublons gonflent Meta). Et comparez des périodes identiques, en tenant compte des délais de remontée des conversions : les achats des derniers jours apparaissent parfois tardivement.

Un dernier point : si vous changez la fenêtre d'attribution de Meta, notez la date. Sans cela, une baisse de ROAS d'un mois sur l'autre peut venir du réglage et non d'une dégradation réelle.

## Quel chiffre croire pour piloter ?

Aucun des deux seul. Ma méthode pour piloter est la suivante :

1. Prenez les **ventes réelles et la marge** de votre boutique sur la période.
2. Divisez par la **dépense publicitaire totale** (toutes plateformes) : c'est un ROAS global, appelé MER ou ROAS blended. Voir [MER et ROAS blended](/blog/mer-roas-blended).
3. Utilisez le ROAS Meta pour comparer vos campagnes **entre elles**, pas à un autre outil.
4. Utilisez GA4 pour le comportement du site et les canaux de façon générale.
5. Vérifiez que l'écart Meta/GA4 reste stable dans le temps. S'il explose, cherchez un problème de tracking.

## Exemple : un même mois, trois chiffres

Exemple fictif : boutique de décoration, 2 500 € dépensés sur Meta en un mois.

| Source | Achats attribués à Meta | CA | ROAS |
|---|---|---|---|
| Meta Ads Manager | 100 | 8 000 € | 3,2 |
| GA4 (canal payant social) | 45 | 3 600 € | 1,44 |
| Boutique (estimation interne) | environ 70 | 5 600 € | 2,24 |

La vérité se situe en général entre les deux. Si votre ROAS de rentabilité est de 2,0 (voir [calculer son ROAS cible](/blog/calculer-roas-cible-rentabilite)), vous êtes rentable avec le chiffre du milieu, pas avec celui de GA4 ni forcément avec celui de Meta. D'où l'intérêt de fixer un coefficient d'ajustement que vous suivez dans le temps, par exemple « le ROAS Meta divisé par 1,4 donne mon estimation prudente ».

Si vous voulez mettre ce raisonnement en place sur votre boutique, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Pourquoi GA4 affiche moins de ventes que Meta ?
Parce que GA4 ne compte que les visites mesurées et les attribue selon son propre modèle, alors que Meta compte aussi les ventes après simple vue d'une annonce. Le consentement cookies réduit aussi ce que GA4 peut voir.

### Un écart de 30 ou 50 % est-il normal ?
Il n'existe pas de seuil officiel. Ce qui compte est la stabilité de l'écart. S'il change brutalement d'un mois à l'autre, vérifiez le tracking avant d'accuser la campagne.

### Faut-il passer Meta en attribution 7 jours clic seulement ?
Cela rapproche Meta de GA4 en supprimant la vue, mais cela ne rend pas les deux chiffres identiques. C'est un choix de lecture, pas une correction de vérité. Gardez le même réglage dans la durée pour comparer.

### Comment savoir si Meta m'apporte de vraies ventes ?
Les tests d'incrémentalité (couper une campagne, ou groupe témoin) répondent mieux que n'importe quel tableau de bord. Comparez les ventes totales de la boutique avant/après.

## À lire aussi

- [Meta Ads pas rentable : les 7 causes](/blog/meta-ads-pas-rentable-causes) : vérifier la mesure fait partie du diagnostic.
- [Les 10 KPI à suivre pour piloter ses publicités](/blog/kpi-publicites-ecommerce-tableau-de-bord) : un tableau de bord de référence.
- [Meta Ads et consentement RGPD](/blog/meta-ads-consentement-rgpd) : l'effet du consentement sur vos chiffres.
