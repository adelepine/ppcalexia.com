---
title: "Pixel Meta + API Conversions : bien mesurer ses ventes en e-commerce"
description: "Pixel Meta seul ou avec l'API Conversions ? Comment les combiner, dédupliquer les achats avec l'event_id et vérifier que Meta compte vos ventes une seule fois."
date: 2026-12-14
categorie: "Meta Ads"
---

Le pixel Meta seul rate une partie de vos ventes : bloqueurs de publicités, restrictions des navigateurs et refus de cookies l'empêchent de se déclencher. L'API Conversions (CAPI) envoie ces mêmes ventes depuis votre serveur. La bonne configuration en e-commerce combine les deux, avec une **déduplication** pour que chaque achat ne soit compté qu'une seule fois.

C'est la première chose que je vérifie dans un compte, avant même de regarder les créations : un algorithme qui apprend de mauvaises données optimise dans le mauvais sens. Si vous n'avez pas encore structuré vos campagnes, voir [la structure de compte Meta Ads](/blog/structure-compte-meta-ads-ecommerce). Pour comprendre pourquoi vos chiffres divergent ensuite entre Meta et GA4, voir [ROAS Meta vs GA4](/blog/roas-meta-vs-ga4-ecarts).

**En bref :**
- Le pixel (navigateur) et l'API Conversions (serveur) se complètent, ils ne se remplacent pas.
- Pour un même achat envoyé par les deux, le nom de l'événement et un `event_id` identique permettent à Meta de ne le compter qu'une fois.
- Sur Shopify, WooCommerce ou PrestaShop, une intégration partenaire gère souvent ces paramètres à votre place.
- Le consentement reste obligatoire en France, côté pixel comme côté serveur.

## Quelle différence entre le pixel Meta et l'API Conversions ?

Le pixel est un bout de code qui s'exécute dans le navigateur du visiteur. L'API Conversions envoie les événements depuis votre serveur ou votre plateforme, directement à Meta. Selon l'[aide de Meta](https://eventsmanager.facebook.com/business/help/823677331451951), le pixel dépend des données du navigateur, qui peuvent être bloquées ou perdues, alors que l'API est plus résistante à ces limites.

| | Pixel Meta | API Conversions |
|---|---|---|
| Où ça s'exécute | Navigateur du visiteur | Serveur ou plateforme e-commerce |
| Sensible aux bloqueurs | Oui | Beaucoup moins |
| Dépend du consentement | Oui | Oui, la donnée reste personnelle |
| Mise en place | Simple (code ou plateforme) | Plus technique, ou via intégration partenaire |

Mon avis : en 2026, un compte e-commerce qui dépense régulièrement sur Meta sans API Conversions travaille avec une vue incomplète de ses ventes.

## Pourquoi faut-il dédupliquer les événements ?

Parce que si le pixel et l'API envoient tous les deux l'achat, Meta le compterait deux fois sans règle pour les rapprocher. Résultat : un ROAS gonflé, et un algorithme qui apprend sur des conversions fictives.

La documentation de Meta pour développeurs indique que pour dédupliquer, l'événement du pixel et celui du serveur doivent porter **le même nom d'événement** (par exemple `Purchase`) et **le même identifiant** (`eventID` côté navigateur, `event_id` côté serveur). Si Meta reçoit les deux dans une fenêtre de 48 heures vers le même pixel, il écarte le doublon envoyé en second.

Deux précisions utiles :

- si vous envoyez des événements **différents** par chaque canal (par exemple `AddToCart` par le pixel et `Purchase` par le serveur), la déduplication n'est pas nécessaire ;
- chaque achat doit avoir son propre `event_id`, qui ne doit pas être réutilisé pour une autre commande. Le numéro de commande est un bon candidat.

## Comment l'installer sur Shopify, WooCommerce ou PrestaShop ?

Le plus fiable est d'utiliser l'intégration partenaire de votre plateforme, qui configure pixel, API et déduplication ensemble. Meta précise que beaucoup de plateformes e-commerce gèrent automatiquement les paramètres de déduplication, alors qu'en configuration manuelle il faut les ajouter soi-même.

Si vous passez par une configuration manuelle, le chemin habituel dans le **gestionnaire d'événements** (Events Manager) est de sélectionner votre pixel, puis d'ouvrir les paramètres et la section API Conversions pour générer un jeton d'accès. Les libellés changent d'une version à l'autre, donc suivez l'assistant affiché.

Checklist de mise en place :

1. **Choisissez votre méthode** : intégration partenaire (recommandé si disponible) ou configuration manuelle.
2. **Installez le pixel** avec les événements standard : `ViewContent`, `AddToCart`, `InitiateCheckout`, `Purchase`.
3. **Activez l'API Conversions** pour au minimum l'événement `Purchase`.
4. **Passez la valeur et la devise** (`value`, `currency`) dans chaque achat, avec le montant réel du panier.
5. **Envoyez un `event_id` identique** côté navigateur et côté serveur.
6. **Testez** avec l'outil de test des événements du gestionnaire d'événements.
7. **Branchez le consentement** (voir plus bas).
8. **Surveillez** la qualité de correspondance des événements, qui indique si Meta rattache les ventes aux bonnes personnes.

## Comment vérifier que tout fonctionne ?

Faites un achat test, puis regardez dans le gestionnaire d'événements si l'achat apparaît une fois, avec ses deux sources et sa valeur. L'outil de test des événements indique quels événements sont reçus, dédupliqués ou ignorés.

Les erreurs que je rencontre le plus souvent :

- `event_id` absent ou différent entre navigateur et serveur, donc achats comptés deux fois ;
- valeur manquante ou en TTC sur le pixel mais en HT sur l'API ;
- événement `Purchase` déclenché au rechargement de la page de confirmation ;
- délai important entre l'envoi navigateur et l'envoi serveur.

Un test simple de cohérence : comparez sur une semaine le nombre d'achats attribués à Meta avec les commandes réelles de votre back-office. En principe, Meta ne devrait pas dépasser le total de vos commandes.

## Exemple chiffré : une boutique de décoration

Boutique fictive, à titre d'illustration. Sur une semaine, le back-office enregistre 120 commandes, dont 45 viennent de clics Meta selon l'analyse des UTM.

- Avant : le pixel seul remonte 28 achats. Meta voit seulement une partie des ventes et optimise sur un signal pauvre.
- Après activation de l'API Conversions **sans** `event_id` : Meta affiche 70 achats. Les 25 achats en trop sont des doublons, le ROAS est gonflé.
- Après correction de la déduplication : Meta affiche 41 achats, proche des 45 observés. L'écart restant est normal (attribution différente, voir [pourquoi chaque plateforme s'attribue la même vente](/blog/attribution-chaque-plateforme-meme-vente)).

Ces chiffres sont inventés pour l'exemple. Le principe vaut pour votre boutique : l'objectif n'est pas d'avoir le plus d'achats dans Meta, c'est d'avoir des achats **justes**.

## Et le consentement RGPD ?

L'API Conversions ne vous dispense pas de demander le consentement : vous envoyez toujours des données personnelles (email, téléphone, identifiants, hachés ou non) à un tiers. Votre bandeau de cookies doit conditionner le pixel, et vos envois serveur doivent respecter le choix de l'utilisateur. Le détail est dans Meta Ads et consentement RGPD.

Même logique côté Google : voir [Tracking e-commerce : Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode). Et si vous testez ChatGPT Ads, le principe pixel plus API serveur est repris dans [le tracking ChatGPT Ads](/blog/tracking-pixel-chatgpt-ads).

Si vous voulez que je vérifie votre configuration, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### L'API Conversions remplace-t-elle le pixel Meta ?
Non. Meta recommande de garder le pixel et d'ajouter l'API Conversions, avec déduplication. C'est la configuration qui évite de perdre des ventes sans les compter deux fois.

### Que se passe-t-il si je n'ai pas d'event_id ?
Selon l'aide de Meta, la déduplication peut aussi se faire avec le nom de l'événement et l'identifiant externe ou le cookie `fbp`, mais l'`event_id` est la méthode recommandée. Mon conseil : ne vous reposez pas sur le plan B.

### Dois-je envoyer tous les événements par l'API ?
Commencez par l'achat, puis ajoutez les événements du tunnel (ajout au panier, début de paiement). Ce sont eux qui nourrissent l'optimisation et le catalogue.

### L'API Conversions règle-t-elle les écarts avec GA4 ?
Non. Les écarts viennent surtout de modèles d'attribution différents. L'API améliore la qualité du signal envoyé à Meta, pas la comparaison avec GA4.

## À lire aussi

- [Advantage+ ventes : le guide pour e-commerçants](/blog/advantage-plus-shopping-guide) : la campagne qui dépend le plus de la qualité de ce signal.
- [Retargeting Meta après iOS 14](/blog/retargeting-meta-ads-apres-ios) : ce que la perte de signal a changé pour les audiences.
- [Meta Ads et consentement RGPD](/blog/meta-ads-consentement-rgpd) : la configuration légale à brancher sur ce tracking.
- Pour relier le catalogue à vos campagnes : [Catalogue Meta : configurer les annonces dynamiques produit](/blog/catalogue-meta-annonces-dynamiques)
