---
title: "Conversions améliorées Google Ads : l'activer pas à pas"
description: "Conversions améliorées Google Ads : à quoi elles servent, comment les activer avec la balise Google ou GTM, et comment vérifier qu'elles marchent."
date: 2027-02-24
categorie: "Google Ads"
---

Les conversions améliorées envoient à Google, de façon chiffrée, les données que vos clients vous donnent au moment de l'achat (e-mail, téléphone, adresse) pour retrouver quelle annonce a mené à la vente. Elles servent à récupérer des conversions que la balise seule ne voit plus, à cause des cookies bloqués ou des changements de navigateur. Activation : environ une heure si votre site expose déjà l'e-mail du client sur la page de confirmation.

Elles ne remplacent pas votre suivi, elles le complètent. Et elles supposent un consentement correct : si vous n'avez pas encore posé les bases, commencez par [le tracking Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode).

**En bref :**
- Les conversions améliorées complètent votre balise avec des données client hachées (SHA256).
- Trois méthodes : balise Google, Google Tag Manager, ou API Google Ads.
- La détection automatique convient à la plupart des boutiques ; le code ou les sélecteurs CSS donnent plus de contrôle.
- Contrôlez les diagnostics après activation, et gardez votre consentement en règle.

## À quoi servent les conversions améliorées ?

Elles améliorent la précision de la mesure en associant vos conversions à des comptes Google connectés au moment du clic. Selon l'[aide Google Ads](https://support.google.com/google-ads/answer/9888656), la fonctionnalité envoie des données client de première main hachées, puis les rapproche des comptes Google connectés qui ont interagi avec vos annonces.

Pourquoi cela compte pour vous : Smart Bidding apprend de vos conversions. Plus elles sont complètes, mieux il optimise. Google ne publie pas de gain universel, et je n'en cite aucun : l'effet dépend de votre site, de votre part de trafic connecté et de votre consentement. Mesurez-le sur votre compte avec la méthode ci-dessous. C'est un sujet à lier à la stratégie d'enchères : voir [ROAS cible ou maximiser la valeur](/blog/smart-bidding-roas-cible-ou-maximiser-valeur).

## Que faut-il avant d'activer ?

Il vous faut quatre choses, sinon l'activation ne sert à rien :

- une balise de conversion « achat » qui fonctionne déjà (balise Google ou GTM) ;
- des données client disponibles sur la page de confirmation, ou sur une page précédente (e-mail, téléphone, nom, adresse) ;
- un consentement conforme, avec Consent Mode correctement configuré ;
- un identifiant de transaction envoyé avec l'achat, pour éviter les doublons.

Google précise qu'il faut accepter les conditions relatives aux données client lors de l'activation. Côté RGPD, la base légale reste votre bannière de consentement : voyez [Meta Ads et consentement RGPD](/blog/meta-ads-consentement-rgpd), dont la logique est la même pour toute régie.

## Comment les activer pas à pas ?

D'après les pages d'aide de Google, le parcours général est le suivant. Les noms de menus évoluent ; je donne les intitulés de la documentation actuelle.

1. Dans Google Ads, ouvrez **Objectifs**, puis **Paramètres** (ou « Conversions > Paramètres » selon votre interface).
2. Déroulez la section **Conversions améliorées** et cochez **Activer les conversions améliorées**.
3. Lisez et acceptez les conditions relatives aux données client.
4. Choisissez la méthode : **balise Google**, **Google Tag Manager** ou **API Google Ads**.
5. Pour la balise Google ou GTM, choisissez comment collecter les données : **détection automatique**, **sélecteurs CSS ou variables JavaScript**, ou **code ajouté au site**.
6. Entrez l'adresse de votre site et cliquez sur **Vérifier l'URL**.
7. Enregistrez, puis publiez votre conteneur si vous utilisez GTM.

Depuis avril 2026, Google indique que les conversions améliorées pour le web et pour les prospects sont regroupées en un seul réglage. Si vous cherchez deux options séparées, ne vous étonnez pas.

## Quelle méthode choisir ?

Choisissez la détection automatique pour démarrer, le code si vous voulez de la fiabilité. La première inspecte la page et repère les champs e-mail ou téléphone. La seconde envoie des données propres et formatées à chaque achat.

| Méthode | Avantage | Limite |
|---|---|---|
| Détection automatique | Rapide, sans développement | Dépend de la structure de la page |
| Sélecteurs CSS / variables JS | Contrôle précis | À refaire si le site change |
| Code (données envoyées directement) | Données formatées, plus fiables | Demande un développeur |
| API Google Ads | Données envoyées côté serveur, jusqu'à 24 h après | Plus technique |

Pour le code, Google demande de normaliser les données (espaces retirés, minuscules, téléphone au format E.164) puis de hacher en SHA256 hexadécimal, ou d'envoyer les valeurs brutes pour qu'il s'en charge.

## Comment vérifier que ça fonctionne ?

Regardez l'état de l'action de conversion dans Google Ads et ses diagnostics, quelques jours après l'activation. Google signale les problèmes (données manquantes, mal formatées, URL non vérifiée) dans l'interface.

Exemple fictif : boutique de décoration qui reçoit 300 commandes par mois selon son back-office. Google Ads en compte 180, avec un écart attribué au trafic d'autres canaux, aux refus de cookies et aux ventes hors clic publicitaire. Je note la valeur de départ, active la fonctionnalité, et compare trois semaines plus tard le nombre de conversions Google Ads, sans changer la période ni le budget. Un écart n'est pas une preuve d'amélioration : si la saison change, le résultat est faussé. Pour valider, comparez des périodes équivalentes.

Pour décider si vos annonces apportent des ventes en plus, et pas seulement des ventes mieux comptées, lisez l'article sur [l'incrémentalité](/blog/incrementalite-google-ads). Pour la même logique de mesure sur Meta, c'est [le pixel Meta et l'API Conversions](/blog/pixel-meta-api-conversions-ecommerce).

Un audit complet du tracking fait partie de ma [checklist d'audit Google Ads](/blog/audit-google-ads-ecommerce). Si vous préférez qu'on le fasse ensemble, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Les conversions améliorées sont-elles conformes au RGPD ?
Les données sont hachées avant envoi, mais le RGPD s'applique quand même : vous avez besoin du consentement de l'utilisateur et d'une information claire dans votre politique de confidentialité. Je ne suis pas juriste, faites valider avec votre DPO ou conseil.

### Dois-je les activer sur toutes mes conversions ?
Activez-les au minimum sur l'achat, qui est votre conversion principale. Les autres actions (ajout au panier, prospect) peuvent suivre ensuite, selon vos besoins de mesure.

### Cela double-t-il mes conversions ?
Pas si l'identifiant de transaction est bien envoyé : Google s'en sert pour dédupliquer la conversion de la balise et celle enrichie. Sans cet identifiant, vérifiez vos chiffres de près.

### Faut-il un développeur ?
Pas toujours. La détection automatique et GTM suffisent souvent. Pour envoyer du code propre ou passer par l'API, un développeur est utile.

## À lire aussi

- [Tracking e-commerce : Google Ads, GA4 et Consent Mode v2](/blog/tracking-google-ads-ga4-consent-mode) : la base à poser avant d'activer.
- [Incrémentalité Google Ads](/blog/incrementalite-google-ads) : savoir si vos annonces créent vraiment des ventes.
- [Pixel Meta + API Conversions](/blog/pixel-meta-api-conversions-ecommerce) : le même principe côté Meta.
