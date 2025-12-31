'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Room extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Room.hasMany(models.Player, {
        foreignKey: "room_id",
        onDelete: "CASCADE", // при удалении комнаты удаляются её игроки
      });
    }
  }
  Room.init(
    {
      quantityOfPlayers: DataTypes.INTEGER,
      specialRoles: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: [],
      },
      round: DataTypes.INTEGER,
      completed: DataTypes.BOOLEAN,
    },
    {
      sequelize,
      modelName: "Room",
    }
  );
  return Room;
};