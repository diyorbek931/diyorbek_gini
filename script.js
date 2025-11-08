    const coin = document.getElementById("coin");
    const scoreEl = document.getElementById("score");
    const upgradeBtn = document.getElementById("upgradeBtn");
    const restartBtn = document.getElementById("restartBtn");
    let score = 0;
    let clickPower = 1;
    let backgrounds = [
      "linear-gradient(120deg,#ffeaa7,#fab1a0)",
      "linear-gradient(120deg,#a29bfe,#81ecec)",
      "linear-gradient(120deg,#55efc4,#00cec9)",
      "linear-gradient(120deg,#fab1a0,#ff7675)",
      "linear-gradient(120deg,#ffeaa7,#74b9ff)"
    ];
    let bgIndex = 0;

    // coin click
    coin.addEventListener("click", () => {
      score += clickPower;
      scoreEl.textContent = "Tanga: " + score;
      // tanga qimirlaydi
      coin.style.transform = "scale(0.85) rotate(15deg)";
      setTimeout(()=> coin.style.transform = "scale(1)", 100);

      // 100 bosishda fon o'zgaradi
      if (score % 100 === 0) {
        bgIndex = (bgIndex + 1) % backgrounds.length;
        document.body.style.background = backgrounds[bgIndex];
      }
    });

    // upgrade
    upgradeBtn.addEventListener("click", () => {
      if (score >= 1000) {
        score -= 1000;
        clickPower++;
        scoreEl.textContent = "Tanga: " + score;
        upgradeBtn.textContent = `⚡ Kuchaytirish (${1000 * (clickPower)}): +1 kuch`;
      } else {
        alert("Yetarli tanga yo‘q!");
      }
    });

    // restart
    restartBtn.addEventListener("click", () => {
      score = 0;
      clickPower = 1;
      bgIndex = 0;
      scoreEl.textContent = "Tanga: 0";
      document.body.style.background = backgrounds[0];
      upgradeBtn.textContent = "⚡ Kuchaytirish (1000)";
    });