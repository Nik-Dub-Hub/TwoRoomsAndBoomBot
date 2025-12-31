const { Room } = require("../db/models");

class RoomService {
  static async getAll() {
    return await Room.findAll();
  }

  static async getById(id) {
    return await Room.findByPk(id);
  }

  static async create(data) {
    const room = await Room.create(data);
    return await this.getById(room.id);
  }

  static async update(id, data) {
    const room = await this.getById(id);
    if (!room) {
      return null;
    }
    if (data.specialRoles !== undefined) {
      room.specialRoles = data.specialRoles;
    }
    if (data.quantityOfPlayers !== undefined) {
      room.quantityOfPlayers = data.quantityOfPlayers;
    }
    if (data.round !== undefined) {
      room.round = data.round;
    }
    if (data.completed !== undefined) {
      room.completed = data.completed;
    }

    await room.save();
    return room;
  }

//   static async delete(id) {
//     const game = await this.getById(id);
//     if (!game) {
//       return null;
//     }
//     await game.destroy();
//     return game;
//   }
//   static async addVote(id, vote) {
//     const game = await this.getById(id);
//     if (!game) {
//       return null;
//     }
//     game.voting = [...game.voting, vote];
//     await game.save();
//     return game;
//   }

//   static async clearVoting(id) {
//     const game = await this.getById(id);
//     if (!game) {
//       return null;
//     }
//     game.voting = [];
//     await game.save();
//     return game;
//   }
}

module.exports = RoomService;
