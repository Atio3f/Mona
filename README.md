A faire :

Ajouter Login + mdp tous les users
Tests
Archi logiciel
Checklist sécu
2 Captures meilleures interfaces
Evaluer les membres (on s'aime tous)


# **<span style="color: #D4A373;">Mona</span>** - Plateforme de gestion des monuments et événements

## **<span style="color: #B08968;">À propos</span>**
Mona est une application qui connecte les **<span style="color: #D4A373;">propriétaires de monuments historiques</span>**, les **<span style="color: #D4A373;">prestataires d’événements</span>**, et les **<span style="color: #D4A373;">visiteurs</span>**, facilitant la découverte et la valorisation du patrimoine. La plateforme offre des fonctionnalités adaptées à chaque type d'utilisateur pour simplifier la communication et la gestion des événements.

---

## **<span style="color: #B08968;">Fonctionnalités principales</span>**
### **<span style="color: #D4A373;">Pour les visiteurs :</span>**
- **<span style="color: #B08968;">Réservation simplifiée :</span>** Naviguez sur le site pour découvrir et réserver des monuments ou événements.
- **<span style="color: #D4A373;">Calendrier personnel :</span>** Consultez vos réservations en un coup d’œil.

### **<span style="color: #D4A373;">Pour les propriétaires de monuments :</span>**
- **<span style="color: #B08968;">Ajout de monuments :</span>** Devenez propriétaire et publiez votre monument après vérification.
- **<span style="color: #D4A373;">Gestion des événements :</span>** Acceptez ou refusez les demandes de prestataires.

### **<span style="color: #D4A373;">Pour les prestataires d’événements :</span>**
- **<span style="color: #B08968;">Ajout d’événements :</span>** Proposez des activités sur les monuments disponibles.
- **<span style="color: #D4A373;">Gestion des erreurs :</span>** Corrigez les incohérences directement dans l'interface.

---

## **<span style="color: #B08968;">Scénarios d'utilisation</span>**
### **<span style="color: #D4A373;">1. Visiteur</span>**
1. Accède au site en tant qu'invité.
2. Recherche un monument et clique sur **<span style="color: #B08968;">"Réserver"</span>**.
3. Se connecte ou crée un compte pour finaliser la réservation.
4. Vérifie ses réservations dans son calendrier.

### **<span style="color: #D4A373;">2. Propriétaire</span>**
1. Accède au site et se connecte.
2. Clique sur **<span style="color: #B08968;">"Devenir propriétaire"</span>** pour publier un monument.
3. Soumet une pièce d’identité pour vérification.
4. Accède à son tableau de bord pour gérer ses monuments et événements.

### **<span style="color: #D4A373;">3. Prestataire</span>**
1. Crée un compte en fournissant son **<span style="color: #B08968;">numéro de SIRET</span>**.
2. Propose un événement pour un monument spécifique.
3. Gère les contre-propositions des propriétaires.
4. Vérifie ses événements validés dans son calendrier.

---

## **<span style="color: #B08968;">Technologies utilisées</span>**
- **Frontend :** *<span style="color: #D4A373;">ReactJS</span>* pour l'interface utilisateur.
- **Backend :** L'application utilise une API RESTful en **PHP**, accessible depuis `http://82.165.56.139/MonaApi/data/backJP/api.php/<entite>` pour interagir avec les données des utilisateurs, événements et monuments. Voici quelques exemples :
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
      ```
    - **POST /monuments** : Ajoute un nouveau monument.
      ```json
      {
        "nom": "Cathédrale Notre-Dame",
        "commune": "Paris",
        "latitude": 48.852968,
        "longitude": 2.349902,
        "description": "Une célèbre cathédrale gothique."
      }
      ```
    - Tous les endpoints acceptent et renvoient des données au format JSON.
    - Consultez la [documentation API complète](http://82.165.56.139/MonaApi/data/backJP/api.php) pour plus d'informations.

---

## **<span style="color: #D4A373;">Installation et configuration</span>**
1. **<span style="color: #B08968;">Clonez le projet :</span>**
   ```bash
   git clone https://github.com/votre-repo/monadev.git
   ```
2. **<span style="color: #D4A373;">Installez les dépendances :</span>**
   ```bash
   npm install
   ```
3. **<span style="color: #B08968;">Lancez le projet :</span>**
   ```bash
   npm start
   ```

---

## **<span style="color: #B08968;">Aperçu de l'interface</span>**
- Une interface utilisateur accessible et optimisée pour tous les appareils.
- **<span style="color: #D4A373;">Pop-ups interactives</span>** pour guider les utilisateurs.
- **<span style="color: #B08968;">Calendriers personnalisés</span>** pour la gestion des réservations.

---

## **<span style="color: #D4A373;">Équipe de développement</span>**
- **<span style="color: #B08968;">MonaDev Groupe 14</span>**

### Membres de l'équipe :
- *Nom* : **Yani DJOUDAD**  
  *Email* : *Yani.Djoudad@etu.univ-grenoble-alpes.fr*


- *Nom* : **Yani DJOUDAD**  
  *Email* : *Yani.Djoudad@etu.univ-grenoble-alpes.fr*
---
