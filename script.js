'use strict';

const diceImg = document.querySelector('.dice');
const btnRoll = document.querySelector('.btn-roll-dice');
const btnHold = document.querySelector('.btn-hold');
const btnAgain = document.querySelector('.btn-again');

const player1Section = document.querySelector('.Player1');
const player2Section = document.querySelector('.Player2');
const p1TotalScore = document.querySelector('.P1-total-score');
const p2TotalScore = document.querySelector('.P2-total-score');
const p1CurrentScore = document.querySelector('.P1-current-score');
const p2CurrentScore = document.querySelector('.P2-current-score');

let scores, currentScore, activePlayer, playing;

function init() {
    scores = [0, 0];
    currentScore = 0;
    activePlayer = 0;
    playing = true;

    p1TotalScore.textContent = 0;
    p2TotalScore.textContent = 0;
    p1CurrentScore.textContent = 0;
    p2CurrentScore.textContent = 0;

    diceImg.src = 'dice-5.png';
    diceImg.style.visibility = 'visible';

    player1Section.classList.add('active');
    player2Section.classList.remove('active');
    player1Section.classList.remove('winner');
    player2Section.classList.remove('winner');
    btnAgain.classList.remove('winner-blink');
}
init();

function switchPlayer() {
    if (activePlayer === 0) {
        p1CurrentScore.textContent = 0;
    } else {
        p2CurrentScore.textContent = 0;
    }
    currentScore = 0;
    activePlayer = activePlayer === 0 ? 1 : 0;
    player1Section.classList.toggle('active');
    player2Section.classList.toggle('active');
}

btnRoll.addEventListener('click', function () {
    if (!playing) return;

    // Roulette effect
    let rollCount = 0;
    const maxRolls = 15; // How many images to cycle through
    let roulette = setInterval(() => {
        const tempDice = Math.floor(Math.random() * 6) + 1;
        diceImg.src = `dice-${tempDice}.png`;
        diceImg.style.visibility = 'visible';
        rollCount++;
        if (rollCount >= maxRolls) {
            clearInterval(roulette);

            // Final dice roll
            const dice = Math.floor(Math.random() * 6) + 1;
            diceImg.src = `dice-${dice}.png`;

            if (dice !== 1) {
                currentScore += dice;
                if (activePlayer === 0) {
                    p1CurrentScore.textContent = currentScore;
                } else {
                    p2CurrentScore.textContent = currentScore;
                }
            } else {
                currentScore = 0;
                if (activePlayer === 0) {
                    p1CurrentScore.textContent = 0;
                } else {
                    p2CurrentScore.textContent = 0;
                }
                switchPlayer();
            }
        }
    }, 25); // Speed of the roulette (ms)
});

document.addEventListener('keydown', function(e){
    if (!playing) return;
    if (e.key === 'Enter'){
        btnRoll.click();
    }
    if (e.key === 'Escape'){
        btnAgain.click();
    }
    if (e.code === 'Space'){
        btnHold.click();
    }
});

btnHold.addEventListener('click', function () {
    if (!playing || currentScore === 0) return;
    scores[activePlayer] += currentScore;

    if (activePlayer === 0) {
        p1TotalScore.textContent = scores[0];
        p1CurrentScore.textContent = 0;
    } else {
        p2TotalScore.textContent = scores[1];
        p2CurrentScore.textContent = 0;
    }

    if (scores[activePlayer] >= 100) {
        playing = false;
        diceImg.style.visibility = 'hidden';
        if (activePlayer === 0) {
            player1Section.classList.add('winner');
        } else {
            player2Section.classList.add('winner');
        }
        confetti({
            particleCount: 400,
            spread: 120,
            startVelocity: 60,
            scalar: 1.4,
            origin: { y: 0.6 }
        });
        btnAgain.classList.add('winner-blink');
    } else {
        currentScore = 0;
        switchPlayer();
    }
});



// New Game
btnAgain.addEventListener('click', init);