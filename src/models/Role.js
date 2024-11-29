class Role {
    constructor(id, name, description = '') {
      this.id = id;
      this.name = name; // Exemples : "gestionnaire", "organisateur", "client", "administrateur"
      this.description = description;
      this.permissions = []; // Liste des permissions associées
    }
  
    // Méthode pour ajouter une permission au rôle
    addPermission(permission) {
      this.permissions.push(permission);
    }
  
    // Méthode pour vérifier si le rôle possède une permission spécifique
    hasPermission(permissionName) {
      return this.permissions.some((permission) => permission.name === permissionName);
    }
  }
  
export default Role;