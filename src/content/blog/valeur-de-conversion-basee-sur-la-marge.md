---
title: "Valeur de conversion basée sur la marge : piloter au profit"
description: "Valeur de conversion basée sur la marge : pilotez Google Ads au profit et non au chiffre d'affaires, avec un exemple chiffré et les étapes de mise en place."
date: 2026-12-09
categorie: "Google Ads"
---

Si vos produits n'ont pas tous la même marge, un ROAS calculé sur le chiffre d'affaires vous trompe. Un canapé à 800 € et une bougie à 30 € comptent proportionnellement à leur prix pour l'algorithme, alors que ce qui vous intéresse, c'est ce qu'il reste après le coût du produit. La solution : remonter à Google Ads une valeur de conversion qui représente la marge plutôt que le prix de vente.

C'est un chantier technique, qui s'ajoute au choix entre [ROAS cible et maximiser la valeur](/blog/smart-bidding-roas-cible-ou-maximiser-valeur), mais il change la façon dont Smart Bidding arbitre vos euros. Avant de commencer, vérifiez que vous avez bien [calculé votre ROAS cible à partir de votre marge](/blog/calculer-roas-cible-rentabilite), car la cible doit être recalculée une fois la valeur changée.

**En bref :**
- Par défaut, la valeur de conversion est le montant de la commande : l'algorithme ne voit pas la marge.
- Remonter la marge (ou une valeur proche) permet de piloter au profit.
- Le seuil de rentabilité d'un ROAS sur marge est de 100 % : au-dessus, vous gagnez de l'argent avant frais fixes.
- Après changement, laissez 4 semaines à l'algorithme avant de juger.

## Pourquoi le chiffre d'affaires est-il un mauvais pilote ?

Parce que deux commandes de même montant peuvent rapporter des marges très différentes. Smart Bidding, avec un ROAS cible, enchérit davantage pour les clics qui promettent beaucoup de valeur de conversion. Si cette valeur est du chiffre d'affaires, il favorise les gros paniers, même peu rentables.

Exemple fictif : boutique de décoration qui vend un canapé à 800 € avec 15 % de marge (120 € de marge) et une bougie à 30 € avec 60 % de marge (18 €). Avec une cible de 400 % sur le chiffre d'affaires, on accepte de dépenser jusqu'à 1 € de pub pour 4 € de ventes.

| Produit | Prix | Marge | Pub max à ROAS 400 % | Résultat après pub |
|---|---|---|---|---|
| Canapé | 800 € | 120 € | 200 € | - 80 € |
| Bougie | 30 € | 18 € | 7,50 € | + 10,50 € |

Au même ROAS, le canapé perd de l'argent, la bougie en gagne. Sur le chiffre d'affaires, l'algorithme voit deux ventes « bonnes ». Sur la marge, il voit la réalité. Ce raisonnement prolonge l'idée de [segmenter son catalogue par marge avec les étiquettes personnalisées](/blog/etiquettes-personnalisees-merchant-center).

## Que dit la documentation de Google ?

Google indique que vous définissez la valeur à maximiser (par exemple le chiffre d'affaires ou les marges) au moment de configurer le suivi des conversions, d'après l'[aide sur « maximiser la valeur de conversion »](https://support.google.com/google-ads/answer/7684216). Les stratégies de valeur utilisent la valeur que vous rapportez. Elles ne la corrigent pas.

Google propose aussi, côté reporting, les « conversions avec données de panier » : en y ajoutant le coût des produits (attribut `cost_of_goods_sold` du flux Merchant Center), Google Ads calcule le profit brut et la marge brute par campagne ou produit (voir l'[aide sur les conversions avec données de panier](https://support.google.com/google-ads/answer/9028254)). C'est un outil de lecture du profit. Pour piloter les enchères dessus, c'est la valeur de conversion remontée par la balise qui compte : je vous invite à vérifier dans votre compte ce que votre version permet.

## Comment mettre en place une valeur basée sur la marge ?

La méthode la plus courante est de calculer la marge côté site et de l'envoyer comme valeur de la conversion « achat ». Voici le pas-à-pas :

1. **Rassemblez le coût de chaque produit** (achat ou fabrication) et définissez ce que vous incluez : livraison offerte, frais de paiement, emballage.
2. **Choisissez la valeur remontée** : marge brute en euros par ligne de commande, hors taxes.
3. **Faites calculer la valeur par votre site** (donnée dans le dataLayer ou la balise), puis envoyez-la dans le paramètre `value` de l'événement d'achat. Votre développeur ou votre solution de tracking s'en charge.
4. **Testez** avec quelques commandes réelles : la valeur affichée dans Google Ads doit correspondre à votre calcul. Voir [le guide tracking Google Ads et GA4](/blog/tracking-google-ads-ga4-consent-mode).
5. **Recalculez le ROAS cible** : un ROAS sur marge se lit autrement (voir plus bas).
6. **Attendez** : pour Search, Google conseille 4 semaines ou 3 cycles de conversion après avoir changé la façon de remonter la valeur.

Si vous avez des cas particuliers (ex. produits sans coût connu), mieux vaut une marge approximative par catégorie que pas de marge du tout. Alimenter votre flux produit avec les bons attributs aide aussi : voir [optimiser son flux Merchant Center](/blog/optimiser-flux-produits-merchant-center).

## Comment lire un ROAS calculé sur la marge ?

Un ROAS sur marge de 100 % signifie que chaque euro de pub rapporte un euro de marge : vous êtes à l'équilibre sur la vente. Au-dessus, vous dégagez du bénéfice avant frais fixes. Au-dessous, la vente vous coûte de l'argent.

Exemple fictif : vous visez 40 centimes de profit par euro dépensé. Votre cible sur marge devient 140 %. Elle est beaucoup plus basse qu'un ROAS de 400 % sur chiffre d'affaires, parce que la valeur remontée est plus petite. C'est normal : ne recopiez pas l'ancienne cible, sinon vous étouffez les campagnes.

Mon avis : pour une boutique avec des marges très hétérogènes, c'est l'un des changements les plus rentables à étudier. Pour une boutique avec une marge à peu près uniforme sur tout le catalogue, le gain est faible et le chantier ne vaut pas toujours la peine.

## Quels pièges éviter ?

- **Changer la valeur et la cible le même jour** sans noter les dates : vous ne saurez plus ce qui a joué. Lisez aussi [la période d'apprentissage](/blog/periode-apprentissage-google-ads).
- **Oublier les retours** : une marge calculée avant retours est trop optimiste.
- **Mélanger deux valeurs** (CA et marge) dans la même action de conversion : l'historique devient incohérent.
- **Comparer à Google Analytics** sans tenir compte du changement : le « chiffre d'affaires » Google Ads ne sera plus celui de votre boutique.

Pour suivre l'ensemble, gardez à côté des KPI classiques ; voyez [les 10 KPI à suivre pour piloter vos pubs](/blog/kpi-publicites-ecommerce-tableau-de-bord). Et si vous voulez qu'on définisse ensemble la bonne valeur à remonter, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Faut-il remonter la marge en euros ou en pourcentage ?
En euros. Une valeur de conversion est un montant, pas un taux. Chaque commande remonte sa marge brute en euros, ce qui permet à Smart Bidding de comparer des ventes de tailles différentes.

### Peut-on le faire sur Performance Max et Shopping ?
Oui, ces campagnes utilisent la valeur de conversion remontée pour leurs enchères de valeur. Vous pouvez compléter avec des découpages par marge, voir [les asset groups par marge](/blog/asset-groups-performance-max-marge).

### Cela remplace-t-il le ROAS cible ?
Non, cela change ce que le ROAS mesure. Vous gardez une stratégie de valeur (maximiser la valeur ou ROAS cible), mais sur une valeur qui représente le profit. Il faut recalculer la cible en conséquence.

### Que faire si je ne connais pas le coût de mes produits ?
Commencez par une marge moyenne par catégorie, même approximative. Affinez ensuite produit par produit. Une valeur imparfaite mais cohérente vaut mieux que le prix de vente brut pour un catalogue hétérogène.

## À lire aussi

- [ROAS cible : comment le calculer à partir de votre marge](/blog/calculer-roas-cible-rentabilite) : le calcul de base avant de changer la valeur.
- [Smart Bidding : ROAS cible ou maximiser la valeur](/blog/smart-bidding-roas-cible-ou-maximiser-valeur) : choisir la stratégie qui exploitera cette valeur.
- [Étiquettes personnalisées Merchant Center](/blog/etiquettes-personnalisees-merchant-center) : segmenter le catalogue par marge.
- Pour fiabiliser les données envoyées à Google : [Conversions améliorées Google Ads : l'activer pas à pas](/blog/conversions-ameliorees-google-ads)
