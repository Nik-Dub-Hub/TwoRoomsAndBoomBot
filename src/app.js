require("dotenv").config();
const bot = require("./config/botConfig");
const {
  optionFoStart,
  optionQuantityOfPlayers,
  ReadyToPlay,
} = require("./config/options");
const PlayerService = require("./services/Player.service");
const RoomService = require("./services/Room.service");
const { formatRoles, infoRoles } = require("./utils/KeyboardRoles");
const { Player, Role } = require("./db/models");
const GameService = require("./services/Game.service");
const RoleService = require("./services/Role.service");
const { ROLE_IMAGES } = require("./config/roleImagesURL");
const userStates = new Map();

const start = () => {
  bot.setMyCommands([
    { command: "/start", description: "начать" },
    { command: "/rolesinfo", description: "описание ролей" },
  ]);
  bot.on("message", async (msg) => {
    const text = msg.text;
    const chatId = msg.chat.id;
    const username = msg.from.username;


    if (text === "/start") {
      await bot.sendSticker(
        chatId,
        "https://tgstickers.online/storage/stickers/2025/11/frostygnome_vk/file_1005582.webp"
      );
      await setTimeout(() => {
        bot.sendMessage(chatId, "C НГ))");
      }, 2000);
      return setTimeout(() => {
        bot.sendMessage(chatId, " Выбери кнопку:", optionFoStart);
      }, 3000);
    }

 
    if (text === "/rolesinfo") {
      try {
        const info = await infoRoles();
        await bot.sendMessage(chatId, info);
      } catch (error) {
        console.log("Ошибка infoRoles:", error);
        await bot.sendMessage(chatId, "Ошибка загрузки ролей");
      }
      return;
    }


if (text && /^\d+$/.test(text)) {
  try {
    const roomId = parseInt(text);
    const room = await RoomService.getById(roomId);
    if (!room) {
      return bot.sendMessage(chatId, `❌ Комната ${roomId} не найдена!`);
    }

    const playersCount = await PlayerService.countByRoomId(roomId);


    if (playersCount >= room.quantityOfPlayers) {
      return bot.sendMessage(
        chatId,
        `❌ Комната ${roomId} ПОЛНА! 👥 ${playersCount}/${room.quantityOfPlayers}`
      );
    }


    const existingPlayer = await PlayerService.findPlayerByChatId(
      chatId,
      roomId
    );
    if (existingPlayer) {
      return bot.sendMessage(
        chatId,
        `✅ Ты уже в комнате ${roomId}! 👥 ${playersCount}/${room.quantityOfPlayers}`
      );
    }


    await PlayerService.create({
      username: username || `user_${chatId}`,
      chatId: chatId,
      role_id: null,
      room_id: roomId,
    });

    const newPlayersCount = await PlayerService.countByRoomId(roomId);
    bot.sendMessage(
      chatId,
      `✅ Подключился к комнате ${roomId}!\n👥 Игроков: ${newPlayersCount}/${room.quantityOfPlayers}`
    );


    if (newPlayersCount === room.quantityOfPlayers) {
      const creator = await Player.findOne({
        where: { room_id: roomId, username: { [Op.iLike]: "creator%" } },
      });
      if (creator?.chatId) {
        bot.sendMessage(
          creator.chatId,
          `🎉 КОМНАТА ${roomId} ПОЛНА! ${room.quantityOfPlayers}/${room.quantityOfPlayers} 👥`
        );
      }
    }
  } catch (error) {
    bot.sendMessage(chatId, "❌ Ошибка подключения!");
  }
  return;
}



    bot.sendMessage(chatId, "ЭЭЭ ты че натыкал? Не делай так больше ...");
  });
};

bot.on("callback_query", async (msg) => {
  const data = msg.data;
  const formatToArr = (text) => text.split("_");
  const chatId = msg.message.chat.id;
  await bot.answerCallbackQuery(msg.id);

  if (data === "/join") {
    return bot.sendMessage(chatId, "📝 Введи ID комнаты (число):");
  }

  if (data === "/create") {
    await bot.sendMessage(chatId, "Давай настроим нашу игровую Комнату");
    await setTimeout(() => {
      bot.sendMessage(
        chatId,
        "Сколько вас будет играть (игроков может быть от 6 до 30)",
        optionQuantityOfPlayers
      );
    }, 1000);
  }

  if (data === "/status") {
    const state = userStates.get(chatId);
    if (!state) {
      return bot.sendMessage(chatId, "Комната не найдена!");
    }
    const gameStatus = await GameService.getGameStatus(state.roomId);
    if (!gameStatus) {
        return bot.sendMessage(chatId, "Игра не началась!");
    }
    return bot.answerCallbackQuery(msg.id);
  }

  if (formatToArr(data)[0] === "/players") {
    const playersCount = parseInt(formatToArr(data)[1]);
    const room = await RoomService.create({
      quantityOfPlayers: playersCount,
      specialRoles: [],
      round: 0,
      completed: false,
    });

    const username = msg.from.username || `creator_${chatId}`;
    await PlayerService.create({
      username,
      chatId: chatId,
      role_id: null,
      room_id: room.id,
    });

    console.log(`✅ Создатель ${username} добавлен в комнату ${room.id}`);

    userStates.set(chatId, {
      roomId: room.id,
      specialRoles: [],
    });

    const rolesKeyboard = await formatRoles();
    await setTimeout(() => {
     bot.sendMessage(chatId, `Комната ${room.id} создана.`)}, 300);
    await setTimeout(() => {
      bot.sendMessage(chatId, `Выбери роли:`, {
        reply_markup: JSON.stringify({ inline_keyboard: rolesKeyboard }),
      });
    }, 500);
    await setTimeout(() => {
      bot.sendMessage(chatId, "Готов? Нажми играть!", ReadyToPlay);
    }, 1000);
  }

  if (formatToArr(data)[0] === "/roles") {
    const state = userStates.get(chatId);
    const roles = await RoleService.getAll();
    if (!state) {
      return bot.sendMessage(chatId, "Комната не найдена! Начни заново /start");
    }
    const roleId = parseInt(data.split("_")[1]);
    const currentSpecialRoles = state.specialRoles;

    if (currentSpecialRoles.includes(roleId)) {
      return bot.sendMessage(chatId, "Эта роль уже выбрана!");
    }
    currentSpecialRoles.push(roleId);
    await RoomService.update(state.roomId, {
      specialRoles: currentSpecialRoles,
    });
    bot.sendMessage(chatId, `✅ Добавлена роль ${roles[roleId - 1].name}.`);
    console.log("STATES SIZE:", userStates.size);
    return bot.answerCallbackQuery(msg.id);
  }

  if (data === "/play") {
    const state = userStates.get(chatId);
    if (!state) {
      return bot.sendMessage(chatId, "Комната не найдена!");
    }

    const room = await RoomService.getById(state.roomId);
    const playersCount = await PlayerService.countByRoomId(state.roomId);
//room.quantityOfPlayers;
    if (playersCount < room.quantityOfPlayers) {
      return bot.sendMessage(
        chatId,
        `⏳ Ждём игроков...\n👥 ${playersCount}/${room.quantityOfPlayers}`
      );
    }

    await PlayerService.distributeRoles(state.roomId, room);
    await RoomService.update(state.roomId, {
      round: 0,
      updatedAt: new Date(),
    });

    const gameStatus = await GameService.getGameStatus(state.roomId);

    bot.sendMessage(
      chatId,
      `🎮 Информация о игре\n\n\n\n` +
        `👥 ${room.quantityOfPlayers} игроков\n\n` +
        `📊 ${gameStatus.totalRounds} Раундов\n\n` +
        `⏱️ Длительность раундов:
    ${gameStatus.timeFoRounds}\n\n` +
        `🤝 Заложников: 
    ${gameStatus.hostages}\n\n`
    );

    const players = await Player.findAll({ where: { room_id: state.roomId } });
    for (const player of players) {
      const role = await Role.findByPk(player.role_id);

      if (player.chatId) {
        try {
          const imageUrl = ROLE_IMAGES[role.id];
          if (imageUrl) {
            await bot.sendPhoto(player.chatId, imageUrl);
          }

          await bot.sendMessage(
            player.chatId,
            `🎮 ТВОЯ РОЛЬ:\n🃏 ${role.name}\n📝 ${role.description}`
          );

          console.log(`✅ Роль отправлена: ${player.username} → ${role.name}`);
        } catch (e) {
          console.log(`❌ Ошибка ЛС ${player.username}:`, e.message);
        }
      }
    }

    return bot.answerCallbackQuery(msg.id);
  }
});

start();
