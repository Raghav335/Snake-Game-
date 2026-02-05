let board = document.querySelector(".board");

let foodx, foody;
let snakeX = 13, snakeY = 13;
let velocityX = 0, velocityY = 0;
let snakebody = [];
let gameOver = false;


function snakemove(e) {
    if (e.key === "ArrowUp" && velocityY !== 1) {
        velocityY = -1; velocityX = 0;
    } else if (e.key === "ArrowDown" && velocityY !== -1) {
        velocityY = 1; velocityX = 0;
    } else if (e.key === "ArrowLeft" && velocityX !== 1) {
        velocityX = -1; velocityY = 0;
    } else if (e.key === "ArrowRight" && velocityX !== -1) {
        velocityX = 1; velocityY = 0;
    }
}

function changeFoodPosition() {
    foodx = Math.floor(Math.random() * 25) + 1;
    foody = Math.floor(Math.random() * 25) + 1;
}

function handleGameOver() {
    clearInterval(gameInterval);
    alert("Game Over! Press OK to restart.");
    location.reload();
}

function main() {
    if (gameOver) return handleGameOver();

    let html = `<div class="food" style="grid-area: ${foody}/${foodx} ;"></div>`;

    if (snakeX === foodx && snakeY === foody) {
        changeFoodPosition();
        snakebody.push([foodx, foody]); 
    }

    for (let i = snakebody.length - 1; i > 0; i--) {
        snakebody[i] = snakebody[i - 1];
    }

    snakeX += velocityX;
    snakeY += velocityY;

   
    if (snakeX <= 0) {
        snakeX = 25;
    } else if (snakeX > 25) {
        snakeX = 1;
    }
    if (snakeY <= 0) {
        snakeY = 25;
    } else if (snakeY > 25) {
        snakeY = 1;
    }

    for (let i = 1; i < snakebody.length; i++) {
        if (snakebody[i][0] === snakeX && snakebody[i][1] === snakeY) {
            gameOver = true;
        }
    }

    snakebody[0] = [snakeX, snakeY];
    for (let i = 0; i < snakebody.length; i++) {
        html += `<div class="snake" style="grid-area: ${snakebody[i][1]}/${snakebody[i][0]} ;"></div>`;
    }
    board.innerHTML = html;
}
changeFoodPosition();
let gameInterval = setInterval(main, 200); 

document.addEventListener("keydown", snakemove);
