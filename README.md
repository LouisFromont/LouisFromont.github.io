# Louis Fromont · Engineering portfolio

Portfolio en anglais et en français. L’anglais est la langue de la racine du site, le français est accessible sous `/fr/`. Le sélecteur EN / FR ouvre la page équivalente. Le site est généré avec Node.js sans dépendances npm. L’accueil s’ouvre avec ses rubriques repliées. Sur l’accueil, les liens du menu déplient la rubrique correspondante.

## Aperçu local

Avec Node.js 22 ou supérieur, à la racine du dépôt :

```sh
npm run dev
```

Ouvrir http://127.0.0.1:4173/. Relancer la commande après une modification. `npm run build` génère directement les fichiers publiables dans `dist/`. Pour un aperçu hors ligne, ouvrir `dist/index.html` dans un navigateur. Les liens entre pages fonctionnent aussi en mode fichier.

## Modifier le contenu

- [content/profile.mjs](content/profile.mjs) contient le profil, les contacts, les expériences, les études, les compétences et les CV.
- [content/projects.mjs](content/projects.mjs) contient les cartes et leurs pages de détail. Le premier projet est mis en avant sur l’accueil. Garder les identifiants `slug` stables pour préserver les liens.
- [content/fr.mjs](content/fr.mjs) contient le texte français. Ajouter ou mettre à jour l’entrée associée quand le contenu anglais change, en utilisant le même identifiant de projet, nom d’organisation, établissement ou libellé de compétence. Les médias, liens et données communes restent dans les fichiers de base. Les libellés de navigation et de boutons sont dans [src/labels.mjs](src/labels.mjs).
- [CONTENT_TODO.md](CONTENT_TODO.md) liste les médias, documents et informations à compléter.

Placer les fichiers approuvés pour publication dans `public/media/`, puis renseigner leurs chemins à partir de `public/` dans le contenu. Préférer des images WebP ou AVIF adaptées à leur taille d’affichage, retirer les métadonnées sensibles et fournir un texte alternatif. Une image peut aussi définir des variantes pour servir des fichiers plus légers sur téléphone.

```js
{
  type: 'image',
  src: 'media/project-1280.webp',
  width: 1280,
  height: 720,
  alt: 'Description in English',
  caption: 'Optional caption',
  fr: { alt: 'Description en français', caption: 'Légende facultative' },
  variants: [
    { src: 'media/project-640.webp', width: 640 },
    { src: 'media/project-1280.webp', width: 1280 },
  ],
}
```

Pour une vidéo, utiliser `{ type: 'video', src: 'media/demo.mp4', label: 'Accessible title', poster: 'media/demo.webp', captions: 'media/demo.en.vtt', caption: 'Optional caption' }`. L’image d’affiche et la légende sont facultatives. Fournir des sous-titres WebVTT si la bande sonore apporte de l’information. Ajouter les données et le contexte des résultats dans `results`, et les extraits de code autorisés dans `snippets` avec `{ label, code }`.

Pour les CV, renseigner `profile.resumes.en` et, si disponible, `profile.resumes.fr`. Pour un dépôt vérifié accessible publiquement, renseigner `repository: { visibility: 'public', url: 'https://github.com/owner/repository' }`. Laisser `repository` à `null` ou à `{ visibility: 'private' }` selon le cas.

Pour un PDF de projet approuvé pour diffusion, ajouter une entrée `{ src: 'media/projet/resultats.pdf', title: 'Titre du document', lang: 'fr' }` dans `documents`. Avec deux versions, déclarer la fiche française dans la traduction du projet. Les originaux et rapports de travail peuvent rester dans le dossier `Site/content/`, en dehors du dépôt.

## Publication GitHub Pages

Créer un nouveau dépôt public vide dans le compte GitHub souhaité, pousser la branche `main`, puis sélectionner **Settings → Pages → Build and deployment → Source → GitHub Actions**. Si le premier lancement est intervenu avant ce réglage, relancer le workflow depuis l’onglet **Actions**. Le workflow publie uniquement `dist/`. Il utilise l’URL fournie par GitHub Pages pour les balises canoniques, les métadonnées Open Graph et le plan du site. La valeur de `profile.siteUrl` sert de repli pour une compilation hors CI.

[Documentation GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
