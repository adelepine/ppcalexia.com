---
title: "Alertes automatiques Google Ads : 5 règles anti-gaspillage"
description: "Alertes automatiques Google Ads : 5 règles pour être prévenu quand le budget part en fumée, qu'une campagne ne convertit plus ou que des produits sont refusés."
date: 2027-03-19
categorie: "Google Ads"
---

Vous pouvez être prévenu par e-mail dès qu'un compte Google Ads dérape, sans le consulter chaque matin. Les règles automatisées de Google Ads envoient un e-mail quand une condition est remplie (dépense trop élevée, zéro conversion, etc.), et Merchant Center vous prévient pour les [produits refusés](/blog/merchant-center-produits-refuses). En 30 minutes, vous mettez en place un filet de sécurité pour 5 situations qui coûtent cher quand elles passent inaperçues.

Mon avis : la plupart des pertes de budget ne viennent pas de mauvaises optimisations, mais de pannes silencieuses. Un tag cassé un week-end, un flux refusé, un budget qui s'épuise à 10 h. C'est aussi un point de [mon audit Google Ads en 15 points](/blog/audit-google-ads-ecommerce).

**En bref :**
- Les règles automatisées permettent d'envoyer un e-mail selon des conditions que vous définissez.
- Google indique un délai d'exécution standard de deux heures après le déclenchement des conditions : ce n'est pas du temps réel.
- Préférez les alertes (e-mail) aux actions automatiques tant que vous n'avez pas validé vos seuils.
- Cinq alertes couvrent l'essentiel : dépense, zéro conversion, rendement, diffusion à l'arrêt, refus de produits.

## Comment créer une alerte dans Google Ads ?

Vous créez une règle automatisée avec l'action « Envoyer un e-mail » depuis la page Campagnes. D'après l'[aide Google Ads](https://support.google.com/google-ads/answer/2497710), le parcours est : ouvrir la page concernée, cliquer sur les trois points au-dessus du tableau, choisir **Créer une règle automatisée**, puis définir le type de règle (envoyer un e-mail), les éléments concernés, les conditions, la fréquence, et enregistrer.

Google donne l'exemple d'un budget quotidien de 100 € : une règle exécutée chaque jour à midi qui vous écrit si la dépense du jour dépasse 50 €. Reprenez cette logique pour toutes vos alertes. Les intitulés exacts dépendent de votre interface et du type de campagne (la disponibilité des règles pour Performance Max est à vérifier dans votre compte).

## Quelles sont les 5 règles à créer ?

| N° | Alerte | Condition (exemple) | Fréquence |
|---|---|---|---|
| 1 | Dépense qui s'emballe | Coût du jour > 60 % du budget à midi | Quotidienne |
| 2 | Dépense sans vente | Coût élevé et conversions = 0 sur 3 jours | Quotidienne |
| 3 | Rendement qui chute | Coût par conversion ou ROAS hors de votre fourchette sur 7 jours | Hebdomadaire |
| 4 | Diffusion à l'arrêt | Campagne active avec impressions = 0 hier | Quotidienne |
| 5 | Produits ou annonces refusés | E-mail Merchant Center + règle sur les annonces refusées | Automatique / quotidienne |

Ces seuils sont des exemples : adaptez-les à votre budget. Pour la règle 2, partez de votre coût moyen par vente : si une vente vous coûte 25 € en pub, une campagne qui dépense 100 € sans vente mérite un e-mail.

### Règle 1 : dépense qui s'emballe
Elle repose sur l'exemple officiel de Google (dépense du jour à midi). Elle vous protège d'un pic imprévu, d'une campagne en « maximiser la valeur » trop gourmande ou d'une erreur de budget.

### Règle 2 : dépense sans vente
C'est mon alerte n°1 pour détecter un tag cassé. Si le suivi tombe, vos campagnes dépensent mais Google n'enregistre plus rien, et l'algorithme s'égare. Associez-la à un test de commande après chaque modification du site.

### Règle 3 : rendement qui chute
Utilisez les colonnes de coût par conversion ou de valeur de conversion par coût si vos conditions les proposent, et alertez sur 7 jours, pas sur une journée. Un ROAS journalier est trop volatil pour des enchères intelligentes ; voyez [la période d'apprentissage](/blog/periode-apprentissage-google-ads).

### Règle 4 : diffusion à l'arrêt
Une campagne active sans impression signale un problème de facturation, un flux, un budget à zéro ou une restriction. C'est la panne la plus discrète.

### Règle 5 : produits et annonces refusés
Un refus de masse dans Merchant Center peut vider une campagne Shopping en une nuit. Activez les notifications de votre compte Merchant Center et traitez les refus avec [ce guide sur les produits refusés](/blog/merchant-center-produits-refuses).

## Quelles erreurs éviter avec les règles automatisées ?

La principale : confier à une règle une action qu'elle ne peut pas juger, comme couper une campagne sur un mauvais jour. Voici mes garde-fous :

1. Commencez par des e-mails uniquement, jamais d'action automatique.
2. Un seuil par règle, nommé clairement (ex. « ALERTE - zéro vente 3 jours »).
3. Utilisez une adresse partagée, pas la boîte d'une seule personne.
4. Testez avec l'aperçu avant d'enregistrer : Google le propose pour vérifier que la règle se comporte comme prévu.
5. Révisez les seuils tous les trimestres, ou avant les périodes fortes comme [les soldes](/blog/soldes-hiver-2027-google-ads).

Exemple fictif : boutique de décoration à 80 € de budget par jour, avec un coût moyen de 20 € par vente. Règle 1 : alerte si 50 € sont dépensés avant midi. Règle 2 : alerte si 60 € sont dépensés en 3 jours sans vente. En cas de tag cassé le samedi, l'e-mail arrive dimanche matin au lieu du lundi 9 h. C'est un scénario imaginaire, mais c'est exactement ce qu'on cherche.

## Et au-delà des règles ?

Google Ads permet aussi d'automatiser davantage avec des scripts, ce qui demande un peu de code. Les règles couvrent déjà l'essentiel pour un e-commerçant. Pour un suivi plus large, cherchez aussi à surveiller vos pages produit : voir [pourquoi vos pages produit font perdre du budget](/blog/pages-produit-budget-google-ads-perdu). Et pour fixer votre enveloppe, [le budget Google Ads e-commerce](/blog/budget-google-ads-ecommerce).

Si vous voulez qu'on configure ces alertes sur votre compte, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Les alertes Google Ads sont-elles en temps réel ?
Non. Google indique un délai de traitement standard de deux heures après que les conditions sont remplies. Pour des urgences, complétez avec un suivi manuel des jours de forte activité.

### Peut-on recevoir une alerte quand une campagne dépasse son budget ?
Oui, avec une règle d'e-mail sur le coût du jour, comme dans l'exemple de Google. Un budget quotidien est une moyenne : certains jours la dépense peut le dépasser.

### Vaut-il mieux une alerte ou une action automatique ?
Une alerte, tant que vous n'avez pas validé vos seuils. Une action automatique mal calibrée peut couper de bonnes campagnes. Passez à l'action automatique seulement pour des cas simples et vérifiés.

### Merchant Center envoie-t-il aussi des alertes ?
Oui, vous pouvez gérer vos notifications dans le compte Merchant Center. Les noms de menus changent, vérifiez les paramètres de notification de votre compte.

## À lire aussi

- [Audit Google Ads e-commerce : la checklist en 15 points](/blog/audit-google-ads-ecommerce) : les contrôles à faire en plus des alertes.
- [Produits refusés dans Merchant Center](/blog/merchant-center-produits-refuses) : réagir à l'alerte 5.
- [Période d'apprentissage Google Ads](/blog/periode-apprentissage-google-ads) : ne pas surréagir à une alerte de rendement.
