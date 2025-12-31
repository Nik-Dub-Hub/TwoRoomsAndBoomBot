const TelegramAPI = require("node-telegram-bot-api");
const token = "8135122376:AAF7V8DwGPI-B4doGHsEkldxumkZPXN7NFk";
const bot = new TelegramAPI(token, { polling: true });

module.exports = bot;
