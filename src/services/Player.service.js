const { Player} = require("../db/models");
class PlayerService {
  static async getAll() {
    return await Player.findAll();
  }

  static async countByRoomId(roomId) {
    return await Player.count({ where: { room_id: roomId } });
  }

  static async findPlayerByGameAndUserId({ game_id, user_id }) {
    return await Player.findOne({ where: { user_id, game_id } });
  }

  static async getById(id) {
    return await Player.findByPk(id);
  }

  static async create(data) {
    const playerData = {
      ...data,
      role_id: null,
      chatId: data.chatId,
    };

    const player = await Player.create(playerData);
    return await this.getById(player.id);
  }

  static async findPlayerByChatId(chatId, roomId) {
    return await Player.findOne({
      where: {
        chatId: chatId,
        room_id: roomId,
      },
    });
  }
  static async update(id, data) {
    const player = await this.getById(id);
    if (!player) {
      return null;
    }
    if (data.username !== undefined) {
      player.username = data.username;
    }
    if (data.role_id !== undefined) {
      player.role_id = data.role_id;
    }
    if (data.room_id !== undefined) {
      player.room_id = data.room_id;
    }
    await player.save();
    return await this.getById(player.id);
  }

  static async delete(id) {
    const player = await this.getById(id);
    if (!player) {
      return null;
    }
    await player.destroy();
    return player;
  }
  static async distributeRoles(roomId, room) {
    const players = await Player.findAll({ where: { room_id: roomId } });
    const playerCount = players.length;

    console.log(
      `🎯 Раздача: ${playerCount} игроков, спецроли: [${room.specialRoles.join(
        ", "
      )}]`
    );

    const totalRolesNeeded = Math.max(playerCount, 6);

    // 1. Обязательные: Президент(1) + Бомбер(6)
    let allRoles = [1, 6];

    // 2. Остальные: пополам синие/красные (19=Blue, 20=Red)
    const remainingCount = totalRolesNeeded - 2;
    const blueCount = Math.floor(remainingCount / 2);
    const redCount = remainingCount - blueCount;

    allRoles.push(...Array(blueCount).fill(19)); // Blue Team = 19
    allRoles.push(...Array(redCount).fill(20)); // Red Team = 20

    // 3. Спецроли заменяют обычных
    room.specialRoles.forEach((roleId) => {
      if (roleId !== 1 && roleId !== 6) {
        const randomIndex = Math.floor(Math.random() * allRoles.length);
        allRoles[randomIndex] = roleId;
      }
    });

    // 4. Перетасовка
    allRoles.sort(() => Math.random() - 0.5);

    // 5. Раздача
    for (let i = 0; i < playerCount; i++) {
      await players[i].update({ role_id: allRoles[i] });
    }

    console.log(
      `🎮 Финал (${playerCount}/${totalRolesNeeded}): ${allRoles
        .slice(0, playerCount)
        .join(", ")}`
    );
    console.log(
      `📊 1=Президент, 6=Бомбер, 19=Синий(${blueCount}), 20=Красный(${redCount})`
    );
  }
}

module.exports = PlayerService;
