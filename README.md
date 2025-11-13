### Équipe `14` - MonaDev

IL FAUT ABSOLUMENT RECUPERER LE CODE DU FRONTEND ET BACKEND DES BRANCHES RESPECTIVES ET PAS DE LA BRANCHE MASTER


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

Les parties frontend et le backend du projet se trouvent dans les branches frontend et backend. Avec un README spécifique à chacun.

---
README du frontend : 
# **<span style="color: #D4A373;">Mona</span>** - Plateforme de gestion des monuments et événements

## **<span style="color: #B08968;">À propos</span>**
Mona est une application qui connecte les **<span style="color: #D4A373;">propriétaires de monuments historiques</span>**, les **<span style="color: #D4A373;">prestataires d’événements</span>**, et les **<span style="color: #D4A373;">visiteurs</span>**, facilitant la découverte et la valorisation du patrimoine. La plateforme offre des fonctionnalités adaptées à chaque type d'utilisateur pour simplifier la communication et la gestion des événements.

---

## **<span style="color: #B08968;">Fonctionnalités principales</span>**

### **<span style="color: #D4A373;">Pour les visiteurs :</span>**
- **<span style="color: #B08968;">Réservation simplifiée :</span>** Naviguez sur le site pour découvrir et réserver des monuments ou événements.
- **<span style="color: #D4A373;">Calendrier personnel :</span>** Consultez vos réservations en un coup d’œil.

### **<span style="color: #D4A373;">Pour les propriétaires de monuments :</span>**
- **<span style="color: #B08968;">Ajout de monuments :</span>** Publiez votre monument après vérification.
- **<span style="color: #D4A373;">Gestion des événements :</span>** Acceptez ou refusez les demandes de prestataires.

### **<span style="color: #D4A373;">Pour les prestataires d’événements :</span>**
- **<span style="color: #B08968;">Ajout d’événements :</span>** Proposez des activités sur les monuments disponibles.
- **<span style="color: #D4A373;">Gestion des incohérences :</span>** Corrigez directement les erreurs dans l'interface.

---

## **<span style="color: #B08968;">Scénarios d'utilisation</span>**

### **<span style="color: #D4A373;">1. Visiteur</span>**
1. Accédez au site en tant qu'invité.
2. Recherchez un monument et cliquez sur **<span style="color: #B08968;">"Réserver"</span>**.
3. Connectez-vous ou créez un compte pour finaliser la réservation.
4. Consultez vos réservations dans votre calendrier.

### **<span style="color: #D4A373;">2. Propriétaire</span>**
1. Connectez-vous au site.
2. Cliquez sur **<span style="color: #B08968;">"Devenir propriétaire"</span>** pour publier un monument.
3. Soumettez une pièce officielle (facture d'eau, électricité, etc.) pour vérification.
4. Gérez vos monuments et événements depuis votre tableau de bord.

### **<span style="color: #D4A373;">3. Prestataire</span>**
1. Créez un compte avec votre <span style="color: #B08968;">numéro de SIRET</span>.
2. Accédez à la page de gestion des évènements et cliquez pour créer un nouvel évènement.
3. Remplir le formulaire pour créer un évènement.
4. Recherchez des monuments correspondant à vos besoins et finalisez votre nouvel évènement.

---

## **<span style="color: #B08968;">Informations de connexion</span>**

### **<span style="color: #D4A373;">Visiteur</span>**
- **Email :** visiteur@email.fr

### **<span style="color: #D4A373;">Administrateur</span>**
- **Email :** administrateur@email.fr

### **<span style="color: #D4A373;">Prestataire</span>**
- **Email :** prestataire@email.fr

### **<span style="color: #D4A373;">Propriétaire</span>**
- **Email :** proprietaire@email.fr

- **Mot de passe pour tous les utilisateurs :** 123

Ces identifiants sont prévus pour faciliter les tests.

---

## **<span style="color: #B08968;">Améliorations à venir</span>**
- Scénarios de tests plus élaborés.
- Documentation de l'architecture logicielle.
- Checklist sécurité.
- Ajout de captures d'écran des meilleures interfaces.
- Évaluation des membres.

---

## **<span style="color: #B08968;">Technologies utilisées</span>**

### **Frontend :**
- **<span style="color: #D4A373;">ReactJS</span>** pour l'interface utilisateur.

### **Backend :**
- API RESTful en **PHP**, accessible depuis `http://192.168.14.220:81/back/index.php/<entite>`.


## **<span style="color: #B08968;">Connexion aux machines virtuelles</span>**

### **<span style="color: #D4A373;">VM Postgres (Debian)</span>**
- **Adresse IP :** `192.168.14.220:81`
- **Utilisateur :** `mona-dev`
- **Mot de passe :** `2g(9K,9j;js3GH`

### **<span style="color: #D4A373;">VM Apache (Debian)</span>**
- **Adresse IP :** `192.168.14.120`
- **Utilisateur :** `mona-dev`
- **Mot de passe :** `2g(9K,9j;js3GH`

Pour se connecter via SSH :
```bash
ssh mona-dev@192.168.14.120


Exemples d'endpoints :
- **GET /utilisateurs** : Récupère tous les utilisateurs.
  ```json
  [
    {
      "id": 1,
      "login": "admin",
      "nom": "Dupont",
      "prenom": "Marie",
      "email": "admin@example.com",
      "role": "Admin"
    }
  ]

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
