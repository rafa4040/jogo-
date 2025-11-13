// emojis da Moranguinho e amigas (8 pares = 16 cards)
const emojis = [
  "🍓", "🍋", "🍊", "🍑",
  "🍎", "🍇", "🍮", "🍰",
  "🍓", "🍋", "🍊", "🍑",
  "🍎", "🍇", "🍮", "🍰"
];

// sons
const flipSound = new Audio("flip.mp3"); // som ao virar carta
const matchSound = new Audio("match.mp3"); // som ao acertar par

// embaralha os emojis
emojis.sort(() => 0.5 - Math.random());

const board = document.getElementById("gameBoard");
let flippedCards = [];
let lockBoard = false;
let matchedPairs = 0;

// função para criar brilho
function createSparkles() {
  const container = document.getElementById("sparkleContainer");
  
  for (let i = 0; i < 50; i++) { // 50 estrelinhas
    const sparkle = document.createElement("div");
    sparkle.classList.add("sparkle");
    sparkle.style.left = Math.random() * window.innerWidth + "px";
    sparkle.style.top = Math.random() * window.innerHeight + "px";
    sparkle.style.width = sparkle.style.height = (5 + Math.random() * 10) + "px";
    container.appendChild(sparkle);
    
    // remove depois da animação
    sparkle.addEventListener("animationend", () => sparkle.remove());
  }
}

emojis.forEach((emoji) => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">🍓</div>
      <div class="card-back">${emoji}</div>
    </div>
  `;
  board.appendChild(card);

  card.addEventListener("click", () => {
    if (lockBoard || card.classList.contains("flip")) return;

    // toca som de virar carta
    flipSound.currentTime = 0;
    flipSound.play();

    card.classList.add("flip");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      lockBoard = true;
      const [first, second] = flippedCards;
      const firstEmoji = first.querySelector(".card-back").textContent;
      const secondEmoji = second.querySelector(".card-back").textContent;

      if (firstEmoji === secondEmoji) {
        matchedPairs++;

        // toca som de acerto
        matchSound.currentTime = 0;
        matchSound.play();

        flippedCards = [];
        lockBoard = false;

        // mensagem fofa no final
        if (matchedPairs === emojis.length / 2) {
          setTimeout(() => {
            alert("🍓 Doce vitória! Você e a turma da Moranguinho arrasaram! 💕");
            createSparkles(); // ✨ ativa o brilho
          }, 400);
        }
      } else {
        setTimeout(() => {
          first.classList.remove("flip");
          second.classList.remove("flip");
          flippedCards = [];
          lockBoard = false;
        }, 900);
      }
    }
  });
});
