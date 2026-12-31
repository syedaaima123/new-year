


// 1. GUESS THE EMOJI

function checkEmoji() {
    const input = document.getElementById("emojiAnswer");
    const result = document.getElementById("emojiResult");

    if (!input || !result) return;

    const answer = input.value.trim().toLowerCase();

    const correctAnswers = [
        "moon star",
        "moon and star",
        "moon stars",
        "night sky",
        "night"
    ];

    result.textContent = correctAnswers.includes(answer)
        ? "CORRECT! YOU ARE AMAZING! 💙"
        : "TRY AGAIN, BEAUTIFUL! 🤍";
}


// 2. LOVE METER

function loveMeter() {
    const result = document.getElementById("loveResult");

    if (!result) return;

    result.textContent =
        "100% BEST FRIENDSHIP! KHIZRA AND AIMA FOREVER! 💙";
}


// 3. TRUTH OR DARE

let currentTruthAnswer = "";

function truthDare(type) {

    const truths = [
        "What's your happiest childhood memory?",
        "What is your biggest dream?",
        "What's your favourite memory with AIMA?",
        "What makes our friendship special?",
        "What is one thing you never want to lose?",
        "Where do you imagine us after 20 years?",
        "What is your funniest memory with your best friend?",
        "What is one secret dream you have?"
    ];

    const dares = [
        "Say three beautiful things about yourself.",
        "Describe your best friend in five words.",
        "Tell your best friend why she is special.",
        "Share your funniest childhood memory.",
        "Make your cutest smile for ten seconds.",
        "Say one thing you are grateful for."
    ];

    const list = type === "truth" ? truths : dares;

    const question =
        list[Math.floor(Math.random() * list.length)];

    const result = document.getElementById("truthResult");
    const answerBox = document.getElementById("truthAnswer");

    if (!result || !answerBox) return;

    result.textContent = question;

    answerBox.style.display =
        type === "truth" ? "block" : "none";

    const input = document.getElementById("truthInput");
    const saved = document.getElementById("savedAnswer");

    if (input) input.value = "";
    if (saved) saved.textContent = "";

    currentTruthAnswer = "";
}


function saveTruthAnswer() {

    const input = document.getElementById("truthInput");
    const result = document.getElementById("savedAnswer");

    if (!input || !result) return;

    const answer = input.value.trim();

    if (!answer) {
        result.textContent = "PLEASE WRITE YOUR ANSWER FIRST. 🤍";
        return;
    }

    currentTruthAnswer = answer;

    result.textContent = "ANSWER SUBMITTED! PRESS REVEAL. 💙";
}


function revealAnswer() {

    const result = document.getElementById("savedAnswer");

    if (!result) return;

    result.textContent = currentTruthAnswer
        ? "YOUR ANSWER: " + currentTruthAnswer
        : "NO ANSWER SUBMITTED YET.";
}


// 4. LUCKY SURPRISE

function luckySurprise() {

    const messages = [
        "MAY ALLAH ALWAYS KEEP YOUR HEART HAPPY. 🤍",
        "MAY EVERY SECRET DREAM OF YOURS COME TRUE.",
        "YOU ARE SOMEONE'S FAVOURITE BLESSING. 💙",
        "MAY OUR FRIENDSHIP KEEP GROWING BEAUTIFULLY.",
        "MAY ALLAH WRITE BEAUTIFUL DESTINIES FOR US.",
        "YOU DESERVE ALL THE LITTLE HAPPINESS IN THE WORLD."
    ];

    const result = document.getElementById("luckyResult");

    if (result) {
        result.textContent =
            messages[Math.floor(Math.random() * messages.length)];
    }
}


// 5. THIS OR THAT

function chooseOption(choice) {

    const result = document.getElementById("choiceResult");

    if (!result) return;

    result.textContent =
        "LOVELY CHOICE! YOUR FAVOURITE IS " + choice + " 🤍";
}


// 6. OPEN LETTER

function openLetter() {

    const letter = document.getElementById("letter");

    if (!letter) return;

    letter.style.display = "block";

    const button = document.getElementById("openBtn");

    if (button) {
        button.textContent = "LETTER OPENED 🤍";
        button.disabled = true;
    }

    const envelope = document.getElementById("envelope");

    if (envelope) {
        envelope.textContent = "💙";
    }
}


// 7. FRIENDSHIP QUESTIONS

const friendshipQuestions = [
    "What was your first impression of me?",
    "What's your favourite childhood memory with me?",
    "What makes our friendship special?",
    "When did you need me the most?",
    "What is one thing you want us to do together?",
    "What do you love most about our friendship?",
    "Where do you see us after 20 years?",
    "What is your favourite thing about me?",
    "What is one memory you will never forget?",
    "Do you want us to stay friends forever?"
];

let questionSaved = "";

function newQuestion() {

    const text = document.getElementById("questionText");
    const box = document.getElementById("questionAnswer");
    const input = document.getElementById("questionInput");
    const reply = document.getElementById("questionReply");

    if (!text || !box) return;

    text.textContent =
        friendshipQuestions[
            Math.floor(Math.random() * friendshipQuestions.length)
        ];

    box.style.display = "block";

    if (input) input.value = "";
    if (reply) reply.textContent = "";

    questionSaved = "";
}


function saveQuestion() {

    const input = document.getElementById("questionInput");
    const reply = document.getElementById("questionReply");

    if (!input || !reply) return;

    const answer = input.value.trim();

    if (!answer) {
        reply.textContent = "PLEASE WRITE YOUR ANSWER FIRST.";
        return;
    }

    questionSaved = answer;

    reply.textContent = "ANSWER SUBMITTED! CLICK REVEAL. 💙";
}


function revealQuestionAnswer() {

    const reply = document.getElementById("questionReply");

    if (!reply) return;

    reply.textContent = questionSaved
        ? "YOUR ANSWER: " + questionSaved
        : "NO ANSWER SUBMITTED YET.";
}


// 8. OPEN GIFTS

function openGift(number) {

    const messages = {
        1: "KHIZRA, YOU ARE ONE OF THE MOST BEAUTIFUL BLESSINGS IN MY LIFE. 🤍",

        2: "MAY ALLAH FILL YOUR LIFE WITH PEACE, SUCCESS AND HAPPINESS. ✨",

        3: "FROM CHILDHOOD TO JANNAH, I PRAY OUR FRIENDSHIP LASTS FOREVER. 💙"
    };

    const gift = document.getElementById("gift" + number);

    if (!gift || !messages[number]) return;

    gift.textContent = messages[number];

    const button = document.getElementById("giftBtn" + number);

    if (button) {
        button.textContent = "GIFT OPENED 🤍";
        button.disabled = true;
    }
}


// 9. SEND WISH

function sendWish() {

    const input = document.getElementById("wish");
    const reply = document.getElementById("wishReply");

    if (!input || !reply) return;

    const wish = input.value.trim();

    if (!wish) {
        reply.textContent = "PLEASE WRITE YOUR WISH FIRST.";
        return;
    }

    reply.textContent =
        "MAY ALLAH ACCEPT YOUR BEAUTIFUL WISH. AMEEN. 🤍";
}


// 10. RANDOM WISHES

function showWish() {

    const wishes = [

        "KHIZRA, MAY YOUR LIFE BE FULL OF LITTLE MIRACLES AND BIG REASONS TO SMILE. 🤍",

        "MAY ALLAH GIVE YOU MORE THAN YOUR HEART HAS EVER DARED TO ASK FOR.",

        "I HOPE YOUR NEXT CHAPTER IS YOUR MOST BEAUTIFUL ONE YET. ✨",

        "MAY EVERY SECRET DU'A OF YOURS TURN INTO A BEAUTIFUL REALITY.",

        "MAY YOUR FUTURE BE SO BEAUTIFUL THAT YOU SMILE AT HOW FAR YOU HAVE COME.",

        "I HOPE WE GROW INTO OLD FRIENDS WHO STILL LAUGH AT CHILDHOOD JOKES.",

        "MAY YOU ALWAYS HAVE A REASON TO SAY ALHAMDULILLAH.",

        "YOU DESERVE A LIFE THAT FEELS LIKE A SOFT, PEACEFUL HUG. 🤍",

        "MAY ALLAH PROTECT YOUR SMILE, YOUR HEART AND YOUR DREAMS.",

        "MAY OUR FRIENDSHIP REMAIN ONE OF THE SWEETEST CHAPTERS OF OUR LIVES.",

        "I HOPE WE MEET AGAIN IN JANNAH AND NEVER HAVE TO SAY GOODBYE. 💙"

    ];

    const result = document.getElementById("wishResult");

    if (!result) return;

    result.textContent =
        wishes[Math.floor(Math.random() * wishes.length)];
}


// 11. FLOATING DECORATIONS

function createDecoration() {

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const symbols = ["💙", "🤍", "✦", "✧"];

    const item = document.createElement("div");

    item.className = "floating-heart";

    item.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

    item.style.left = Math.random() * 100 + "vw";

    item.style.fontSize =
        (13 + Math.random() * 14) + "px";

    item.style.animationDuration =
        (7 + Math.random() * 5) + "s";

    document.body.appendChild(item);

    setTimeout(() => item.remove(), 12000);
}


// 12. MUSIC BUTTON

document.addEventListener("DOMContentLoaded", function () {

    const button = document.getElementById("musicButton");

    if (!button) return;

    const music = new Audio("friendship.mp3");

    music.loop = true;
    music.volume = 0.25;

    button.addEventListener("click", async function () {

        if (music.paused) {

            try {

                await music.play();

                button.textContent = "♫ MUSIC OFF";

            } catch (error) {

                button.textContent = "MUSIC FILE NOT FOUND";

            }

        } else {

            music.pause();

            button.textContent = "♫ MUSIC ON";

        }

    });

});


// 13. START DECORATIONS ONCE

document.addEventListener("DOMContentLoaded", function () {

    setInterval(createDecoration, 2200);

});