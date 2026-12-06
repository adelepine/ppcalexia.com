---
title: "Quels produits conviennent à ChatGPT Ads (et lesquels éviter)"
description: "Quels produits et secteurs peuvent annoncer sur ChatGPT Ads, lesquels sont interdits ou restreints, et comment juger si votre catalogue est adapté."
date: 2027-01-11
categorie: "ChatGPT Ads"
---

ChatGPT Ads convient d'abord aux produits de consommation courante qui demandent un petit temps de réflexion : équipement, décoration, cosmétique non médicale, cadeaux, voyage, formation. Il convient mal aux catégories interdites ou restreintes par OpenAI (santé, alcool, jeux d'argent, tabac, cannabis, contenus pour adultes, politique), et je déconseille les produits à très faible marge ou achetés par réflexe.

Une partie de cet article repose sur la politique publicitaire d'OpenAI, qui est précise (le cadre général est dans [le guide complet ChatGPT Ads](/blog/chatgpt-ads-guide-ecommerce), les règles européennes dans [l'article RGPD](/blog/chatgpt-ads-france-rgpd)). L'autre partie, l'adéquation produit, relève de mon jugement : il n'existe pas encore de données publiques sur la performance par secteur.

**En bref :**

- Catégories visées au lancement : biens de consommation, services locaux, voyages, produits numériques et éducation.
- Interdites : alcool, tabac, jeux d'argent, drogues récréatives, contenu adulte, contrefaçons, politique.
- Restreintes : santé et services financiers ou juridiques, sur approbation préalable.
- Pour le reste, jugez sur trois critères : intention conversationnelle, marge, qualité de page.

## Quelles catégories OpenAI autorise-t-il ?

D'après [la politique publicitaire d'OpenAI](https://openai.com/policies/ad-policies/) (mise à jour en novembre 2026), les annonces sont au départ principalement limitées aux verticales grand public : biens de consommation et d'équipement de la maison, services locaux, voyages et expériences, produits numériques et éducation. Les autres catégories sont restreintes ou interdites « au lancement », et la liste peut évoluer.

Les règles s'appliquent à tout : textes, images et pages de destination. Une annonce acceptée ne peut pas renvoyer vers une page contenant un contenu interdit.

## Quelles catégories sont interdites ou restreintes ?

| Catégorie | Statut selon la politique OpenAI |
|---|---|
| Alcool et tabac (y compris vapotage, nicotine) | Interdit |
| Jeux d'argent et paris | Interdit |
| Drogues récréatives, cannabis, THC | Interdit (CBD topique sans THC possible) |
| Contenu et services pour adultes | Interdit (lingerie et maillots acceptés en contexte de vente standard) |
| Contrefaçons | Interdit |
| Politique et sujets sociaux controversés | Interdit |
| Annonces individuelles d'emploi ou de logement | Interdit |
| Santé et médecine | Restreint, sur approbation préalable |
| Services financiers et juridiques | Restreint, sur approbation préalable |
| Allégations de bien-être non étayées (détox, pilules minceur) | Interdit |

Un point que je nuance par rapport à mon article sur le RGPD, où j'écrivais que les compléments alimentaires étaient bloqués : la politique actuelle interdit les compléments présentés avec des allégations santé non étayées, mais indique que le bien-être général peut être autorisé quand aucune allégation médicale n'est faite (nutrition générale, compléments largement vendus par de grandes enseignes). La frontière reste floue. Relisez la politique pour votre catégorie.

Les placements ont aussi des limites : les conversations sensibles (santé personnelle, détresse, difficultés financières) ne reçoivent pas d'annonce. Si votre produit est acheté dans ces moments-là, vous aurez moins d'occasions.

## Comment savoir si mon produit convient ?

Un produit convient à ChatGPT Ads s'il répond à une question qu'un client pose en phrases, avec un contexte. C'est mon critère n° 1 : la formulation conversationnelle (voir le ciblage par conversation).

Mes trois critères, tous issus de ma lecture du canal, pas de résultats mesurés :

1. **L'intention se décrit en une phrase.** « Quelles baskets pour un pied large et un petit budget ? » : oui. « Piles AA » : non, personne n'en discute.
2. **La marge supporte un CPC élevé.** Les premiers CPC rapportés par la presse spécialisée sont plus chers que sur beaucoup de canaux, sans donnée fiable pour la France (voir [combien coûte ChatGPT Ads](/blog/budget-cout-chatgpt-ads)). Avec un panier de 15 € et 40 % de marge, vous avez 6 € pour acquérir un client : le canal sera difficile.
3. **La page et le flux convainquent seuls.** Le visiteur arrive après une réponse détaillée : il lui faut des preuves, des avis, des délais clairs.

## Quels profils de produits fonctionnent a priori ?

Sans données publiques, je raisonne par profil. **Exemple : trois boutiques fictives, évaluées avec ma grille.**

| Boutique fictive | Intention conversationnelle | Marge pour le CPC | Verdict |
|---|---|---|---|
| Décoration, panier 90 €, marge 40 % | Forte (« comment aménager un petit salon ») | Correcte (36 € par commande) | À tester en priorité |
| Capsules de café, panier 18 € | Faible (recommandation ponctuelle) | Faible | À éviter pour l'instant |
| Compléments « détox » | Forte | Bonne | Interdit si allégations santé |

La seconde ligne illustre le piège : un catalogue énorme et des commandes régulières ne font pas un bon candidat si la discussion se limite à « où l'acheter moins cher ». C'est un cas pour Google Shopping, où l'utilisateur compare par mot-clé.

Les catalogues qui me semblent avoir un avantage : équipement sportif, mobilier et décoration, cadeaux, puériculture non médicale, cosmétique de soin sans promesse thérapeutique, voyages et expériences. Je le formule comme une hypothèse. Je n'ai aucun résultat qui le confirme.

## Quels produits éviter, même s'ils sont éligibles ?

- Produits à très faible marge ou à forte rotation (consommables bon marché).
- Produits dont l'achat est un réflexe de marque : ChatGPT n'y ajoute rien, et vous paieriez des clics de personnes qui vous connaissent déjà.
- Produits sensibles : l'annonce risque un refus, et le contexte sera souvent exclu.
- Catalogues dont les pages ne répondent pas aux questions (descriptions pauvres, pas d'avis).

Si votre catalogue est mixte, séparez-le : les produits éligibles dans le flux avec `is_ads_eligible` (voir [flux produits ChatGPT Ads](/blog/flux-produits-chatgpt-ads)), le reste ailleurs.

## Avant de lancer

1. Relisez la politique publicitaire, y compris vos pages de destination.
2. Calculez votre CPC maximum rentable, comme dans l'article sur le budget.
3. Choisissez 50 à 200 produits sains (marge, stock, avis).
4. Comparez avec votre rentabilité Google (voir [pourquoi Google Ads n'est pas rentable](/blog/google-ads-pas-rentable-causes)) : un canal qui ne marche pas déjà ne se corrigera pas ici.

Si vous hésitez sur l'éligibilité ou la marge de votre catalogue, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a) : parlons de ChatGPT Ads avec vos chiffres.

## Questions fréquentes

### Puis-je vendre des compléments alimentaires sur ChatGPT Ads ?

Cela dépend. La politique d'OpenAI interdit les compléments avec allégations santé non étayées, mais peut autoriser des produits de nutrition générale. Sans certitude, demandez une confirmation à OpenAI avant de construire votre campagne.

### La cosmétique est-elle autorisée ?

La cosmétique de soin est généralement du « lifestyle », mais une promesse thérapeutique (traiter une maladie de peau) bascule vers la santé. Restez sur des bénéfices cosmétiques dans vos annonces et vos pages.

### ChatGPT Ads convient-il aux petits paniers ?

C'est difficile. Avec un petit panier et une faible marge, un CPC même modéré dépasse vite la marge disponible. Il faut un fort taux de conversion ou une valeur client sur la durée.

### Un secteur interdit aujourd'hui pourra-t-il annoncer plus tard ?

OpenAI précise que la liste des catégories peut évoluer. Je n'ai pas de calendrier public, donc je ne planifie rien dessus.

## À lire aussi

- [Ciblage ChatGPT Ads par conversation](/blog/ciblage-chatgpt-ads-conversations) : comment traduire votre produit en intentions.
- [ChatGPT Ads ou Meta Ads](/blog/chatgpt-ads-ou-meta-ads) : si votre produit relève plutôt de la découverte visuelle.
- [Quel budget Google Ads pour un e-commerce](/blog/budget-google-ads-ecommerce) : pour garder la bonne hiérarchie des canaux.
- Avant de lancer : [Checklist avant de lancer ChatGPT Ads (flux, pixel, consentement, budget)](/blog/checklist-lancement-chatgpt-ads)
- Pour préparer vos fiches : [Être recommandé par ChatGPT Shopping : optimiser ses fiches produit](/blog/chatgpt-shopping-optimiser-fiches-produit)
