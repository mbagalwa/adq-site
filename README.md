# Retrouvailles de l’ADQ

Site statique construit avec [Cecil](https://cecil.app).

## Prévisualiser

```bash
php cecil.phar serve
```

## Déployer

1. Dans `cecil.yml`, remplacer `baseurl: /` par l’adresse publique, par exemple `https://exemple.com`.
2. Construire le site :

```bash
php cecil.phar build
```

3. Publier le contenu du dossier `_site/`.

L’image de partage est `assets/preview.jpg`. Le titre et le texte affichés lors du partage viennent de `pages/index.md`.
