"use strict";
/** @type {import('sequelize-cli').Migration} */

module.exports = {
  async up(queryInterface, Sequelize) {
    const roles = [
      // 🟦 СИНИЕ (Blue team)
      {
        name: "Президент",
        description:
          "Главный персонаж. Команда Синих выигрывает , если Президент не будет взорван в конце игры.",
        specialRole: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Доктор",
        description:
          "Президент должен показать карту Доктору до конца игры. В финале Президент называет Доктора, тот подтверждает. Новый Президент — повторно. Иначе Синяя проигрывает.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Мэр (Blue team)",
        description:
          "Если в комнате чётное число игроков, ты можешь публично открыть карту при попытке узурпировать власть. Твой голос = 2, пока второй не раскроет свою карту.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Шпион (Blue team)",
        description:
          "Твоя карта имеет цвет другой команды. Это значит, что принадлежишь Синей команде, но карта красная.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Рыцарь",
        description:
          "Если ты обменяешься сведениями о ролях с Бомбером (покажете друг другу карты), в комнате мгновенно погибнут все, кроме Президента, и игра закончится.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // 🔴 КРАСНЫЕ (Red team)
      {
        name: "Бомбер",
        description:
          "Лидер красной команды. Должен попасть в комнату President.",
        specialRole: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Террорист",
        description:
          "Если ты обменяешься сведениями о ролях с Президентом (покажете друг другу карты), мгновенно погибнут все в комнате и игра закончится.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Инженер",
        description:
          "Бомбер должен показать карту Инженеру до конца игры. В финале Бомбер называет Инженера, тот подтверждает. Иначе Красная проигрывает.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Мэр (Red team)",
        description:
          "Если в комнате чётное число игроков, ты можешь публично открыть карту при попытке узурпировать власть. Твой голос = 2, пока второй не раскроет свою карту.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Шпион (Red team)",
        description:
          "Твоя карта имеет цвет другой команды. Это значит, что принадлежишь Красной команде, но карта синяя.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // ⚪ СЕРЫЕ (нейтральные)
      {
        name: "Шулер",
        description:
          "В конце игры, перед тем как все раскроют свои карты, публично объяви, какая команда по твоему мнению выиграла игру (или проиграли все). Если ты прав, ты победил.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Ромео",
        description:
          "Выиграешь, если будешь в конце игры в одной комнате с Джульеттой и Бомбером.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Джульетта",
        description:
          "Ты выиграешь, если в конце игры окажешься в одной комнате с Ромео и Бомбером.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Зомби",
        description:
          "Ты начинаешь игру под эффектом «зомби». Эффект заражает любого, кто показывает зомби свою карту. Зомби выигрывают, если все живые игроки заражёны. Заражённый говорит: «Я зомби, и ты теперь тоже».",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Депутат",
        description:
          "Ты выиграешь, если в конце игры окажешься в одной комнате с Президентом.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Жертва",
        description:
          "Ты выиграешь, если в конце игры окажешься в одной комнате с Бомбером.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Выживший",
        description:
          "Ты выиграешь, если в конце игры НЕ окажешься в одной комнате с Бомбером.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Оппозиционер",
        description:
          "Ты выиграешь, если в конце игры окажешься НЕ в одной комнате с Президентом.",
        specialRole: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      // 🟨 Обычные (для добивки колоды)
      {
        name: "Blue Team",
        description: "Обычный синий игрок",
        specialRole: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: "Red Team",
        description: "Обычный красный игрок",
        specialRole: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    await queryInterface.bulkInsert("Roles", roles, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete("Roles", null, {});
  },
};
