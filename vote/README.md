# EL KADAOUI Nour-EL Hoda 

# Projet 1 de Vote : 

# Installation 

- Cloner le projet : 

```
git clone git@gitlab-etu.fil.univ-lille.fr:nourelhoda.elkadaoui.etu/jsfs_elkadaoui_nour-el_hoda.git
```
- Installer les dépendances : 

```
cd server
npm install 
npm install socket.io

cd ../client
npm install
```

- Construire le client avec Weboack

```
cd client 
npm run build
```

- Lancer le serveur 

```
cd ../server
node server.js
```
Le serveur démarre sur http://localhost:8080/


# Utilisation 

- Acceder aux differentes pages du projet : 
```
   - Page d'acceuil -> http://localhost:8080/
   - Page Admin ->  http://localhost:8080/admin-vote
   - Page Votant -> http://localhost:8080/votant 
   - Page Info -> http://localhost:8080/info 
```