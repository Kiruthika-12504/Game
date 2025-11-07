window.stuntbike = {
    state: null,
    loopId: null,

    init: function () {
        const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');
        canvas.focus();

        const bg = new Image();
        bg.src = 'images/bg.jpg';

        const bike = new Image();
        bike.src = 'images/bike.png';

        const snowObstacle = new Image();
        snowObstacle.src = 'images/obstacle.png';

        const heron = new Image();
        heron.src = 'images/bird.png';

        this.state = {
            bike: { x: 100, y: 260, width: 100, height: 100, isJumping: false, isDucking: false, vy: 0 },
            obstacles: [],
            score: 0,
            gameOver: false,
            spawnTimer: 0
        };

        const state = this.state;
        const gravity = 1;

        // Reset DOM
        document.getElementById('scoreText').textContent = "Score: 0";
        document.getElementById('gameOverText').textContent = "";

        // Controls
        window.addEventListener("keydown", (e) => {
            if (e.key === "ArrowUp" && !state.bike.isJumping) {
                state.bike.vy = -18; // Instead of -15
                state.bike.isJumping = true;
            }
            if (e.key === "ArrowDown") {
                state.bike.isDucking = true;
            }
        });

        window.addEventListener("keyup", (e) => {
            if (e.key === "ArrowDown") {
                state.bike.isDucking = false;
            }
        });

        function spawnObstacle() {
    const isFlying = Math.random() < 0.5;

    if (isFlying) {
        // Random height: closer to snowman or flying high
        const randomY = Math.random() < 0.5 ? 220 : 130; // Lower or higher path
        state.obstacles.push({
            x: canvas.width,
            y: randomY,
            width: 90,
            height: 70,
            type: 'heron'
        });
    } else {
        state.obstacles.push({
            x: canvas.width,
            y: 300,
            width: 40,
            height: 40,
            type: 'snow'
        });
    }
}


        function detectCollision(bike, obstacle) {
            return !(
                bike.x + bike.width < obstacle.x ||
                bike.x > obstacle.x + obstacle.width ||
                bike.y + bike.height < obstacle.y ||
                bike.y > obstacle.y + obstacle.height
            );
        }

        function drawObstacle(ob) {
            if (ob.type === 'snow') {
                ctx.drawImage(snowObstacle, ob.x, ob.y, ob.width, ob.height);
            } else if (ob.type === 'heron') {
                ctx.drawImage(heron, ob.x, ob.y, ob.width, ob.height);
            }
        }

        function update() {
            if (state.gameOver) return;

            // Draw background
            if (bg.complete) {
                ctx.drawImage(bg, 0, 0, canvas.width, canvas.height);
            } else {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
            }

            // Gravity + jump
            if (state.bike.isJumping) {
                state.bike.y += state.bike.vy;
                state.bike.vy += gravity;
                const groundY = 260;
                if (state.bike.y >= groundY) {
                    state.bike.y = groundY;
                    state.bike.isJumping = false;
                    state.bike.vy = 0;
                }
            }

            // Ducking
            const bikeHeight = state.bike.isDucking ? state.bike.height * 0.6 : state.bike.height;
const bikeY = state.bike.y + (state.bike.height - bikeHeight); // lower the image when ducking


            // Draw bike
            ctx.drawImage(bike, state.bike.x, bikeY, state.bike.width, bikeHeight);

            // Spawn new obstacles
            state.spawnTimer++;
            if (state.spawnTimer > 100) {
                spawnObstacle();
                state.spawnTimer = 0;
            }

            // Move and draw obstacles
            for (let i = state.obstacles.length - 1; i >= 0; i--) {
                const ob = state.obstacles[i];
                ob.x -= 7; // ⬅️ Increased speed

                drawObstacle(ob);

                const bikeBox = {
                    x: state.bike.x,
                    y: bikeY,
                    width: state.bike.width,
                    height: bikeHeight
                };

                if (detectCollision(bikeBox, ob)) {
                    state.gameOver = true;
                    document.getElementById('gameOverText').textContent = "💥 Game Over!";
                }

                // Score increment
                if (ob.x + ob.width < state.bike.x && !ob.counted) {
                    state.score++;
                    ob.counted = true;
                    document.getElementById('scoreText').textContent = `Score: ${state.score}`;
                }

                // Remove if off screen
                if (ob.x + ob.width < 0) {
                    state.obstacles.splice(i, 1);
                }
            }

            if (!state.gameOver) {
                stuntbike.loopId = requestAnimationFrame(update);
            }
        }

        update();
    },

    reset: function () {
        if (this.loopId) {
            cancelAnimationFrame(this.loopId);
        }
        this.init();
    }
};
