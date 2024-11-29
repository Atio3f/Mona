class Permission {
    constructor(id, name, description = '') {
      this.id = id;
      this.name = name; // Exemples : "create_event", "approve_event", "view_event"
      this.description = description;
    }
  }
  