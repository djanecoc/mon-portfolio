# Guide de Déploiement sur Hostinger (Sous-domaine)

Votre portfolio est prêt ! Voici les étapes pour le mettre en ligne sur un sous-domaine de votre hébergement Hostinger (ex: `portfolio.votre-site.com`).

## 1. Préparer les fichiers (Build)
J'ai lancé la commande de "build" pour transformer votre code en fichiers prêts pour le web.
Ces fichiers se trouvent dans le dossier local :
`c:\Users\KVP\Desktop\mon portfolio\frontend\dist`

## 2. Créer le Sous-domaine chez Hostinger
1. Connectez-vous à votre compte *dna*Hostinger**.
2. Allez dans **Sites Internet** (Websites) et cliquez sur **Gérer** à côté de votre domaine principal.
3. Cherchez la section **Domaines** ou **Sous-domaines** dans le menu de gauche.
4. Créez un nouveau sous-domaine, par exemple : `portfolio`.
   - Cela créera un dossier spécial dans votre gestionnaire de fichiers, souvent sous :
     `domains/votre-domaine.com/public_html/portfolio` OU `public_html/portfolio`

## 3. Uploader les fichiers
1. Allez dans le **Gestionnaire de Fichiers** (File Manager) sur Hostinger.
2. Naviguez vers le dossier de votre nouveau sous-domaine.
3. **Supprimez** le fichier `default.php` s'il existe.
4. Cliquez sur **Upload** (bouton avec une flèche vers le haut).
5. Sélectionnez **tous les fichiers** qui sont DANS votre dossier `dist` local :
   - Le fichier `index.html`
   - Le dossier `assets`
   - Le fichier `.htaccess` (que j'ai ajouté pour gérer la navigation)
   - Vos images (`profile.jpg`, dossier `projects`, etc.)
6. Une fois l'upload terminé, c'est bon !

## 4. Vérification
Ouvrez votre navigateur et allez sur `portfolio.votre-site.com`.
Votre site devrait s'afficher !

### Note Importante sur la Navigation (Routes)
Si vous naviguez sur le site (ex: aller sur un projet) et que vous **rafraîchissez la page**, il ne faut pas avoir d'erreur 404.
C'est à ça que sert le fichier `.htaccess` que j'ai inclus. Il redirige toutes les pages vers `index.html` pour que React gère l'affichage.

Si vous avez une erreur 404 en rafraîchissant une page interne :
Vérifiez que le fichier `.htaccess` est bien présent à la racine de votre sous-domaine.
