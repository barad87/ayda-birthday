
// =====================================
// AYDA BIRTHDAY - BY BARAD
// =====================================


// 1. بارش ایموجی‌های تولد

const partyRain = document.getElementById("partyRain");

const partyEmojis = [
    "🎂", "🎉", "🎈", "🥳", "🎁", "✨", "🎊"
];

function createPartyEmoji() {

    if (partyRain.children.length > 35) return;

    const item = document.createElement("div");

    item.className = "falling-item";

    item.textContent =
        partyEmojis[Math.floor(Math.random() * partyEmojis.length)];

    item.style.left = Math.random() * 100 + "vw";

    item.style.fontSize =
        (20 + Math.random() * 20) + "px";

    item.style.animationDuration =
        (6 + Math.random() * 4) + "s";

    partyRain.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 10500);
}

createPartyEmoji();
setInterval(createPartyEmoji, 650);


// 2. شمارش معکوس از 10 تا 1

const startBtn = document.getElementById("startBtn");
const countdown = document.getElementById("countdown");
const countNumber = document.getElementById("countNumber");
const celebration = document.getElementById("celebration");

let number = 10;
let countdownTimer = null;

startBtn.addEventListener("click", function() {

    startBtn.disabled = true;
    startBtn.classList.add("hidden");

    countdown.classList.remove("hidden");

    number = 10;
    countNumber.textContent = number;

    countdownTimer = setInterval(function() {

        number--;

        if (number >= 1) {

            countNumber.textContent = number;

        } else {

            clearInterval(countdownTimer);

            countdown.classList.add("hidden");

            showCelebration();

        }

    }, 1000);

});


// 3. شروع جشن تولد

function showCelebration() {

    celebration.classList.remove("hidden");

    const cake = document.querySelector(".cake");

    setTimeout(() => {
        cake.classList.add("rise");
    }, 100);

    // آتش‌بازی تصویری

    launchFireworks();

    // ظاهر شدن دکمه نامه

    setTimeout(() => {

        document.getElementById("letterBtn")
            .classList.remove("hidden");

    }, 1800);

}


// 4. ساخت افکت آتش‌بازی

const fireworks = document.getElementById("fireworks");

function launchBurst(x, y) {

    for (let i = 0; i < 20; i++) {

        const spark = document.createElement("div");

        spark.className = "spark";

        const angle = Math.random() * Math.PI * 2;

        const distance = 45 + Math.random() * 100;

        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;

        spark.style.left = x + "%";
        spark.style.top = y + "%";

        spark.style.setProperty("--dx", dx + "px");
        spark.style.setProperty("--dy", dy + "px");

        spark.style.setProperty(
            "--spark-color",
            `hsl(${Math.random() * 360}, 90%, 65%)`
        );

        fireworks.appendChild(spark);

        setTimeout(() => {
            spark.remove();
        }, 1300);

    }

}

function launchFireworks() {

    const positions = [
        [20, 25],
        [80, 20],
        [50, 40],
        [30, 55],
        [75, 50]
    ];

    positions.forEach((position, index) => {

        setTimeout(() => {
            launchBurst(position[0], position[1]);
        }, index * 650);

    });

}


// 5. باز کردن نامه

const letterBtn = document.getElementById("letterBtn");
const envelope = document.getElementById("envelope");
const afterLetter = document.getElementById("afterLetter");
const infoBtn = document.getElementById("infoBtn");

letterBtn.addEventListener("click", function() {

    letterBtn.disabled = true;
    letterBtn.textContent = "نامه باز شد! 💌";

    envelope.classList.remove("hidden");

    setTimeout(() => {

        envelope.classList.add("open");

    }, 150);

    setTimeout(() => {

        afterLetter.classList.remove("hidden");

        infoBtn.classList.remove("hidden");

    }, 1200);

});


// 6. نمایش اطلاعات پروژه

const infoBox = document.getElementById("infoBox");

infoBtn.addEventListener("click", function() {

    infoBox.classList.remove("hidden");

    infoBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    infoBtn.disabled = true;

    infoBtn.textContent = "اطلاعات نمایش داده شد ✅";

});


// =====================================
// 7. MINI GAME: CATCH THE STARS
// =====================================

const gameStart = document.getElementById("gameStart");
const starTarget = document.getElementById("starTarget");
const gameArea = document.getElementById("gameArea");

const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");

const gameMessage = document.getElementById("gameMessage");
const gameResult = document.getElementById("gameResult");

let score = 0;
let time = 15;
let gameTimer = null;
let gameRunning = false;


// جای جدید ستاره

function moveStar() {

    const maxX = gameArea.clientWidth - starTarget.offsetWidth;
    const maxY = gameArea.clientHeight - starTarget.offsetHeight;

    const x = Math.random() * Math.max(0, maxX);
    const y = Math.random() * Math.max(0, maxY);

    starTarget.style.left = x + "px";
    starTarget.style.top = y + "px";

}


// شروع بازی

gameStart.addEventListener("click", function() {

    if (gameRunning) return;

    score = 0;
    time = 15;
    gameRunning = true;

    scoreText.textContent = score;
    timeText.textContent = time;

    gameResult.textContent = "";
    gameMessage.classList.add("hidden");

    starTarget.classList.remove("hidden");

    gameStart.disabled = true;
    gameStart.textContent = "بازی در حال اجراست...";

    moveStar();

    gameTimer = setInterval(function() {

        time--;

        timeText.textContent = time;

        if (time <= 0) {

            finishGame();

        }

    }, 1000);

});


// گرفتن ستاره

starTarget.addEventListener("click", function() {

    if (!gameRunning) return;

    score++;

    scoreText.textContent = score;

    moveStar();

});


// پایان بازی

function finishGame() {

    clearInterval(gameTimer);

    gameRunning = false;

    starTarget.classList.add("hidden");

    gameMessage.classList.remove("hidden");
    gameMessage.textContent = "بازی تموم شد! 🎮";

    gameResult.textContent =
        "آفرین! تو " + score + " ستاره جمع کردی! ⭐";

    gameStart.disabled = false;
    gameStart.textContent = "دوباره بازی کن 🔁";

}

