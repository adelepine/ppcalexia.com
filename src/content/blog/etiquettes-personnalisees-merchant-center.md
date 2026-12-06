---
title: "Étiquettes personnalisées Merchant Center : segmenter par marge"
description: "Les étiquettes personnalisées Merchant Center segmentent votre catalogue par marge et rotation. Voici comment les définir, les alimenter et les utiliser."
date: 2027-03-01
categorie: "Google Ads"
---

Une étiquette personnalisée (custom label) est un champ de votre flux produit que vous remplissez vous-même, invisible pour le client, pour regrouper vos produits dans Google Ads : par marge, par rotation, par saison ou par prix. C'est l'outil qui permet à Performance Max ou Shopping de traiter différemment un produit à 50 % de marge et un produit à 15 %. Chaque produit peut en porter jusqu'à cinq, numérotées de 0 à 4, avec une seule valeur par étiquette. Elles servent de base à la [structure de vos campagnes Performance Max](/blog/structurer-performance-max-ecommerce) et au [ROAS cible par niveau de marge](/blog/calculer-roas-cible-rentabilite).

**En bref :**

- 5 étiquettes (`custom_label_0` à `custom_label_4`), une valeur par étiquette et par produit.
- Limites documentées : 1 à 100 caractères, 1 000 valeurs uniques par étiquette sur le compte.
- Elles servent à créer des groupes de fiches dans Performance Max, Shopping ou Demand Gen.
- Ma règle : **une étiquette = une question** (marge, rotation, saison, prix, test), jamais deux informations mélangées.

## À quoi servent les étiquettes personnalisées ?

Elles servent à **regrouper des produits pour l'enchère et le reporting**, selon l'aide Merchant Center. Sans elles, un catalogue de 800 produits est une masse : le même ROAS exigé de tous, les mêmes budgets pour tous. Avec elles, vous pouvez dire à Google Ads : « ces 60 produits sont mes meilleures marges, mets-y du budget ; ceux-là sont en destockage, limite-les ».

Elles sont utilisées dans les campagnes Performance Max, Shopping standard et Demand Gen. Pour le Display avec remarketing dynamique, Google prévoit d'autres attributs : ne mélangez pas.

Elles complètent le travail sur le flux décrit dans optimiser son flux produit au-delà des titres et sur les titres produits : les titres servent à être trouvé, les étiquettes à être piloté.

## Quelles étiquettes créer pour un e-commerce ?

Cinq étiquettes suffisent, à condition de décider d'avance de ce que chacune représente. Mon modèle de départ :

| Étiquette | Question posée | Valeurs d'exemple |
|---|---|---|
| `custom_label_0` | Quelle marge ? | `marge_haute`, `marge_moyenne`, `marge_basse` |
| `custom_label_1` | Quelle rotation ? | `best_seller`, `standard`, `lent` |
| `custom_label_2` | Quelle saison ? | `hiver`, `ete`, `toute_annee` |
| `custom_label_3` | Quelle tranche de prix ? | `0-30`, `30-80`, `80+` |
| `custom_label_4` | Quel statut ? | `test`, `destockage`, `nouveaute` |

La documentation Google donne des exemples proches (saison, taux de vente, tranches de prix, marge). L'essentiel est d'écrire votre définition quelque part : Google précise que cette définition ne se saisit ni dans Merchant Center ni dans Google Ads, c'est à vous de la tenir à jour.

Mon avis : la marge est la plus rentable des cinq. C'est elle qui rend possible le découpage en campagnes décrit dans asset groups et marge.

## Comment alimenter les étiquettes ?

Vous avez trois voies, de la plus simple à la plus robuste :

1. **Depuis votre CMS ou module de flux** (Shopify, PrestaShop, WooCommerce) : champ dédié, souvent via une extension de flux ou des métachamps.
2. **Via une règle de flux dans Merchant Center** : Google recommande d'utiliser des règles pour attribuer automatiquement des étiquettes à partir de données déjà présentes (par exemple une tranche de prix).
3. **Via un flux complémentaire** (feuille de calcul liée à Merchant Center) : idéal pour la marge, qui n'est pas dans votre flux principal. Vous y listez l'identifiant produit et sa classe de marge.

Procédure type pour la marge :

1. Exportez votre catalogue avec prix de vente et coût d'achat.
2. Calculez la marge brute nette de livraison et d'emballage.
3. Définissez 3 classes (haute, moyenne, basse) avec des seuils écrits.
4. Ajoutez une colonne `custom_label_0` dans votre flux complémentaire.
5. Vérifiez dans Merchant Center que les valeurs ont bien été prises en compte avant de toucher aux campagnes.

Si des produits restent bloqués, regardez d'abord les [produits refusés dans Merchant Center](/blog/merchant-center-produits-refuses) : un produit refusé ne diffuse pas, étiquette ou non.

## Comment les utiliser dans Google Ads ?

Dans Performance Max, vous les utilisez via les **groupes de fiches** (listing groups) de chaque asset group. Le chemin documenté est : Campagnes, sélection de la campagne, Asset groups, puis Groupes de fiches, et vous subdivisez par « Étiquette personnalisée ». L'aide Google Ads précise qu'un asset group peut avoir jusqu'à 1 000 groupes de fiches, mais qu'un nombre élevé n'est pas une bonne pratique : elle recommande de regrouper avec des étiquettes personnalisées, puis de cibler ces étiquettes.

Exemple fictif : une boutique de décoration de 600 produits :

- `marge_haute` : 90 produits, campagne Performance Max A, ROAS cible bas (priorité au volume) ;
- `marge_moyenne` : 330 produits, campagne B ;
- `marge_basse` : 180 produits, exclus ou campagne C avec un ROAS cible élevé.

Les seuils de ROAS se calculent à partir de la marge de chaque classe : voir le ROAS cible depuis la marge. Pour aller plus loin et transmettre la marge elle-même à Google, regardez la [valeur de conversion basée sur la marge](/blog/valeur-de-conversion-basee-sur-la-marge). Le cadre d'ensemble est dans le guide pour structurer vos campagnes Performance Max.

## Quelles erreurs éviter ?

Les erreurs les plus coûteuses sont des erreurs de conception, pas de technique :

- **Mélanger deux informations dans une étiquette** (« marge_haute_hiver ») : vous multipliez les valeurs et perdez en lisibilité.
- **Dépasser 1 000 valeurs uniques** par étiquette : au-delà, Google ignore les valeurs supplémentaires pour le reporting et l'enchère (c'est écrit dans l'aide).
- **Mettre plusieurs valeurs dans la même étiquette** : une seule valeur par produit et par attribut est acceptée.
- **Changer les définitions en cours de route** : vous perdez la comparaison dans le temps. Notez la date de chaque changement.
- **Utiliser une étiquette pour afficher un message** : les étiquettes ne sont pas visibles par les clients. Pour afficher une offre, passez par les promotions Merchant Center.
- **Les oublier pour les autres canaux** : les mêmes classes servent à exclure vos produits peu rentables d'un flux destiné à ChatGPT, voir [préparer son flux produits pour ChatGPT Ads](/blog/flux-produits-chatgpt-ads).

## Comment vérifier que ça marche ?

Trois contrôles après la mise en place :

1. **Dans Merchant Center**, l'onglet Produits : filtrez sur l'étiquette pour confirmer que le nombre de produits correspond à votre fichier.
2. **Dans Google Ads**, l'onglet Groupes de fiches : le nombre de produits par groupe doit être cohérent.
3. **Après deux à quatre semaines**, comparez le ROAS et la dépense par classe, pour confirmer que l'argent va bien aux produits que vous souhaitiez.

Si vous voulez que nous définissions ensemble des classes de marge adaptées à votre catalogue, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Combien d'étiquettes personnalisées puis-je utiliser par produit ?

Cinq au maximum, de `custom_label_0` à `custom_label_4`, avec une seule valeur par étiquette pour un produit donné. Chaque étiquette est facultative.

### Les clients voient-ils mes étiquettes personnalisées ?

Non. Google précise que la valeur n'est pas affichée aux clients dans les annonces ni dans les fiches gratuites. Elle sert uniquement à l'organisation des enchères et du reporting.

### Faut-il une étiquette par catégorie de produits ?

Pas nécessairement : la catégorie est déjà disponible par le type de produit ou la catégorie Google comme critère de découpage. Réservez les étiquettes aux dimensions qui n'existent pas dans le flux : marge, rotation, saison, statut.

### Combien de temps pour que les changements d'étiquette soient pris en compte ?

Cela dépend du mode de mise à jour de votre flux (quotidien, horaire, manuel) et du traitement par Merchant Center. Après un changement, vérifiez d'abord dans Merchant Center, puis dans Google Ads. Je n'ai pas de délai officiel à vous citer.

## À lire aussi

- [Asset groups Performance Max : les découper par marge](/blog/asset-groups-performance-max-marge) pour utiliser vos étiquettes dans la structure des campagnes.
- [Optimiser son flux produit Merchant Center](/blog/optimiser-flux-produits-merchant-center) pour fiabiliser les données avant de les étiqueter.
- [Promotions Merchant Center](/blog/promotions-merchant-center) pour afficher vos offres aux clients, ce que les étiquettes ne font pas.
