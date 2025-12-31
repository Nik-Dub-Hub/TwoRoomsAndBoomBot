function getGameConfig(quantityOfPlayers) {
  if (quantityOfPlayers <= 10) {
    return {
      rounds: 3,
      roundTimes: [180, 120, 60], 
      exchangePlayers: 1, 
    };
  } else {
    return {
      rounds: 5,
      roundTimes: [300, 240, 180, 120, 60], 
      exchangePlayers: 2, 
    };
  }
}
module.exports = { getGameConfig };
