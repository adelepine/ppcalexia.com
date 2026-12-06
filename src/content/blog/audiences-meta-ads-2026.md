---
title: "Audiences Meta en 2026 : broad, lookalike ou intérêts ?"
description: "Broad, lookalike ou intérêts : que choisir sur Meta Ads en 2026 ? Ce que change l'audience Advantage+ et ma méthode pour un e-commerce, avec un plan de test."
date: 2027-01-18
categorie: "Meta Ads"
---

En 2026, la bonne réponse par défaut sur Meta est un ciblage large, avec vos audiences et vos intérêts utilisés comme des suggestions plutôt que comme des barrières. Meta a rendu l'audience Advantage+ centrale dans le gestionnaire de publicités : vos réglages guident la diffusion, mais l'algorithme peut aller au-delà. Les intérêts et les lookalikes n'ont pas disparu, leur rôle a changé.

Si vous partez d'un compte découpé en dix audiences d'intérêts, l'article sur [la structure de compte Meta Ads](/blog/structure-compte-meta-ads-ecommerce) montre comment consolider. Et ce ciblage large ne fonctionne que si le signal de ventes est propre : voir [pixel Meta et API Conversions](/blog/pixel-meta-api-conversions-ecommerce).

**En bref :**
- Audience Advantage+ : vos choix d'âge, de sexe, d'intérêts, d'audiences personnalisées et de lookalikes sont des suggestions. Le pays, la langue, l'âge minimum et les exclusions d'audiences personnalisées sont des contrôles.
- Le ciblage large est mon point de départ pour un e-commerce avec un signal d'achat fiable.
- Un lookalike vaut ce que vaut sa source : une liste d'acheteurs, pas une liste de visiteurs.
- Les exclusions par centres d'intérêt n'existent plus, mais l'exclusion de clients reste possible.

## Que signifie « audience Advantage+ » ?

Avec l'audience Advantage+, Meta traite vos paramètres comme un point de départ et élargit la diffusion quand il prédit de meilleurs résultats ailleurs. Selon les sources spécialisées qui détaillent la documentation de Meta, les **contrôles** (que Meta respecte) sont les lieux, la langue, l'âge minimum et les exclusions d'audiences personnalisées. Les **suggestions** (que Meta peut dépasser) sont l'âge, le sexe, le ciblage détaillé et les audiences personnalisées incluses, lookalikes compris.

Concrètement : si vous mettez « femmes, 30-45 ans, intérêt décoration », une partie des impressions peut aller à d'autres profils si Meta estime qu'ils achèteront. Si vous avez une vraie contrainte commerciale (livraison en France uniquement), utilisez un contrôle, pas une suggestion.

Il est encore possible de repasser aux options d'audience d'origine, où intérêts et lookalikes agissent comme des contraintes. Je le fais rarement, et seulement avec une raison claire.

## Broad, lookalike ou intérêts : lequel choisir ?

| Option | À utiliser quand | Limite |
|---|---|---|
| Large (broad) | Signal d'achat fiable, plusieurs créations différentes | Dépend entièrement de la qualité des créations |
| Lookalike | Vous avez une bonne liste d'acheteurs à donner en suggestion | Mauvaise source = mauvais résultat |
| Intérêts | Produit de niche, peu d'historique de conversions | Empiler les intérêts n'améliore pas la qualité |
| Audience personnalisée (visiteurs, clients) | Retargeting ou exclusion de clients | Taille limitée, voir retargeting après iOS 14 |

Mon avis : je commence large, puis je teste une suggestion (lookalike d'acheteurs ou groupe d'intérêts) contre le large, sur une durée identique. Je ne multiplie pas les ensembles de publicités par audience : chaque ensemble supplémentaire divise vos conversions, et Meta indique qu'un ensemble sort de la phase d'apprentissage après environ 50 résultats par semaine ([aide Meta](https://business.facebook.com/business/help/business/help/112167992830700/)).

## Le ciblage par intérêts est-il mort ?

Non, mais Meta a retiré ou regroupé beaucoup d'options de ciblage détaillé, et les exclusions par intérêts ou comportements ont disparu en 2025. D'après ces mêmes sources spécialisées, des ensembles de publicités qui utilisaient encore des options retirées ont cessé de diffuser à partir du 15 janvier 2026 tant qu'ils n'étaient pas modifiés. Si un ancien ensemble a décroché d'un coup, c'est un point à vérifier avant d'accuser vos créations.

Un intérêt reste utile comme **information** : il dit à Meta « voici le type de personnes qui m'intéresse ». Il est surtout utile pour un produit très spécifique ou une boutique qui démarre sans historique.

## Un lookalike sert-il encore à quelque chose ?

Oui, comme suggestion de qualité, à condition de choisir la bonne source. Un lookalike construit sur vos acheteurs récents ou vos clients à forte valeur donne une indication solide. Un lookalike construit sur les visiteurs du site ou sur de l'engagement sur Instagram donne une indication floue.

Règles que j'applique :

- source = acheteurs, idéalement avec leur valeur ;
- liste mise à jour régulièrement (via la synchronisation du pixel et de l'API plutôt qu'un fichier envoyé une fois) ;
- jamais plusieurs lookalikes se chevauchant dans des ensembles séparés : ils se concurrencent aux enchères.

La taille minimale de la source et les pourcentages disponibles évoluent : consultez l'aide de Meta au moment de la création plutôt que de vous fier à un chiffre figé.

## Faut-il exclure ses clients existants ?

Cela dépend de votre objectif. Si vous voulez acquérir de nouveaux clients, excluez vos acheteurs récents via une audience personnalisée. Si votre catalogue se rachète souvent (consommables, cosmétiques), exclure tous vos clients peut vous priver de ventes faciles.

Mon approche : une exclusion limitée dans le temps (par exemple les acheteurs des 30 ou 60 derniers jours selon la fréquence de rachat de vos produits), puis un test avec et sans exclusion. Cette logique est la même que celle décrite dans Advantage+ ventes, où la séparation nouveaux clients et clients existants conditionne la lecture du ROAS.

## Exemple : tester large contre intérêts

Boutique fictive de décoration, budget de test de 40 € par jour par ensemble, même créations, même période de 14 jours.

- Ensemble A : large, audience Advantage+ sans suggestion.
- Ensemble B : mêmes réglages, avec en suggestion un lookalike d'acheteurs et deux intérêts décoration.

Avec un panier moyen de 90 € et une marge de 40 %, soit 36 € de marge par commande, le coût par achat maximal pour l'équilibre est de 36 € (voir [calculer son ROAS cible](/blog/calculer-roas-cible-rentabilite)). Le critère de décision : lequel donne un coût par achat sous 36 €, avec un nombre d'achats suffisant pour que la comparaison ait un sens ? Si l'écart est faible ou si les volumes sont trop bas, restez sur le large, plus simple à gérer.

Ces chiffres sont fictifs. L'important est la méthode : une seule variable change, la durée et les créations sont identiques.

Les créations pèsent plus lourd que l'audience dans ce système : voir [combien de créas tester](/blog/combien-de-creas-tester-meta-ads). Et si votre budget est inférieur à 1 000 € par mois, la règle est encore plus simple : [un seul ensemble, ciblage large](/blog/meta-ads-petit-budget).

Pour auditer votre structure d'audiences, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Le ciblage large est-il meilleur que les intérêts ?
Pas universellement. Il fonctionne bien quand le signal de conversion est fiable et que les créations sont variées. Pour un produit de niche ou un compte sans historique, une suggestion d'intérêts peut aider au démarrage.

### Puis-je encore exclure des intérêts ?
Non, les exclusions par intérêts et comportements ont été retirées en 2025. Les exclusions d'audiences personnalisées (clients, par exemple) restent disponibles.

### Quelle est la meilleure source pour un lookalike ?
Une liste d'acheteurs, idéalement pondérée par la valeur des commandes. Évitez les sources d'engagement large comme tous les visiteurs ou tous les abonnés.

### Est-ce que Google fonctionne de la même façon ?
Pas tout à fait : sur Google, vous captez une demande exprimée par une recherche. La comparaison des deux logiques est détaillée dans Facebook Ads ou Google Ads : par où commencer.

## À lire aussi

- [Advantage+ ventes : le guide pour e-commerçants](/blog/advantage-plus-shopping-guide) : la campagne où l'audience Advantage+ s'applique.
- [Retargeting Meta après iOS 14](/blog/retargeting-meta-ads-apres-ios) : ce qui reste des audiences de visiteurs.
- [ChatGPT Ads ou Meta Ads](/blog/chatgpt-ads-ou-meta-ads) : comment se compare la logique de ciblage des deux canaux.
