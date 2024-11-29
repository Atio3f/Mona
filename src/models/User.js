class User {
    constructor(id, username, email, passwordHash, roleId, createdAt = new Date(), lastLogin = null) {
      this.id = id;
      this.username = username;
      this.email = email;
      this.passwordHash = passwordHash;
      this.roleId = roleId;
      this.createdAt = createdAt;
      this.lastLogin = lastLogin;
      this.role = null; // Instance de Role associée
    }
  
    // Méthode pour associer un rôle à l'utilisateur
    setRole(role) {
      if (role.id === this.roleId) {
        this.role = role;
      }
    }
  
    // Autres méthodes possibles :
    // - validatePassword(password)
    // - updateLastLogin()
  }
export default User;