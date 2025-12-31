"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Player extends Model {
    static associate(models) {
      Player.belongsTo(models.Room, {
        foreignKey: "room_id",
      });
      Player.belongsTo(models.Role, {
        foreignKey: "role_id",
      });
    }
  }
  Player.init(
    {
      username: DataTypes.STRING(50),
      role_id: DataTypes.INTEGER,
      room_id: DataTypes.INTEGER,
      chatId: DataTypes.BIGINT, // ← ДОБАВЬ ЭТО!
    },
    {
      sequelize,
      modelName: "Player",
    }
  );
  return Player;
};
