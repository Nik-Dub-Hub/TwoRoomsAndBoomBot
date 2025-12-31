const RoleService = require("../services/Role.service");

async function formatRoles() {
  const roles = await RoleService.getAll();
  const formattedRoles = [];
  let arr = [];

  for (const role of roles) {
    if (!role.specialRole) continue;

    arr.push({
      text: role.name,
      callback_data: `/roles_${role.id}`,
    });

    if (arr.length === 2) {
      formattedRoles.push([...arr]);
      arr = [];
    }
  }

  if (arr.length > 0) {
    formattedRoles.push(arr);
  }

  return formattedRoles;
}

async function infoRoles() {
  const roles = await RoleService.getAll();

  return roles
    .map((role) => `🃏 ${role.name}\n📝 ${role.description}\n`)
    .join("\n");
}


module.exports = { formatRoles, infoRoles };
