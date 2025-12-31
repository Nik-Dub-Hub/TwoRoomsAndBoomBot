"use strict";
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("Rooms", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      quantityOfPlayers: {
        type: Sequelize.INTEGER,
        allowNull: false, // ← ДОБАВЛЕНО
        validate: { min: 2, max: 30 }, // ← ДОБАВЛЕНО
      },
      specialRoles: {
        type: Sequelize.ARRAY(Sequelize.STRING),
        allowNull: true, // ← ДОБАВЛЕНО
      },
      round: {
        type: Sequelize.INTEGER,
        defaultValue: 1, // ← ДОБАВЛЕНО
      },
      completed: {
        type: Sequelize.BOOLEAN,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable("Rooms");
  },
};
