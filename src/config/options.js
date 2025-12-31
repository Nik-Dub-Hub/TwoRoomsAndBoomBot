module.exports = {
  optionFoStart: {
    reply_markup: JSON.stringify({
      inline_keyboard: [
        [{ text: "Присоединиться к игре", callback_data: "/join" }],
        [{ text: "Создать новую игру", callback_data: "/create" }],
      ],
    }),
  },
  optionQuantityOfPlayers: {
    reply_markup: JSON.stringify({
      inline_keyboard: [
        [
          { text: "6", callback_data: "/players_6" },
          { text: "7", callback_data: "/players_7" },
          { text: "8", callback_data: "/players_8" },
          { text: "9", callback_data: "/players_9" },
          { text: "10", callback_data: "/players_10" },
        ],
        [
          { text: "11", callback_data: "/players_11" },
          { text: "12", callback_data: "/players_12" },
          { text: "13", callback_data: "/players_13" },
          { text: "14", callback_data: "/players_14" },
          { text: "15", callback_data: "/players_15" },
        ],
        [
          { text: "16", callback_data: "/players_16" },
          { text: "17", callback_data: "/players_17" },
          { text: "18", callback_data: "/players_18" },
          { text: "19", callback_data: "/players_19" },
          { text: "20", callback_data: "/players_20" },
        ],
        [
          { text: "21", callback_data: "/players_21" },
          { text: "22", callback_data: "/players_22" },
          { text: "23", callback_data: "/players_23" },
          { text: "24", callback_data: "/players_24" },
          { text: "25", callback_data: "/players_25" },
        ],
        [
          { text: "26", callback_data: "/players_26" },
          { text: "27", callback_data: "/players_27" },
          { text: "28", callback_data: "/players_28" },
          { text: "29", callback_data: "/players_29" },
          { text: "30", callback_data: "/players_30" },
        ],
      ],
    }),
  },
  ReadyToPlay: {
    reply_markup: JSON.stringify({
      inline_keyboard: [[{ text: "Играть", callback_data: "/play" }]],
    }),
  },
  gameStatus: {
    reply_markup: JSON.stringify({
      inline_keyboard: [[{ text: "📊 СТАТУС", callback_data: "/status" }]],
    }),
  },
};








































// module.exports={
// againOptions : {
//   reply_markup: JSON.stringify({
//     inline_keyboard: [
//       [
//         { text: "Давыай занаво", callback_data: "/again" },
//       ]
//     ],
//   }),
// },

// gameOptions : {
//   reply_markup: JSON.stringify({
//     inline_keyboard: [
//       [
//         { text: "1", callback_data: "1" },
//         { text: "2", callback_data: "2" },
//         { text: "3", callback_data: "3" },
//       ],
//       [
//         { text: "4", callback_data: "4" },
//         { text: "5", callback_data: "5" },
//         { text: "6", callback_data: "6" },
//       ],
//       [
//         { text: "7", callback_data: "7" },
//         { text: "8", callback_data: "8" },
//         { text: "9", callback_data: "9" },
//       ],
//       [
//         { text: "0", callback_data: "0" }
//       ],
//     ],
//   }),
// },
// }