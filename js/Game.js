const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d"); // initialize game board
let bestScore = localStorage.getItem("bestScore") || 0; // setting the initial value of score

const player = new Player(); // Initializ one player object
let stars = []; // initialize array of stars objects
let thorns = []; //initialize array of thorns objects

let score = 0; // the last score
let currentSum = 0; // the sum until now
const targetSum = 10; // the sum of points needed to be got (target)
let goals = 0; 
let lives = 3; // the trials of the game
let timeLeft = 60; // the time left to end the game
let gameOver = false; // flag to show that the game ended
let gameStarted = false; // flage to decide when the game starts

Assets.sounds.bg.play(); // initialize sounds

/**this method spawn new stars and randomly place it 
 * after checking that the place is not overlaped 
 * or not safe (closer than 40 px to any other stars) */
function spawnStar() {
    let star;
    let safe = false;

    while (!safe) {
        star = new Star(canvas);
        safe = true;

        thorns.forEach(t => {
            const dx = star.x - t.x;
            const dy = star.y - t.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if (dist < 40) safe = false;
        });
    }

    stars.push(star);
}

/** the method creates a new thorn and adds it to the throns stack */

function spawnThorn() {
    thorns.push(new Thorn(canvas));
}

/**this image to draw rectangle (to use as a background) */

function drawTextBox(ctx, x, y, width, height) {
    ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
    ctx.fillRect(x, y, width, height);
}

/**these loops are to spawn 5 stars and 2 thorns to start the game with them */
for (let i = 0; i < 5; i++) spawnStar();
for (let i = 0; i < 2; i++) spawnThorn();
/**this method starts the game and starts the countdown timer */
function startGame() {
    if (!gameStarted) {
        gameStarted = true;
        const timerInterval = setInterval(() => {
            if (!gameOver) timeLeft--;
            if (timeLeft <= 0) {
                gameOver = true;
                clearInterval(timerInterval);
            }
        }, 1000);
    }
}

// starting the game after pressing any where
canvas.addEventListener("click", startGame);
 /** this method checks overlapping between two different objsm */
function collide(a, b, s) {
    return a.x < b.x + s &&
           a.x + a.w > b.x &&
           a.y < b.y + s &&
           a.y + a.h > b.y;
}
 
/** this method is responsible about processing game logic,
 * it stops the game if it lost, finished, paused or didn't started
 * 
 * it also spawns new stars after the last ons are dissapeared
 * 
 * it checks if player collected a ster (points)
 * 
 * it checks if player hit the target sum
 * 
 * plays sounds
 * 
 * it resets the sum for the next new game
  */
function update() {
    if (gameOver || !gameStarted) return;

    player.update(canvas);

    stars.forEach((s, i) => {
        s.update();
        if (Date.now() - s.born > s.life) {
            stars.splice(i, 1);
            spawnStar();
        }

        if (collide(player, s, s.size)) {
            currentSum += s.value;
            Assets.sounds.collect.play();
            stars.splice(i, 1);
            spawnStar();

            if (currentSum === targetSum) {
                goals++;
                score++;
                currentSum = 0;
                if (thorns.length < 5) spawnThorn();
            } else if (currentSum > targetSum) {
                lives--;
                currentSum = 0;
            }
        }
    });

    thorns.forEach(t => {
        if (collide(player, t, t.size)) {
            lives--;
            t.x = Math.random() * (canvas.width - t.size);
            t.y = Math.random() * (canvas.height - t.size);
        }
    });

    if (lives <= 0 || goals >= 3) gameOver = true;
}
 /** creating the game background */
function draw() {
    ctx.drawImage(Assets.images.map, 0, 0, canvas.width, canvas.height);

    // background HUD
    drawTextBox(ctx, 10, 10, 220, 125);

    // text HUD
    ctx.fillStyle = "#00f7ff";
    ctx.font = "18px Arial";
    ctx.fillText("الهدف: 10", 20, 30);
    ctx.fillText("المجموع الحالي: " + currentSum, 20, 55);
    ctx.fillText("الأهداف المحققة: " + goals, 20, 80);
    ctx.fillText("الحياة: " + lives, 20, 105);
    ctx.fillText("الوقت: " + timeLeft, 670, 35);

    if (!gameStarted) {
    // Game Start Instructions menu
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "#fff";
        ctx.font = "24px Arial";
        ctx.fillText("طريقة اللعب:", 250, 100);
        ctx.font = "20px Arial";
        ctx.fillText("- اجمع النجوم بحيث يكون مجموعها 10.", 150, 150);
        ctx.fillText("- إذا جمعت أكثر من 10، تخسر حياة واحدة.", 150, 180);
        ctx.fillText("- تجنب العقبات (الأشواك)، ملامستها تكلفك حياة.", 150, 210);
        ctx.fillText("- حقق 3 أهداف للفوز. إذا نفدت حياتك، تنتهي اللعبة.", 150, 240);
        ctx.fillText("اضغط في أي مكان لبدء اللعبة!", 200, 300);
        return;
    }
/**spawning the player in the game */
    player.draw(ctx);
    stars.forEach(s => s.draw(ctx));
    thorns.forEach(t => t.draw(ctx));

    if (gameOver) {
        ctx.fillStyle = "rgba(0,0,0,0.8)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#fff";
        ctx.font = "32px Arial";
        ctx.fillText(goals >= 3 ? "مبروك! لقد فزت 🎉" : "انتهت اللعبة", 300, 250);
    }
}

function loop() {
    update();
    draw();
    requestAnimationFrame(loop);
}
loop();
