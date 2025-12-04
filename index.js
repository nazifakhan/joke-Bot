const TelegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');
const axios = require('axios');
dotenv.config();

// Load token from .env file
const TOKEN = process.env.BOT_TOKEN;
console.log("Bot Token:", TOKEN);

// Create bot instance
const bot = new TelegramBot(TOKEN, { polling: true });

// Listen for all messages
bot.on('message', (msg) => {
    const text = msg.text;
    console.log('Message Received:', text);

    bot.sendMessage(msg.chat.id, "You Said: " + text);
});

// Listen specifically for /start command
bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, "Hello, I'm a bot. How can I help you?");
});

bot.onText(/\/joke/, async (msg) => {
    const joke = await axios.get('https://official-joke-api.appspot.com/random_joke');
    const setup = joke.data.setup;
    const punchline = joke.data.punchline;

    bot.sendMessage(msg.chat.id, setup + " " + punchline);

});

