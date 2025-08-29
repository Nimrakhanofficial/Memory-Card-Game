  const emojis = ['🍎','🍌','🍓','🍇','🍎','🍌','🍓','🍇'];
    let shuffled = emojis.sort(() => 0.5 - Math.random());
    let board = document.getElementById("board");
    let message = document.getElementById("message");
    let timeEl = document.getElementById("time");
    let movesEl = document.getElementById("moves");
    let maxMovesEl = document.getElementById("maxMoves");

    let firstCard = null;
    let lockBoard = false;
    let matchedPairs = 0;
    let moves = 0;
    let maxMoves = 20; // 🟢 ab per card flip count hoga (isliye moves zyada rakhe)
    let time = 0;
    let timerInterval = null;
    let gameOver = false;

    maxMovesEl.textContent = maxMoves;

    function startTimer() {
      if (!timerInterval) {
        timerInterval = setInterval(() => {
          time++;
          timeEl.textContent = time;
        }, 1000);
      }
    }

    shuffled.forEach((emoji, index) => {
      let card = document.createElement("div");
      card.classList.add("card");
      card.dataset.emoji = emoji;
      card.dataset.index = index;
      card.innerHTML = "?";
      card.addEventListener("click", flipCard);
      board.appendChild(card);
    });

    function flipCard() {
      if (lockBoard || gameOver) return;
      if (this.classList.contains("flipped")) return;

      startTimer();

      // per card flip → +1 move
      moves++;
      movesEl.textContent = moves;

      // moves limit check
      if (moves > maxMoves && matchedPairs < emojis.length / 2) {
        gameOver = true;
        clearInterval(timerInterval);
        message.textContent = "❌ Game Over! Moves finished.";
        return;
      }

      this.classList.add("flipped");
      this.innerHTML = this.dataset.emoji;

      if (!firstCard) {
        firstCard = this;
      } else {
        if (firstCard.dataset.emoji === this.dataset.emoji) {
          matchedPairs++;
          firstCard = null;
          if (matchedPairs === emojis.length / 2) {
            clearInterval(timerInterval);
            message.textContent = `🎉 You Win! Time: ${time}s | Moves: ${moves}`;
          }
        } else {
          lockBoard = true;
          setTimeout(() => {
            this.classList.remove("flipped");
            firstCard.classList.remove("flipped");
            this.innerHTML = "?";
            firstCard.innerHTML = "?";
            firstCard = null;
            lockBoard = false;
          }, 1000);
        }
      }
    }