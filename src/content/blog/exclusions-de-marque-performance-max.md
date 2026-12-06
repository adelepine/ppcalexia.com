---
title: "Exclusions de marque dans Performance Max : pourquoi et comment"
description: "Les exclusions de marque empêchent Performance Max de dépenser sur votre nom de marque. Voici pourquoi les activer, où les trouver et les pièges à éviter."
date: 2026-12-07
categorie: "Google Ads"
---

Votre campagne Performance Max affiche un ROAS superbe, mais une part de ses ventes vient peut-être de personnes qui tapaient déjà le nom de votre boutique. Les **exclusions de marque** (brand exclusions) permettent d'interdire à Performance Max d'enchérir sur ces recherches, pour que la campagne serve à trouver de nouveaux acheteurs et non à récupérer des clients déjà acquis. Elles se règlent au niveau de chaque campagne, à partir d'une liste de marques créée dans le compte. C'est l'un des premiers points que je contrôle dans un [audit de compte e-commerce](/blog/audit-google-ads-ecommerce).

**En bref :**

- Une exclusion de marque bloque les requêtes liées à une marque (la vôtre, celle d'un concurrent, d'un partenaire) sur l'inventaire Search et Shopping de Performance Max.
- Elle est plus fiable que les mots-clés négatifs, car elle gère les fautes de frappe et les écritures dans d'autres alphabets.
- Elle améliore la lecture de la campagne, mais le ROAS affiché baissera presque toujours : c'est normal, et c'est même le but.
- Gardez la marque dans une campagne dédiée, à coût maîtrisé. Voir [faut-il garder une campagne de marque](/blog/campagne-de-marque-google-ads-ecommerce).

## Pourquoi Performance Max se nourrit-il de votre trafic de marque ?

Performance Max cherche les conversions les moins chères, et les recherches sur votre nom de marque en sont la source la plus facile. Un client qui tape « maison lumen lampe céramique » est déjà décidé : il convertit presque à coup sûr, et pour un faible coût par clic. L'algorithme apprend vite à y aller.

Le problème n'est pas que ces ventes soient fausses. Elles existent. Le problème est qu'elles **gonflent le ROAS** de la campagne et masquent ce que Performance Max fait réellement en prospection. Google le reconnaît dans sa documentation : les exclusions de marque aident à obtenir une vision plus claire du potentiel de prospection de la campagne.

Mon avis : si votre notoriété est déjà décente, c'est la première chose que je vérifie dans un compte.

## Comment fonctionnent les exclusions de marque ?

Vous créez une liste de marques dans le compte, puis vous l'appliquez à une ou plusieurs campagnes. Selon l'aide Google Ads, pour Performance Max, l'exclusion s'applique à l'inventaire Search, Shopping et YouTube search, et elle ne touche pas Display ou Discover.

Trois points à connaître :

1. **Une liste peut contenir plusieurs marques** : la vôtre, ses variantes, celles de vos concurrents ou de vos partenaires.
2. **Les fautes et les autres écritures sont couvertes.** C'est la différence avec un mot-clé négatif : vous n'avez pas à lister « lumen », « lumenn », « loumen ». Google précise toutefois que des requêtes qui contiennent seulement un mot de la marque ne sont bloquées que si elles y renvoient clairement.
3. **Une case permet de garder les annonces Shopping.** Elle s'appelle « Autoriser les annonces Shopping sur les recherches qui mentionnent des marques exclues » dans l'interface en anglais (« Allow Shopping ads on searches that mention excluded brands »).

Cette dernière option change tout pour un e-commerçant. Vous pouvez bloquer les annonces textuelles sur votre marque (souvent chères et peu utiles) et garder la fiche produit avec photo et prix, qui est un bon résultat pour le client.

## Exclusions de marque ou mots-clés négatifs : lequel choisir ?

Pour la marque, les exclusions sont préférables ; les mots-clés négatifs restent utiles pour le reste. Voici le comparatif tiré de la documentation Google sur Performance Max :

| | Mots-clés négatifs de compte | Mots-clés négatifs de campagne | Exclusions de marque (campagne) |
|---|---|---|---|
| Limite documentée | 1 000 | 10 000 | Liste de marques, à appliquer par campagne |
| Variantes proches | Non gérées | Non gérées | Fautes et écritures étrangères gérées |
| Option Shopping | Non | Non | Oui, on peut garder les annonces Shopping |
| Usage typique | Requêtes hors sujet | Requêtes hors sujet par campagne | Votre marque, concurrents, partenaires |

Source : [Google Ads Help, réponses aux questions sur Performance Max](https://support.google.com/google-ads/answer/14587068?hl=en). Pour construire votre liste de négatifs, voyez aussi [les mots-clés négatifs Shopping](/blog/mots-cles-negatifs-shopping-ecommerce).

## Où les activer, pas à pas ?

Le chemin décrit par l'aide Google Ads est le suivant. Les libellés bougent régulièrement, donc l'option peut s'appeler « Paramètres supplémentaires » ou « Autres paramètres » selon votre version :

1. Ouvrez **Campagnes**, puis l'onglet **Paramètres** et sélectionnez la campagne Performance Max.
2. Descendez jusqu'à **Paramètres supplémentaires**, puis cliquez sur **Exclusions de marque**.
3. Choisissez une liste existante ou créez-en une avec **Nouvelle liste de marques**.
4. Décidez de cocher ou non l'autorisation des annonces Shopping sur les marques exclues.
5. Enregistrez, puis notez la date dans votre journal de modifications.

Vous pouvez aussi appliquer une liste à plusieurs campagnes d'un coup, depuis l'onglet Paramètres de la liste des campagnes (Modifier, puis Modifier les marques).

## Combien cela change-t-il ? Un exemple chiffré

Exemple fictif : une boutique de décoration, « Maison Lumen », dépense 6 000 € par mois dans une campagne Performance Max. Le tableau de bord indique 24 000 € de chiffre d'affaires, soit un ROAS de 4.

Supposons que l'analyse des termes de recherche montre qu'une partie de ces ventes vient de requêtes de marque : 9 000 € de chiffre d'affaires pour 1 000 € de dépense (chiffres inventés pour l'illustration). Après exclusion de la marque, la campagne ne contient plus que :

- 5 000 € de dépense,
- 15 000 € de chiffre d'affaires,
- un ROAS de **3**.

Le ROAS a chuté de 4 à 3 sans que rien ne se dégrade. Les 9 000 € de ventes de marque n'ont pas disparu : ils doivent maintenant être captés par une campagne dédiée, plus économe. C'est pour cela que je compare toujours le résultat total du compte avant et après, et non la seule campagne. Pour savoir si ces ventes de marque auraient eu lieu sans publicité, regardez l'incrémentalité de Google Ads.

## Quels pièges éviter ?

L'erreur la plus fréquente est d'exclure sa marque sans filet. Voici mes règles :

- **Ne coupez jamais la marque sans campagne de remplacement** (Search marque, ou Shopping standard). Sinon un concurrent peut prendre la place.
- **Surveillez le chiffre d'affaires total**, pas seulement le ROAS de Performance Max. Un indicateur plus global comme le [MER](/blog/mer-roas-blended) évite de se tromper.
- **Attendez la fin de l'apprentissage** avant de juger : l'exclusion peut déclencher une nouvelle phase.
- **Excluez avec discernement les concurrents.** Cela évite de payer pour des clics peu qualifiés, mais ne le faites qu'après avoir regardé les termes réels.
- **Revoyez la liste tous les trimestres** : changement de gamme, sous-marques, nouveaux partenaires.

Une fois la marque isolée, la campagne a besoin d'être structurée par ce qu'elle doit vraiment vendre : c'est le sujet de mon guide pour [structurer vos campagnes Performance Max](/blog/structurer-performance-max-ecommerce). Et pour orienter ensuite le budget vers de nouveaux acheteurs, lisez l'acquisition de nouveaux clients dans Performance Max.

Si vous voulez que je regarde la part de votre trafic de marque dans Performance Max, [prenez rendez-vous avec moi](https://calendly.com/alexia-delepine/rencontrer-un-consultant-make-sense-a).

## Questions fréquentes

### Les exclusions de marque s'appliquent-elles à tous les canaux de Performance Max ?

Non. Selon l'aide Google Ads, elles concernent l'inventaire Search et Shopping (et la recherche YouTube). Display, Discover et Gmail ne sont pas visés, ce qui est cohérent : ces canaux ne répondent pas à une requête de marque.

### Puis-je exclure ma propre marque et garder mes annonces Shopping ?

Oui, c'est précisément l'intérêt de la case dédiée aux annonces Shopping. Vous bloquez les annonces textuelles sur votre nom, et vos fiches produits continuent de s'afficher sur ces recherches.

### Les exclusions de marque remplacent-elles les mots-clés négatifs ?

Non, elles les complètent. Les exclusions servent aux marques, les négatifs aux requêtes hors sujet (« gratuit », « occasion », « notice »). Google indique d'ailleurs que les exclusions sont préférables pour bloquer le trafic de marque.

### Mon ROAS va-t-il baisser si je les active ?

Probablement, car vous retirez les ventes les plus faciles. C'est un changement de lecture, pas une perte de performance. Jugez le résultat sur le chiffre d'affaires et la marge totale du compte.

## À lire aussi

- [Incrémentalité : savoir si Google Ads apporte de vraies ventes](/blog/incrementalite-google-ads) pour vérifier si vos ventes de marque auraient eu lieu sans publicité.
- [Shopping standard ou Performance Max](/blog/shopping-standard-ou-performance-max) pour choisir le bon type de campagne selon votre catalogue.
- [Nouveaux clients dans Performance Max](/blog/nouveaux-clients-performance-max) pour orienter la campagne vers l'acquisition.
