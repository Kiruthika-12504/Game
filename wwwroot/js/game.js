window.breakout = {
    drawGame: function (canvas, gameState) {
        const ctx = canvas.getContext("2d");

        // Clear
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw ball
        ctx.beginPath();
        ctx.arc(gameState.ballX, gameState.ballY, gameState.ballRadius, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.closePath();

        // Draw paddle
        ctx.beginPath();
        ctx.rect(gameState.paddleX, 390, gameState.paddleWidth, gameState.paddleHeight);
        ctx.fillStyle = "#0ff";
        ctx.fill();
        ctx.closePath();

        // Draw bricks
        for (let i = 0; i < gameState.brickCount; i++) {
            if (gameState.brickVisible[i]) {
                ctx.beginPath();
                ctx.rect(gameState.brickX[i], gameState.brickY[i], gameState.brickWidth, gameState.brickHeight);
                ctx.fillStyle = "#f00";
                ctx.fill();
                ctx.closePath();
            }
        }
    }
};
