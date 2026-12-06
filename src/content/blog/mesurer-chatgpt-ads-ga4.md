---
title: "Mesurer ChatGPT Ads dans GA4 : UTM, source/medium et attribution"
description: "Paramètres UTM, macros de l'Ads Manager, groupe de canaux GA4 et écarts d'attribution : comment mesurer vos campagnes ChatGPT Ads dans Google Analytics 4."
date: 2026-12-18
categorie: "ChatGPT Ads"
---

Pour mesurer ChatGPT Ads dans GA4, ajoutez des paramètres UTM à vos URL de destination directement dans l'Ads Manager, avec une source et un medium qui n'appartiennent qu'à ce canal. Sans cela, vos clics payants se mélangent à du trafic direct ou à du trafic organique venant de ChatGPT, et vous ne pourrez jamais comparer honnêtement ce que dit OpenAI à ce que dit votre site.

Même bien configurés (le pixel est expliqué dans [mon guide du pixel OpenAI](/blog/tracking-pixel-chatgpt-ads)), les chiffres ne concorderont pas à l'unité près, comme pour [le ROAS Meta contre GA4](/blog/roas-meta-vs-ga4-ecarts). Voici comment poser le tracking, lire les écarts et ne pas conclure trop vite.

**En bref :**

- Utilisez le champ « Landing page query parameters » de l'Ads Manager pour ajouter vos UTM.
- Choisissez une source dédiée (par exemple `chatgpt_ads`) et le medium `cpc`.
- Créez un groupe de canaux personnalisé dans GA4 pour isoler ce trafic.
- Les écarts entre Ads Manager et GA4 sont normaux ; les ventes totales restent l'arbitre final.

## Comment ajouter des UTM dans l'Ads Manager ?

L'Ads Manager permet d'ajouter des paramètres de requête dynamiques à vos pages de destination. D'après [l'aide d'OpenAI sur la mesure](https://help.openai.com/en/articles/20001214-measure-results), vous les configurez depuis le menu à trois points des pages Campagnes, Groupes d'annonces ou Annonces, en choisissant « Edit campaign », « Edit ad group » ou « Edit ad », puis le champ **Landing page query parameters**.

Les macros prises en charge, remplies automatiquement à la diffusion : `{campaign_id}`, `{ad_group_id}`, `{ad_id}` et `{ad_account_id}`. Ce sont des identifiants, pas des noms. La hiérarchie de priorité va de l'URL de l'annonce à la campagne : l'annonce l'emporte sur le groupe, qui l'emporte sur la campagne.

Modèle que je propose :

`utm_source=chatgpt_ads&utm_medium=cpc&utm_campaign=nom-lisible-de-la-campagne&utm_content={ad_group_id}&utm_term={ad_id}`

Deux choix à expliquer :

- **Source `chatgpt_ads`** : dans mon article sur le tracking, j'écrivais `utm_source=chatgpt` à titre d'exemple. Ici je préfère `chatgpt_ads`, car le trafic organique des liens affichés par ChatGPT arrive généralement avec `chatgpt.com` comme source. Vous gardez ainsi les deux séparés.
- **Campagne en clair** : comme la macro renvoie un identifiant illisible, écrivez le nom de campagne vous-même au niveau campagne.

Pour une campagne basée sur un flux produits, les paramètres d'annonce s'appliquent aux URL des produits, et ceux que vous configurez remplacent les paramètres de même nom présents dans l'URL du flux (documentation développeur d'OpenAI). Voyez aussi le flux produits ChatGPT Ads.

## Que faire dans GA4 ?

Une fois les UTM en place, GA4 enregistre le trafic avec la source `chatgpt_ads` et le medium `cpc`. Il reste deux choses à faire.

1. **Vérifier la réception** : cliquez sur votre propre annonce (ou prévisualisez l'URL) et contrôlez dans le rapport temps réel que la source et le medium apparaissent. OpenAI rappelle de vérifier que les UTM arrivent bien à la page finale, après d'éventuelles redirections.
2. **Créer un groupe de canaux personnalisé** : dans l'administration GA4, ajoutez un canal « ChatGPT Ads » défini par source contient `chatgpt_ads` et medium égal à `cpc`, placé au-dessus des canaux par défaut. Sans cela, ce trafic risque de tomber dans « Paid Other » ou dans une catégorie mal nommée (à vérifier dans votre propriété, car la classification par défaut de GA4 dépend de la liste de sources reconnues).

Pour le consentement et les événements d'achat, la base reste celle de [Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode). Si un visiteur refuse les cookies, une partie de ses sessions peut manquer dans GA4 selon votre configuration.

## Pourquoi les chiffres ne concordent pas

Ads Manager et GA4 ne comptent pas la même chose. OpenAI le dit lui-même dans sa FAQ : un clic publicitaire est une interaction avec l'annonce, alors qu'une session GA4 dépend du chargement de la page, des redirections, du consentement, des bloqueurs, des UTM, des fenêtres d'attribution et du fuseau horaire.

| Source de l'écart | Effet typique |
|---|---|
| Clic qui n'atteint pas la page (chargement interrompu) | Plus de clics côté Ads Manager que de sessions GA4 |
| Refus des cookies | Sessions ou conversions manquantes dans GA4 |
| Conversions après vue (fenêtre de 1 jour) | Rapportées par OpenAI, invisibles dans GA4 |
| Modèle d'attribution différent | Même vente attribuée à un autre canal |
| Fuseau horaire différent | Décalage sur le jour de la vente |

Le point le plus piégeux est celui des conversions après vue : OpenAI rapporte séparément les conversions après clic et après vue. GA4, lui, ne voit que les visites. Je juge donc la rentabilité d'un test sur les conversions après clic, et je traite le reste comme un signal.

Même mécanique qu'ailleurs : chaque plateforme raconte sa version. Je m'attends à des écarts, je ne les corrige pas.

## Exemple : lire un mois de test

**Exemple : boutique de décoration, chiffres fictifs pour illustrer la lecture.**

| Mesure | Ads Manager | GA4 (`chatgpt_ads` / `cpc`) |
|---|---|---|
| Clics / sessions | 800 clics | 690 sessions |
| Conversions | 12 après clic | 9 achats |
| Chiffre d'affaires | 1 080 € | 810 € |
| Dépense | 1 200 € | n/a |

Écart sessions : 14 % environ, plausible avec des clics non chargés ou des cookies refusés. Écart achats : 3 sur 12, à examiner avant de s'inquiéter (consentement, déduplication, délai de conversion). Dans cet exemple, GA4 donne un ROAS de 0,68 contre 0,90 pour Ads Manager : aucun des deux ne dit la vérité seule. Je regarderais ensuite les ventes totales du mois et les recherches de marque dans Google.

Un ROAS sous 1 sur un premier mois n'est pas une condamnation. Il faut le comparer à votre seuil de rentabilité ([calcul du ROAS cible](/blog/calculer-roas-cible-rentabilite)) et à l'objectif d'apprentissage que vous aviez fixé.

## Ce qu'on ne sait pas encore

Il n'existe pas de données publiques fiables sur le délai moyen entre une annonce ChatGPT et l'achat, ni sur la part de ventes indirectes (quelqu'un voit l'annonce, puis revient en direct ou via Google). Aucune étude indépendante en France à ma connaissance. Pour cette raison, je recommande de suivre trois choses ensemble : l'Ads Manager, GA4 et vos ventes globales, comme je l'explique dans la partie tracking du [guide complet ChatGPT Ads](/blog/chatgpt-ads-guide-ecommerce).

Pour paramétrer vos UTM, vos canaux GA4 et vos règles de lecture avant de dépenser, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a) et parlons de ChatGPT Ads.

## Questions fréquentes

### Quels UTM utiliser pour ChatGPT Ads ?

Je recommande `utm_source=chatgpt_ads` et `utm_medium=cpc`, avec un nom de campagne lisible et les identifiants d'annonce en `utm_content` ou `utm_term`. L'essentiel est de réserver une source à ce canal pour ne pas le mélanger au trafic organique de ChatGPT.

### Pourquoi mes clics Ads Manager dépassent-ils mes sessions GA4 ?

Parce qu'un clic mesure une interaction avec l'annonce, pas un chargement complet de votre page. Redirections, bloqueurs, refus de cookies et fuseaux horaires creusent l'écart.

### Faut-il utiliser le pixel OpenAI en plus de GA4 ?

Oui, ce sont deux usages différents : le pixel et la Conversions API alimentent l'optimisation et le reporting d'OpenAI, GA4 vous donne une lecture indépendante. Le détail est dans l'article sur le pixel.

### Peut-on voir le nom de la campagne dans GA4 ?

Les macros renvoient des identifiants, pas des noms. Écrivez donc le nom de campagne en clair dans `utm_campaign`, au niveau campagne.

## À lire aussi

- [Audience de ChatGPT en France](/blog/audience-chatgpt-france-chatgpt-ads) : l'audience, avant la mesure de ce qu'elle rapporte.
- [Les 10 KPI à suivre pour piloter ses publicités](/blog/kpi-publicites-ecommerce-tableau-de-bord) : un tableau de bord commun à tous vos canaux.
- [Attribution : pourquoi chaque plateforme s'attribue la même vente](/blog/attribution-chaque-plateforme-meme-vente) : le cadre pour arbitrer entre Ads Manager, GA4 et ventes réelles.
- Avant de lancer : [Checklist avant de lancer ChatGPT Ads (flux, pixel, consentement, budget)](/blog/checklist-lancement-chatgpt-ads)
- Pour éviter les pièges : [ChatGPT Ads : 8 erreurs à éviter pour un premier test](/blog/chatgpt-ads-erreurs-premier-test)
