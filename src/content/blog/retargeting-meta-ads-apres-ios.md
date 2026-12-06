---
title: "Retargeting Meta : que reste-t-il de l'ère pré-iOS 14 ?"
description: "Le retargeting Meta fonctionne encore après iOS 14, mais autrement. Audiences, catalogue, durées, mesure : ce qui marche et ce qui ne vaut plus la peine."
date: 2027-02-22
categorie: "Meta Ads"
---

Le retargeting Meta fonctionne encore, mais il ne ressemble plus à celui d'avant 2021. Depuis qu'Apple a introduit la demande de consentement au suivi (App Tracking Transparency) avec iOS 14.5, Meta voit moins de visiteurs, attribue moins d'achats et estime davantage. Résultat : les audiences de reciblage sont plus petites et leur ROAS affiché est moins fiable. Ma position : gardez le retargeting, mais en rôle secondaire et sur des audiences simples.

**En bref :**
- Le retargeting reste utile pour les produits à décision longue, les paniers abandonnés et les catalogues larges.
- Les audiences se réduisent et la mesure perd en précision : un ROAS de retargeting très élevé est suspect.
- Le reciblage ne remplace pas la prospection : il récolte ce que celle-ci a semé.
- Testez l'apport réel (incrémentalité), pas seulement le ROAS affiché.

## Qu'est-ce qui a changé depuis iOS 14 ?

Le changement principal est un manque de visibilité. Quand un utilisateur d'iPhone refuse le suivi entre applications, Meta perd une partie du lien entre une visite sur votre site et son profil. Les audiences personnalisées issues de votre pixel contiennent moins de personnes, et les conversions remontent plus tard ou pas du tout.

Meta a répondu par des estimations statistiques et par l'API Conversions, qui envoie vos données depuis votre serveur. Si ce n'est pas en place, commencez par [le pixel Meta et l'API Conversions](/blog/pixel-meta-api-conversions-ecommerce). Sur la structure à adopter dans son ensemble, voyez [la structure de compte Meta Ads](/blog/structure-compte-meta-ads-ecommerce).

À cela s'ajoute le consentement cookies exigé en France, qui réduit aussi le nombre de visiteurs que le pixel peut voir : voir le guide sur le consentement RGPD de Meta Ads, côté configuration.

## Le retargeting vaut-il encore la peine en e-commerce ?

Oui, pour trois cas précis, et moins pour le reste.

| Situation | Retargeting utile ? | Pourquoi |
|---|---|---|
| Panier moyen élevé, décision réfléchie | Oui | Le visiteur revient plusieurs fois avant d'acheter |
| Catalogue large (plusieurs dizaines de produits) | Oui, en annonces dynamiques | Montrer le produit vu rappelle le besoin |
| Panier abandonné | Oui | Intention d'achat déjà forte |
| Petit panier d'achat impulsif | Peu | Le visiteur achète ou non dans la session |
| Très petit trafic (audience trop petite) | Non | Meta ne peut pas diffuser correctement |

Les annonces dynamiques demandent un catalogue propre : voir [la configuration du catalogue Meta](/blog/catalogue-meta-annonces-dynamiques).

## Quelles audiences de retargeting garder ?

Gardez-en peu, avec des durées courtes. Mon réglage par défaut pour une boutique qui démarre :

1. **Visiteurs du site sur 30 jours**, sans les acheteurs.
2. **Paniers abandonnés sur 7 jours**, annonce dédiée.
3. **Acheteurs**, en exclusion de la prospection et, selon le produit, en campagne de rachat.

Au-delà, les audiences se chevauchent, se concurrencent et se vident. Beaucoup d'annonceurs combinent désormais le reciblage avec une prospection en audience large, voir l'article sur les audiences Meta cité plus bas.

## Comment articuler prospection et retargeting ?

La prospection alimente le retargeting : sans nouveaux visiteurs, vos audiences de reciblage se tarissent. Le piège classique est de couper la prospection parce que « le retargeting a le meilleur ROAS ». Quelques semaines plus tard, le réservoir est vide et les ventes baissent.

Mon organisation pour une boutique qui démarre : une campagne de prospection en audience large, qui reçoit l'essentiel du budget, et une petite campagne de reciblage qui reprend les visiteurs et les paniers abandonnés. Les acheteurs sont exclus de l'une et de l'autre pour ne pas payer pour des clients déjà conquis. Les audiences de prospection sont détaillées dans [Audiences Meta en 2026 : broad, lookalike ou intérêts](/blog/audiences-meta-ads-2026).

## Pourquoi le ROAS du retargeting est-il trompeur ?

Un ROAS de retargeting très élevé signifie souvent que Meta s'attribue des achats qui auraient eu lieu de toute façon. Les personnes reciblées sont par définition proches de l'achat : beaucoup reviendraient seules.

Exemple fictif : boutique de décoration, 600 € de dépense en retargeting sur le mois, 4 800 € de chiffre d'affaires attribué par Meta. ROAS affiché : 8.

Supposons, pour l'illustration, qu'un test de groupe témoin montre que 6 acheteurs sur 10 auraient acheté sans publicité. Le chiffre d'affaires réellement apporté tombe à 4 800 × 0,4 = 1 920 €, soit un ROAS incrémental de **3,2**. Toujours positif, mais très loin de 8. Ce raisonnement est expliqué côté Google dans l'article sur l'incrémentalité listé en fin de page : il s'applique tel quel à Meta.

## Comment tester l'apport réel du retargeting ?

Le plus simple est de couper le retargeting pendant une période définie et de comparer les ventes totales de la boutique, pas celles que Meta affiche. Vous pouvez aussi utiliser les outils d'étude d'incrémentalité de Meta, quand votre budget le permet.

Un protocole prudent :

1. Notez les ventes totales sur quatre semaines avec retargeting.
2. Réduisez ou coupez le retargeting sur quatre semaines, sans autre changement majeur.
3. Comparez ventes totales et marge, pas ROAS.

Ce n'est pas un test scientifique (la saisonnalité joue), mais assez pour identifier un retargeting inutile. Pour décider ensuite où mettre votre budget, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Le retargeting Meta est-il mort depuis iOS 14 ?
Non. Il est moins précis et touche des audiences plus petites, mais il reste utile pour les paniers abandonnés et les décisions longues. Il ne doit plus porter la majorité de votre budget.

### Quelle part de budget consacrer au retargeting ?
Il n'existe pas de règle fiable universelle. Sur les comptes que je gère, je le limite à une part minoritaire du budget Meta et je la réduis si le test d'incrémentalité est décevant.

### Faut-il encore installer le pixel Meta ?
Oui, accompagné de l'API Conversions. Le pixel seul voit moins de conversions qu'avant, et le consentement cookies en réduit encore la portée en France.

### Les annonces dynamiques fonctionnent-elles toujours ?
Oui, si votre catalogue est propre et que les événements (vue produit, ajout au panier, achat) remontent correctement. Sans cela, Meta ne sait pas quoi montrer.

## À lire aussi

- [Incrémentalité : savoir si la pub apporte de vraies ventes](/blog/incrementalite-google-ads) : la méthode, côté Google, transposable à Meta.
- [Meta Ads pas rentable : les 7 causes](/blog/meta-ads-pas-rentable-causes) : vérifier si le retargeting est le vrai problème.
- [Attribution : pourquoi chaque plateforme s'attribue la même vente](/blog/attribution-chaque-plateforme-meme-vente) : comprendre pourquoi le reciblage paraît si rentable.
- [ROAS cible et rentabilité](/blog/calculer-roas-cible-rentabilite) : comparer un ROAS à votre marge.
