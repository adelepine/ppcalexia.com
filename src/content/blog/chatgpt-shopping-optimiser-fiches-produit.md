---
title: "Être recommandé par ChatGPT Shopping : optimiser ses fiches produit"
description: "ChatGPT Shopping n'est pas une publicité : comment OpenAI choisit les produits, ce qui est vérifié pour la France, et comment préparer fiches produit et flux."
date: 2027-01-27
categorie: "ChatGPT Ads"
---

ChatGPT Shopping n'est pas de la publicité : les produits affichés dans les réponses sont sélectionnés par ChatGPT lui-même, et on ne peut pas les acheter. On ne peut qu'améliorer les données et les pages qui les alimentent. Et à la date de rédaction (décembre 2026), OpenAI indique que Shopping est en ligne pour les utilisateurs aux États-Unis, sans calendrier public pour la France.

Mon conseil : préparez-vous sans attendre (la différence avec la publicité est dans [ChatGPT Ads ou GEO](/blog/chatgpt-ads-et-geo)), car le travail utile (flux, fiches, avis) sert aussi Google Shopping et ChatGPT Ads ([flux produits ChatGPT Ads](/blog/flux-produits-chatgpt-ads)). Mais ne promettez rien à votre direction.

**En bref :**

- Les résultats Shopping de ChatGPT ne sont pas des annonces et ne s'achètent pas.
- Disponibilité en France non confirmée par OpenAI à ce jour ; une analyse tierce suggère que l'Europe s'appuie sur Google Shopping.
- Les critères publiés : intention, prix, description, avis, facilité d'usage, disponibilité.
- Le plan d'action tient en cinq chantiers : flux, fiche, avis, robots, cohérence.

## ChatGPT Shopping, c'est quoi exactement ?

ChatGPT Shopping désigne les résultats produits que ChatGPT affiche quand une question montre une intention d'achat : images, prix, détails et liens vers les marchands. Selon [l'aide d'OpenAI](https://help.openai.com/en/articles/12911370-using-), ces résultats ne sont pas des publicités, et les annonces sont séparées des résultats produits.

C'est donc la partie « organique » du commerce dans ChatGPT, distincte du carrousel publicitaire. J'ai détaillé la différence dans l'article sur le GEO : la publicité n'achète pas la réponse, et payer ne vous fait pas apparaître dans Shopping.

## Comment ChatGPT choisit-il les produits ?

D'après OpenAI, ChatGPT peut proposer un ou plusieurs produits lorsqu'il estime qu'ils correspondent à l'intention de l'utilisateur. Il tient compte de la requête et du contexte (mémoire, instructions personnalisées), et peut considérer le prix, les avis, la facilité d'usage et les autres éléments donnés par la personne. Les marchands sont classés selon des facteurs comme la disponibilité, le prix, la qualité, et le fait d'être le fabricant ou le vendeur principal.

Ce qui est confirmé s'arrête là. OpenAI ne publie ni formule, ni pondération. Un point que je trouve important : OpenAI invite les marchands à partager un flux produits (documenté sur son site développeur) et mentionne que les catalogues Shopify et Etsy sont déjà intégrés.

## Et en France ?

Deux informations à distinguer.

- **Confirmé par OpenAI** : sur [la page dédiée aux marchands](https://openai.com/chatgpt/search-product-discovery), Shopping est « actuellement en ligne » pour les utilisateurs américains, avec une extension à d'autres régions prévue « avec le temps », sans pays ni date.
- **Non confirmé** : une analyse de Peec AI, relayée par la presse spécialisée française à l'automne 2026, affirme qu'en Europe ChatGPT reprendrait les résultats de Google Shopping, alors qu'il utiliserait un index propre aux États-Unis. Cette analyse vient d'un éditeur d'outils de suivi, pas d'OpenAI. Traitez-la comme une hypothèse, et vérifiez en testant vos propres requêtes.

Ce qu'on ne sait pas : si, quand et comment Shopping arrivera en France sous sa forme américaine, ni si les marchands français pourront envoyer un flux direct.

## Les 5 chantiers à mener

Comme je ne peux pas garantir la sélection, je travaille ce qui est utile dans tous les scénarios.

1. **Le flux produit.** Titres clairs, prix et disponibilité à jour, images propres, identifiants GTIN quand ils existent. Si vous avez déjà un flux Merchant Center soigné, voyez [optimiser son flux Merchant Center](/blog/optimiser-flux-produits-merchant-center) et [les titres Google Shopping](/blog/titres-produits-google-shopping). Les refus se règlent avec [les causes de produits refusés](/blog/merchant-center-produits-refuses).
2. **La fiche produit.** Elle doit répondre à des questions : pour qui, pour quel usage, avec quelles limites. Mettez la phrase la plus utile en tête. Peec AI affirme que seuls les premiers mots de la description comptent dans l'évaluation, mais ce n'est pas confirmé par OpenAI.
3. **Les avis.** OpenAI cite les avis parmi les éléments considérés. Collectez-les et affichez-les de manière lisible sur la page.
4. **L'accès des robots.** Vérifiez que votre robots.txt et votre pare-feu laissent passer OAI-SearchBot (recherche) et OAI-AdsBot (évaluation des pages d'annonce).
5. **La cohérence.** Prix, stock et délais identiques entre le flux, la fiche et le panier.

## Exemple : une fiche avant et après

**Exemple : boutique de décoration, produit fictif.**

| Élément | Avant | Après |
|---|---|---|
| Titre | Suspension rotin 45 cm | Suspension en rotin 45 cm, pour salon ou chambre lumineuse |
| Début de description | Notre suspension artisanale est fabriquée avec soin. | Convient aux pièces de 12 à 20 m². Câble de 150 cm, ampoule E27 non fournie. |
| Informations | Livraison en quelques jours | Livraison estimée en 3 à 5 jours ouvrés, retour 30 jours |
| Avis | Absents de la page | Note moyenne et 3 avis récents visibles |

Rien dans ce tableau ne garantit d'être recommandé. Mais la fiche « après » est meilleure pour un humain, pour Google et pour un modèle qui doit décider si le produit répond à une question.

## Pourquoi cela concerne aussi ChatGPT Ads

Le carrousel publicitaire repose sur un flux au format OpenAI, avec des champs comme le titre, la description, le prix et l'image (voir l'article sur les flux produits). Un flux propre sert donc les deux. Si vous voulez le tester côté publicité, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a) et parlons de ChatGPT Ads : on audite ensemble votre flux et vos fiches avant d'engager du budget.

## Questions fréquentes

### Peut-on payer pour apparaître dans ChatGPT Shopping ?

Non. OpenAI indique que les résultats produits ne sont pas des annonces. La publicité passe par ChatGPT Ads, avec ses propres emplacements, distincts des résultats Shopping.

### ChatGPT Shopping est-il disponible en France ?

D'après la page marchands d'OpenAI, il est en ligne aux États-Unis, avec une extension prévue sans date. Je n'ai pas trouvé de confirmation officielle pour la France à la date de rédaction.

### Faut-il envoyer son flux à OpenAI ?

Pour le moment, l'inscription est ouverte aux marchands qui souhaitent partager leurs données, avec une liste d'attente, et Shopify et Etsy sont déjà intégrés selon OpenAI. Vérifiez la page marchands pour la situation actuelle.

### Quelles balises ou données structurées ajouter ?

OpenAI ne publie pas de liste de balises obligatoires pour Shopping côté site. Des données structurées Produit complètes sont une bonne pratique générale, mais je ne peux pas affirmer qu'elles influencent la sélection.

## À lire aussi

- ChatGPT Ads ou GEO : la différence entre être cité et être sponsorisé.
- [Créer sa première campagne ChatGPT Ads](/blog/creer-campagne-chatgpt-ads) : le pas-à-pas pour passer à la publicité.
- [Audit Google Ads e-commerce](/blog/audit-google-ads-ecommerce) : l'audit qui révèle aussi les faiblesses de votre flux.
