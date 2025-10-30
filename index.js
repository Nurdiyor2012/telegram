const TelegramBot = require("node-telegram-bot-api");

const token = "7753161938:AAFfPsv2rnxk0E13wv4yhphDyWMPtfW8-n0";
const bot = new TelegramBot(token, { polling: true });

const bootstrap = () => {
    bot.on("message", async msg => {
        const chatId = msg.chat.id;
        const text = msg.text;

        if (text === "/start") {
            bot.sendMessage(chatId, "Sammi.ac platformasida bor kurslarni sotib olishingiz mumkin.", {
                reply_markup: {
                    keyboard: [
                        [
                            {
                                text: "Kurslarni ko'rish",
                                web_app: { url: "https://vite-react-tau-one-14.vercel.app/" }
                            }
                        ]
                    ],
                    resize_keyboard: true
                }
            });
        }
    });
};

bootstrap();
