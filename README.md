### Équipe `14` - MonaDev
BRANCHE : contient le build de l'application MonaDev
<dl>
<dt>Chef·fe projet</dt>
<dd>KRAINIK--SAUL Vladimir</dd>
<dt>Membres</dt>
<dd>

- Joshua ROGER
- Mathias FERNANDES
- Nils HUBERT
- Loan NICOLAS-DEMBA
- Yani DJOUDAD
- Raphaël BRES

</dd>

---

# SAÉ 3·01 (dépôt de rendu)

Ce dépôt est le dépôt de référence de votre équipe pour la SAÉ 3·01.
Vos rendus se feront en déposant tous les fichiers pertinents pour chaque itération ici.

Ce dépôt est organisé comme suit :
```console
rendus
├── docs/
│   ├── PHASE1_Gestion_de_projet-Manodev-Groupe14.pdf
│   ├── PHASE2_Gestion_de_projet-Manodev-Groupe14.pdf
│   └── README.md
├── .gitattributes
├── .gitignore
└── README.md
```

**Vous déposerez vos rendus textuel au format `pdf` dans le dossier `docs/`.<br>
Tout document textuel dans un autre format ne sera pas considéré.**


##### Fichiers particuliers

Les deux fichiers `.gitattributes` et `.gitignore` sont liés à la configuration de git.<br>
Vous pouvez modifier le fichier `.gitignore` en fonction des technologies utilisées et de l'organisation du dépôt choisie.<br>
Il est vivement déconseillé de modifier le fichier `.gitattributes`.

# Backend

- **URL** `http://82.165.56.139/MonaApi/data/back/pub/index.php/{nom table}`

**Méthodes**

- **`GET`** → permet de récupérer les données de la table
    - Avec `?colonne=valeur` on filtre la table sur cette colonne
- **`POST`** → permet d’insérer dans la table
    - les donnée sont en format json dans le body
    - il faut mettre toute les colonnes sauf ‘id’ qui est généré automatiquement
- **`PUT`** → permet d’update la table
    - les donnée sont en format json dans le body
    - il faut mettre toutes les colonnes, la ligne mise à jour est la ligne qui correspond à l’id
- **`DELETE`** → supprime une entré de la table
    - L’identifiant voulu dans le body en format json

**Format JSON**

```json
{
	"nom_colonne0": "string",
	"nom_colonne1": "bolean",
	"nom_colonne2": 0,
	"nom_colonne3": "01/01/01", // date
	"nom_colonne4": "string"    // pas de virgule à la fin
}
```

### Route `monument_evenement`

- **`GET`**
- **region →** récupère les monuments qui ont un propriétaire et sont dans une region qui contient la valeur passé
- **date_debut & date_fin →** récupère les monuments qui ont un propriétaire et son entre les valeurs passés
- **prix →** évènement moins chère que la valeur

### Route `event_category`

- **`GET`**
- renvoie les type d’événement existant