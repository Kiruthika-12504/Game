window.breakout = {
    drawGame: function (canvas, gameState) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Ball
        ctx.beginPath();
        ctx.arc(gameState.ballX, gameState.ballY, gameState.ballRadius, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.closePath();

        // Paddle
        ctx.beginPath();
        ctx.rect(gameState.paddleX, canvas.height - gameState.paddleHeight - 10,
                 gameState.paddleWidth, gameState.paddleHeight);
        ctx.fillStyle = "#0ff";
        ctx.fill();
        ctx.closePath();   

        // Bricks
        gameState.bricks.forEach(brick => {
            ctx.beginPath();
            ctx.rect(brick.x, brick.y, gameState.brickWidth, gameState.brickHeight);
            ctx.fillStyle = "#f00";
            ctx.fill();
            ctx.closePath();
        });
    }
};
