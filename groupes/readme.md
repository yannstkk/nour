# Nour-EL Hoda EL KADAOUI 

## Commandes pour les installations : 

côté client : 
```
npm init
```
``` 
npm install webpack webpack-cli --save-dev  
```

côté server : 
```
npm init
```
```
npm install morgan 
npm install cookie-parser
```
``` 
npm install express-generator --global 
```
```
npm install mongoose --save 
```
```
mongod --dbpath dbData 
mongosh 
```

## Les commandes pour configurer le projet 

- Se dériger vers le dossier client : 
```
cd client 
```

- Charger les fichiers de dépendance : 
```
npm run build 
```

- Se diriger vers le dossier server : 
```
cd ../server 
```

- Lancer le server de BDD
```
mongod --dbpath dbData 
```

- Charger les deux bases de données déjà définie dans un fichier 
```
 mongoimport --db studentsBase --collection students --file ./misc/student.json --jsonArray
```

```
 mongoimport --db studentsBase --collection groups --file ./misc/groups.json --jsonArray
```

- Lancer le server : 
```
node app.js 
```

- L'URL de la page à ouvrir : 
```
http://localhost:3000/
```

## Détail des API REST
Pour gerer les API REST, j'ai créé deux routes qui correspondent aux deux base de données.

L'une pour les étudiants avec le route `/routerest` et une vers les groupes `/grouprest` ce qui me permet de gérer l'ajout, la suppression, la modification, ....

Ensuite, j'ai défini des routes pour les deux, qui appellent des fonctions de controllers qui permettent d'ajouter, supprimer et autres avec POST, DELETE, ....
Ce sont les fichiers `grouprest.route.js` et `studentrest.route.js` qui gèrent les groupes et `grouprest.controllers.js` et `studentrest.controllers.js` qui emmetent les fonctions associées.

Après, c'est au niveau du client que la gestions des appels des fonctions se fait dans les scrips.

