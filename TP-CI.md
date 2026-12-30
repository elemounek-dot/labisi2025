# TP GitHub Actions — Intégration continue

## Résultat du TP

Deux versions du projet ont été extraites avec Git dans des dossiers propres sous Windows. Les journaux dans logs/ proviennent des exécutions locales. Le workflow cible Ubuntu sur GitHub. Aucun dépôt distant n’était connecté pour tester les actions hébergées.

| Étape | Essai 1 · 6e51877 | Essai 2 · 64426d1 |
|---|---|---|
| Initialisation | Node.js 24.24.0 | Node.js 24.24.0 |
| Récupération | Version volontairement erronée | Version corrigée |
| Build | Module JavaScript généré et importé | Module généré et importé |
| Tests | 2 réussites, 1 échec, code 1 | 3 réussites, 0 échec |
| Packaging | Ignoré | calcul.tar.gz contient calcul.mjs |

## Lecture des logs

Dans logs/01-echec.txt, le premier test affiche « actual: -1 » et « expected: 5 ». La fonction exécutait 2 − 3. Les deux autres cas utilisent zéro comme deuxième argument et ne détectent donc pas cette erreur. Dans src/calcul.ts, la seule correction est le remplacement de return a - b; par return a + b;.

Dans logs/02-succes.txt, les compteurs « pass 3 » et « fail 0 » confirment la correction sans modification des tests. Le dernier bloc liste le module présent dans le paquet. L’avertissement ExperimentalWarning concerne la suppression des annotations TypeScript par Node.js. Le build ne vérifie pas les types.

## Reproduire sur GitHub

1. Extraire le ZIP. Placer le projet à la racine d’un dépôt GitHub en conservant le dossier .github et son fichier workflows/ci.yml.
2. Pour commencer par l’échec, remplacer le signe + par - dans src/calcul.ts. Enregistrer et pousser ce premier commit.
3. Dans Actions → CI, ouvrir l’exécution puis le job validation. Déplier chaque étape. Dans Tests, repérer la valeur obtenue et la valeur attendue. Vérifier que Packaging et Publication sont ignorés.
4. Remettre le signe + et pousser le correctif. Ouvrir la nouvelle exécution et vérifier les trois tests. Télécharger calcul dans la section Artifacts du résumé.

## Rejouer localement avec Node.js 24 et tar

Exécuter les commandes dans l’ordre à la racine du projet et s’arrêter au premier code de sortie non nul.

    node -v
    node build.mjs
    node --test --test-reporter=tap tests/calcul.test.mjs
    tar -czf calcul.tar.gz -C dist calcul.mjs
    tar -tzf calcul.tar.gz
