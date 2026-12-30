# TP GitHub Actions · lab1

Le projet contient la version corrigée. Ouvrir TP-CI.md pour lire le compte rendu et reproduire les deux essais. Les journaux locaux se trouvent dans logs/ et le paquet validé dans exemple/.

Le workflow se trouve dans .github/workflows/ci.yml. Conserver ce dossier caché à la racine du projet. La destination prévue est la branche lab1 de moisawade/labisi2025. Cette archive ne modifie aucun dépôt distant.

## Vérification rapide avec Node.js 24

Depuis le dossier extrait, exécuter chaque commande dans l’ordre. Aucun paquet npm à installer.

    node build.mjs
    node --test --test-reporter=tap tests/calcul.test.mjs
    tar -czf calcul.tar.gz -C dist calcul.mjs
    tar -tzf calcul.tar.gz

Résultat attendu après correction — trois tests réussis et un fichier calcul.mjs dans le paquet.
