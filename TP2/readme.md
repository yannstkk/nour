# EL Kadaoui Nour-El Hoda #

#### TP2 

### Q8 : 

```
Vesrion 1 : 

Dans cette version comme , chaque client reçoit un nombre aléatoire entre 2 et 8 indépendant des autres clients connectés.
```
![image](chart/images/version1.png)

```
Vesrion 2 : 

Dans cette version, tous les clients connectés reçoivent le même nombre en même temps, généré globalement. Cela garantit la synchronisation des données entre tous les clients.
```
![image](chart/images/version2.png)

### Q9 : 

# Q9.1 & Q9.2

```
Que ce soit avec la version 1 (un timer par client) ou version 2 (un timer global pour tous les clients) , j'ai observé que le serveur continue à envoyer des messages même lorsque les clients se sont déconnéctés.
```

```
PS C:\Users\elkad\OneDrive\Bureau\jsfs_elkadaoui_nour-el_hoda\TP2\chart> node .\main.js
new connecion with id wpWl_eT8MffKdCG8AAAB
pong received from client (id : wpWl_eT8MffKdCG8AAAB)
new connecion with id icRMSK1ss2w7vB-XAAAD
envoie du nombre 7 au socket d'id wpWl_eT8MffKdCG8AAAB
pong received from client (id : icRMSK1ss2w7vB-XAAAD)
envoie du nombre 6 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 7 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 5 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 5 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 2 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 5 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 5 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 5 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 7 au socket d'id wpWl_eT8MffKdCG8AAAB
disconnection from wpWl_eT8MffKdCG8AAAB (user : client)
envoie du nombre 7 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 5 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 5 au socket d'id icRMSK1ss2w7vB-XAAAD
disconnection from icRMSK1ss2w7vB-XAAAD (user : client)
envoie du nombre 8 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 8 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 7 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 4 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 7 au socket d'id wpWl_eT8MffKdCG8AAAB
envoie du nombre 7 au socket d'id icRMSK1ss2w7vB-XAAAD
envoie du nombre 7 au socket d'id wpWl_eT8MffKdCG8AAAB
```
```
et c'est la même chose pour la version 2 !
```

# Q9.3 

```
le problème a été corrigé : 
```
```
PS C:\Users\elkad\OneDrive\Bureau\jsfs_elkadaoui_nour-el_hoda\TP2\chart> node .\main.js
new connecion with id tmOR727iAUWKjQm5AAAB
pong received from client (id : tmOR727iAUWKjQm5AAAB)
envoie du nombre 8 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 4 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 7 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 2 au socket d'id tmOR727iAUWKjQm5AAAB
new connecion with id _gYYif43eKKOgGHsAAAD
envoie du nombre 6 au socket d'id tmOR727iAUWKjQm5AAAB
pong received from client (id : _gYYif43eKKOgGHsAAAD)
envoie du nombre 8 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 4 au socket d'id _gYYif43eKKOgGHsAAAD
envoie du nombre 3 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 5 au socket d'id _gYYif43eKKOgGHsAAAD
envoie du nombre 2 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 8 au socket d'id _gYYif43eKKOgGHsAAAD
envoie du nombre 7 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 3 au socket d'id _gYYif43eKKOgGHsAAAD
envoie du nombre 2 au socket d'id tmOR727iAUWKjQm5AAAB
envoie du nombre 5 au socket d'id _gYYif43eKKOgGHsAAAD
disconnection from tmOR727iAUWKjQm5AAAB (user : client)
envoie du nombre 2 au socket d'id _gYYif43eKKOgGHsAAAD
envoie du nombre 3 au socket d'id _gYYif43eKKOgGHsAAAD
envoie du nombre 6 au socket d'id _gYYif43eKKOgGHsAAAD
disconnection from _gYYif43eKKOgGHsAAAD (user : client)

```