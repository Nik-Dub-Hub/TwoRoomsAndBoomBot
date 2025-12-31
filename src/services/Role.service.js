const {Role} = require("../db/models");

class RoleService {
  static async getAll() {
    return await Role.findAll({ raw: true });
  }

  static async getById(id) {
    return await Role.findByPk(id);
  }
}
module.exports = RoleService;
