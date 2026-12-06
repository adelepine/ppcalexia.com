---
title: "Catalogue Meta : configurer les annonces dynamiques produit"
description: "Créez votre catalogue Meta dans Commerce Manager, connectez le pixel, soignez le flux et lancez vos annonces dynamiques produit (Advantage+ catalogue)."
date: 2027-01-25
categorie: "Meta Ads"
---

Pour lancer des annonces dynamiques produit sur Meta, il vous faut trois choses : un catalogue dans Commerce Manager, un pixel (ou l'API Conversions) connecté à ce catalogue, et un ensemble de produits à promouvoir. Ce que Meta appelait « annonces dynamiques » s'appelle désormais **annonces du catalogue Advantage+** (Advantage+ catalog ads). Le principe n'a pas changé : l'annonce affiche automatiquement les produits les plus pertinents pour chaque personne.

Si vous avez déjà un flux Google Merchant Center propre, vous avez fait la moitié du travail : voir [optimiser son flux Merchant Center](/blog/optimiser-flux-produits-merchant-center). Pour la campagne qui utilisera ce catalogue, voir [Advantage+ ventes](/blog/advantage-plus-shopping-guide).

**En bref :**
- Le catalogue se crée dans Commerce Manager, alimenté par un flux, une intégration (Shopify, WooCommerce…) ou un envoi manuel.
- Le pixel doit remonter les événements produit avec les bons identifiants, sinon Meta ne peut pas relier les visiteurs aux produits.
- Les ensembles de produits (product sets) servent à découper le catalogue par marge, collection ou stock.
- Les annonces dynamiques servent le retargeting, mais aussi la prospection.

## Qu'est-ce qu'un catalogue Meta et à quoi sert-il ?

Un catalogue Meta est la base de vos produits (titres, prix, images, disponibilité) que Meta utilise pour fabriquer vos annonces, vos boutiques Facebook et Instagram et vos campagnes de catalogue. Dans la documentation de Meta, le catalogue est le socle de plusieurs produits publicitaires, dont les annonces du catalogue Advantage+, les annonces en carrousel et les collections.

Pour un e-commerçant, l'intérêt est simple : au lieu de créer une annonce par produit à la main, vous créez un modèle, et Meta l'alimente avec vos références. Mon avis : c'est utile dès que vous avez plus de quelques dizaines de produits.

## Comment créer son catalogue pas à pas ?

Dans **Commerce Manager**, créez un catalogue, choisissez le type « e-commerce », puis ajoutez vos produits et connectez votre source de données de suivi (pixel). Les libellés exacts peuvent varier selon l'interface que Meta vous affiche.

1. **Ouvrez Commerce Manager** et créez un catalogue de type e-commerce.
2. **Choisissez la source des produits** : intégration de votre plateforme, flux de données, ou ajout manuel.
3. **Connectez le pixel Meta** (ou le jeu de données) au catalogue : c'est ce qui autorise le retargeting dynamique.
4. **Planifiez la mise à jour du flux** : Meta propose des envois uniques ou programmés toutes les heures, tous les jours ou toutes les semaines. Choisissez la fréquence qui colle à vos changements de prix et de stock.
5. **Créez des ensembles de produits** : par exemple « meilleures marges », « nouveautés », « soldes ».
6. **Vérifiez le taux de correspondance** du catalogue avec les événements du pixel (voir plus bas).

Meta accepte les formats CSV, TSV, RSS XML et Atom XML, d'après sa documentation pour développeurs. Si vous passez par Shopify ou WooCommerce, l'intégration crée et met à jour le catalogue à votre place.

## Quelles données le flux doit-il contenir ?

Le flux doit contenir au minimum identifiant, titre, description, lien, image, prix et disponibilité, plus un identifiant de produit (GTIN, référence fabricant ou marque). D'après la documentation de Meta, les produits utilisés dans les annonces du catalogue Advantage+ doivent fournir au moins un des trois champs `gtin`, `mpn` ou `brand`, ou indiquer qu'ils n'ont pas d'identifiant (`identifier_exists`). Dans le cas contraire, l'article est signalé en erreur et n'est pas éligible.

Mon conseil : ne copiez pas à l'identique le flux Google. Les titres de Google Shopping sont écrits pour la recherche (mots-clés, marque, taille), alors que sur Meta le visiteur ne cherche rien : le titre doit être court et lisible dans une annonce. Voir titres produits Google Shopping pour la logique côté Google.

Si des produits sont refusés, la logique de diagnostic est proche de celle de Merchant Center : prix, disponibilité et images en premier. Et si vous préparez aussi un flux pour ChatGPT, voir [flux produits ChatGPT Ads](/blog/flux-produits-chatgpt-ads).

## Comment relier le pixel au catalogue ?

Il faut que les événements du pixel (`ViewContent`, `AddToCart`, `Purchase`) transmettent l'identifiant du produit, et que cet identifiant corresponde exactement à celui du catalogue. Selon l'aide de Meta pour les campagnes omnicanales, l'identifiant de contenu doit correspondre à l'identifiant du produit ou du groupe de produits selon le type de contenu choisi.

C'est l'erreur la plus fréquente que je vois : le flux utilise la référence interne, le pixel envoie l'identifiant de la plateforme, et rien ne correspond. Résultat : le retargeting dynamique n'affiche rien ou affiche n'importe quoi.

Pour vérifier, allez dans Commerce Manager, ouvrez votre catalogue, puis la section **Événements** : le taux de correspondance (catalog match rate) indique la part des événements reliés à un produit. Plus il est bas, plus vous devez corriger vos identifiants. Le pixel lui-même doit être propre : voir [Pixel Meta et API Conversions](/blog/pixel-meta-api-conversions-ecommerce).

## Comment créer l'annonce dynamique dans le gestionnaire de publicités ?

Dans le gestionnaire de publicités, créez une campagne de ventes, activez les annonces du catalogue Advantage+ avec votre catalogue, puis choisissez l'ensemble de produits à promouvoir. Meta décrit ce parcours dans son aide : choix du catalogue, choix de l'ensemble de produits, format (image ou vidéo unique, carrousel, collection), texte, bouton d'appel à l'action et suivi avec le bon jeu de données.

Deux réglages importants :

- **Pour le retargeting ou la vente croisée**, incluez des audiences personnalisées issues du catalogue (visiteurs ayant vu un produit, par exemple). Meta recommande d'exclure les acheteurs récents, sauf pour de la vente croisée.
- **Pour la prospection**, utilisez un ciblage large, comme décrit dans audiences Meta en 2026.

Le texte peut intégrer des informations tirées du catalogue (prix, nom du produit), ce qui évite de réécrire chaque annonce.

## Exemple chiffré : une boutique de décoration

Boutique fictive de 400 produits, à titre d'illustration. Au lieu d'un seul ensemble « tous les produits », je crée trois ensembles.

| Ensemble de produits | Contenu | Usage |
|---|---|---|
| Meilleures marges | Produits avec marge supérieure à 45 % | Prospection |
| Meilleures ventes | Les 30 références qui se vendent le plus | Retargeting |
| Nouveautés | Produits ajoutés depuis 30 jours | Test de nouvelles annonces |

Si le panier moyen est de 90 € et la marge de 40 %, une annonce qui pousse systématiquement des produits à 20 % de marge détruit la rentabilité même avec un bon ROAS affiché. Découper par marge permet de promouvoir ce qui rapporte vraiment. C'est la même logique que pour [calculer un ROAS cible à partir de la marge](/blog/calculer-roas-cible-rentabilite).

Si vous souhaitez un regard sur votre catalogue et vos campagnes dynamiques, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Les annonces dynamiques s'appellent-elles toujours ainsi ?
Meta parle aujourd'hui d'annonces du catalogue Advantage+ (Advantage+ catalog ads), anciennement annonces dynamiques. Vous trouverez les deux termes dans les tutoriels.

### Puis-je utiliser mon flux Google Merchant Center ?
Souvent oui comme point de départ, car Meta accepte des formats courants, mais vérifiez les champs obligatoires et adaptez les titres. Meta propose aussi un gabarit de flux téléchargeable dans Commerce Manager.

### Les annonces dynamiques sont-elles réservées au retargeting ?
Non. Meta les décrit comme utilisables pour le retargeting, la prospection, la vente croisée et la vente incitative. Le retargeting reste l'usage le plus courant.

### À quelle fréquence mettre à jour le catalogue ?
Au minimum quotidiennement si vos prix ou votre stock changent souvent. Un produit en rupture qui continue d'être promu gaspille du budget et dégrade l'expérience.

## À lire aussi

- [Meta Ads e-commerce : la structure de compte](/blog/structure-compte-meta-ads-ecommerce) : où placer les annonces du catalogue dans votre structure.
- [Retargeting Meta après iOS 14](/blog/retargeting-meta-ads-apres-ios) : ce que les annonces dynamiques peuvent encore faire en reciblage.
- [Produits refusés dans Merchant Center](/blog/merchant-center-produits-refuses) : des causes d'erreurs de flux communes aux deux plateformes.
