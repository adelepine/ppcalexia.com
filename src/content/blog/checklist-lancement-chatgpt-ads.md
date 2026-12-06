---
title: "Checklist avant de lancer ChatGPT Ads (flux, pixel, consentement, budget)"
description: "Flux produits, pixel, consentement RGPD, landing pages, budget de test : la checklist en 5 blocs à valider avant de dépenser votre premier euro sur ChatGPT Ads."
date: 2027-02-10
categorie: "ChatGPT Ads"
---

Avant de lancer ChatGPT Ads, validez cinq blocs : l'éligibilité de votre catalogue, un flux produits propre, un pixel avec un consentement correct, des pages de destination prêtes et un budget de test décidé à l'avance. Si l'un de ces blocs manque, repoussez le lancement : une semaine de préparation coûte moins cher qu'un mois de dépenses qu'on ne peut pas interpréter.

Cette checklist s'appuie sur la documentation officielle d'OpenAI et sur la méthode que j'applique à chaque nouveau canal. Je n'ai pas encore de résultats propres sur ChatGPT Ads, et je ne vous en promets aucun.

**En bref :**

- Cinq blocs à valider, dans l'ordre : éligibilité, flux, tracking et consentement, pages, budget.
- Le consentement est le point réglementaire n°1 : le pixel suppose le consentement par défaut.
- Le test se décide avant de se lancer : budget, durée, seuil de décision.

## Bloc 1 : votre catalogue est-il autorisé et prêt ?

La première vérification est la politique publicitaire d'OpenAI : certains secteurs sont restreints ou interdits (la santé est presque entièrement bloquée, tout comme le crédit à la consommation et les cryptomonnaies, d'après la documentation). Si vous vendez des compléments alimentaires ou de la parapharmacie, lisez-la avant tout. Le détail des restrictions est dans [le guide complet ChatGPT Ads](/blog/chatgpt-ads-guide-ecommerce).

À cocher :

1. Ma catégorie de produits est autorisée par la politique publicitaire.
2. Mes produits sont disponibles et livrables en France.
3. Mes robots.txt et pare-feu n'interdisent pas OAI-SearchBot et OAI-AdsBot, utilisés pour évaluer vos pages.
4. Mon compte Google Ads ou Meta Ads actuel est rentable, ou je sais pourquoi il ne l'est pas.

## Bloc 2 : le flux produits (si vous visez le carrousel)

Le carrousel shopping est alimenté par un flux, et sa qualité fait la performance. Si vous commencez par la réponse sponsorisée, ce bloc peut attendre. Sinon, [préparez votre catalogue](/blog/flux-produits-chatgpt-ads) avant tout.

À cocher :

1. Titres, descriptions et images conformes (les règles d'optimisation d'un flux Merchant Center s'appliquent aussi ici).
2. Prix et disponibilité à jour, délais de livraison renseignés.
3. Produits à faible marge exclus du flux.
4. Je sais que le ciblage du carrousel est national uniquement, et que le flux et l'objectif de campagne ne se modifient plus après création.
5. J'ai vérifié si l'accès au flux demande l'accord de l'équipe OpenAI.

## Bloc 3 : pixel, événements et consentement

Le tracking est le bloc qui décide de tout le reste. Selon la documentation, il faut installer le pixel récupéré dans l'onglet Conversions de l'Ads Manager, et pour optimiser sur les conversions, un seul événement standard actif comme objectif : pour un e-commerce, order_created. Tous les détails sont dans [le guide de tracking ChatGPT Ads](/blog/tracking-pixel-chatgpt-ads).

À cocher :

1. Pixel installé sur toutes les pages.
2. Événements contents_viewed, items_added, checkout_started, order_created testés avec une commande réelle.
3. Valeur de commande transmise avec l'événement.
4. Conversions API en place si possible, avec le même identifiant d'événement côté navigateur et côté serveur pour éviter les doublons.
5. **Consentement initialisé sur « refusé »**, et passé à « accepté » uniquement quand le visiteur accepte les cookies publicitaires.
6. Bandeau cookies et politique de confidentialité à jour. Pour le cadre légal, voyez [le guide complet ChatGPT Ads](/blog/chatgpt-ads-guide-ecommerce).

Si votre mesure Google est déjà solide, la logique est la même que pour [Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode). Sinon, commencez par là.

## Bloc 4 : pages de destination, UTM et lecture des résultats

Une campagne ChatGPT Ads envoie du trafic cher vers des pages précises. Pour chaque intention, prévoyez la page qui y répond : produit ou catégorie, jamais la page d'accueil.

À cocher :

1. Une page de destination par groupe d'annonces.
2. Vitesse et affichage mobile vérifiés.
3. UTM sur toutes les URL (par exemple utm_source=chatgpt et utm_medium=cpc) pour recouper l'Ads Manager avec GA4.
4. Un tableau de suivi prêt : date, dépense, clics, commandes, chiffre d'affaires, marge.
5. Améliorations créatives vérifiées (activées par défaut selon la documentation) : désactivez-les si votre ton ou vos mentions légales l'exigent.

## Bloc 5 : budget, durée et critère de décision

Le budget de test est un budget d'apprentissage : décidez de son montant avant de lancer. Ma méthode se trouve dans mon article sur le coût de ChatGPT Ads : nombre de clics visés multiplié par le CPC estimé, sur 4 semaines minimum.

Exemple fictif : une boutique de cosmétiques fixe 1 000 € pour 4 semaines, soit environ 36 € par jour. Son panier moyen est de 60 € et sa marge de 50 %, soit 30 € par commande. Elle écrit avant de lancer : « Je continue si, après 4 semaines, le coût par commande est inférieur à 30 €, ou si la marge cumulée couvre au moins la moitié de la dépense et que le trafic reste de bonne qualité. Sinon, j'arrête. » Les chiffres sont inventés pour l'exemple ; le principe est de figer la règle avant de voir les résultats.

À cocher :

1. Enveloppe de test isolée, pas prise sur une campagne rentable.
2. Durée fixée (4 semaines minimum).
3. Seuil de décision écrit, avec le coût par commande maximum calculé à partir de la marge.
4. Enchère fixe au démarrage, plafonnée à votre CPC maximum rentable.
5. Date de revue dans l'agenda.

## Récapitulatif : le go / no-go

| Bloc | Condition pour lancer |
|---|---|
| Catalogue | Catégorie autorisée, robots OpenAI non bloqués |
| Flux | Validé, ou lancement sur la réponse sponsorisée seule |
| Tracking | Commande de test remontée, consentement branché |
| Pages | Une page par intention, UTM en place |
| Budget | Enveloppe isolée, durée et seuil écrits |

Un seul « non » sur le tracking ou le consentement suffit à reporter. Pour les autres blocs, vous pouvez parfois contourner (réponse sponsorisée sans flux, par exemple). Si vous voulez qu'on passe cette liste ensemble sur votre boutique, [parlons de ChatGPT Ads](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Faut-il un flux produits pour lancer ChatGPT Ads ?

Non. Le format réponse sponsorisée fonctionne sans flux. Le flux n'est nécessaire que pour le carrousel shopping, qui peut en outre nécessiter l'accord d'OpenAI.

### Le consentement est-il vraiment obligatoire pour le pixel ?

En France, le pixel dépose des cookies qui servent à attribuer les conversions aux publicités, donc il doit respecter le choix de l'utilisateur sur votre bandeau. La documentation indique que le consentement est considéré comme accordé par défaut : c'est à vous de le configurer en « refusé » jusqu'à l'acceptation.

### Combien de temps faut-il pour préparer un lancement ?

Pour une boutique qui a déjà un pixel Meta ou un tracking Google propre, comptez quelques jours à deux semaines selon l'état du flux et du bandeau cookies. Cela dépend surtout du développeur ou de l'outil de consentement dont vous disposez.

### Que faire si un bloc n'est pas prêt ?

Ne lancez pas. Corrigez d'abord le tracking et le consentement, qui sont bloquants. Le reste peut avancer en parallèle pendant le test, mais jamais le tracking.

## À lire aussi

- [8 erreurs à éviter pour un premier test ChatGPT Ads](/blog/chatgpt-ads-erreurs-premier-test) : ce qui rend un test inexploitable.
- [ChatGPT Ads : faut-il investir maintenant ?](/blog/chatgpt-ads-faut-il-investir-grille-decision) : une grille de décision avant de cocher la checklist.
- [Créer sa première campagne ChatGPT Ads](/blog/creer-campagne-chatgpt-ads) : le pas-à-pas dans l'Ads Manager, une fois la checklist validée.
- Pour mesurer correctement : [Mesurer ChatGPT Ads dans GA4 : UTM, source/medium et attribution](/blog/mesurer-chatgpt-ads-ga4)
- Pour vérifier votre éligibilité : [Quels produits et secteurs conviennent à ChatGPT Ads (et lesquels éviter)](/blog/secteurs-produits-chatgpt-ads)
