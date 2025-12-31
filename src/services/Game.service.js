const RoomService = require('./Room.service');

class GameService {
  static getTotalRounds(playersCount) {
    console.log(playersCount, "kjlgv");
    if (playersCount <= 10) return 3;
    return 5;
  }

  static getRoundDuration(totalRounds) {
    if (totalRounds === 3)
      return `
1 Раун - 5 Минут
2 Раун - 4 Минут
3 Раун - 3 Минут`;
    return `
1 Раун - 5 Минут
2 Раун - 4 Минут
3 Раун - 3 Минут
4 Раун - 2 Минут
5 Раун - 1 Минут
`;
  }

  static getHostageCount(playersCount) {
    if (playersCount <= 10)
      return `
1 Раун - 1 Заложник
2 Раун - 1 Заложник
3 Раун - 1 Заложник`;

    if (playersCount >= 13)
      return `
1 Раун - 2 Заложник
2 Раун - 2 Заложник
3 Раун - 1 Заложник
4 Раун - 1 Заложник
5 Раун - 1 Заложник
`;
    if (playersCount >= 17)
      return `
1 Раун - 3 Заложник
2 Раун - 2 Заложник
3 Раун - 2 Заложник
4 Раун - 1 Заложник
5 Раун - 1 Заложник
`;
    if (playersCount >= 21)
      return `
1 Раун - 4 Заложник
2 Раун - 3 Заложник
3 Раун - 2 Заложник
4 Раун - 1 Заложник
5 Раун - 1 Заложник
`;
    if (playersCount <= 22)
      return `
1 Раун - 5 Заложник
2 Раун - 4 Заложник
3 Раун - 3 Заложник
4 Раун - 2 Заложник
5 Раун - 1 Заложник
`;
  }

  static async getGameStatus(roomId) {
    const room = await RoomService.getById(roomId);
    if (!room || room.round === undefined) return null;

    const quantityOfPlayers = room.quantityOfPlayers;
    const totalRounds = this.getTotalRounds(quantityOfPlayers);
    const timeFoRounds = this.getRoundDuration(totalRounds);
    const hostages = this.getHostageCount(quantityOfPlayers);
    const currentRoundIndex = room.round;
    if (currentRoundIndex >= totalRounds) {
      return { finished: true, totalRounds };
    }

    return {
      totalRounds,
      timeFoRounds,
      hostages,
    };
  }
}

module.exports = GameService;