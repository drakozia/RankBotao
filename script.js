const botao = document.getElementById("botao");

// Mude estes valores para personalizar
const cores = ["#ff3b30", "#0a2adf", "#d418bb", "#daab14", "#28ce19", "#3a8acc"];
const quantidade = 150;

botao.addEventListener("click", () => {
  tocarPop();
  const area = botao.getBoundingClientRect();
  const x = area.left + area.width / 2;
  const y = area.top + area.height / 2;

  for (let i = 0; i < quantidade; i++) {
    criarConfete(x, y);
  }
});

function criarConfete(x, y) {
  const confete = document.createElement("div");
  confete.className = "confete";
  confete.style.left = x + "px";
  confete.style.top = y + "px";
  confete.style.background = cores[Math.floor(Math.random() * cores.length)];
  document.body.appendChild(confete);

  // Para onde o confete voa
  const dx = (Math.random() - 0.5) * 600;
  const dy = -Math.random() * 350 - 50;
  const giro = Math.random() * 1080 - 540;

  const animacao = confete.animate(
    [
      { transform: "translate(0, 0) rotate(0deg)", opacity: 1, easing: "ease-out" },
      { transform: `translate(${dx}px, ${dy}px) rotate(${giro / 2}deg)`, opacity: 1, offset: 0.4, easing: "ease-in" },
      { transform: `translate(${dx * 1.3}px, ${dy + 600}px) rotate(${giro}deg)`, opacity: 0 }
    ],
    { duration: 1500 + Math.random() * 1000 }
  );

  // Apaga o confete quando termina
  animacao.onfinish = () => confete.remove();
}
const audio = new AudioContext();

function tocarPop() {
  audio.resume();

  const som = audio.createOscillator();
  const volume = audio.createGain();
  const agora = audio.currentTime;

  // O tom cai bem rápido, e isso dá o efeito de "pop"
  som.frequency.setValueAtTime(600, agora);
  som.frequency.exponentialRampToValueAtTime(100, agora + 0.1);

  volume.gain.setValueAtTime(0.5, agora);
  volume.gain.exponentialRampToValueAtTime(0.01, agora + 0.1);

  som.connect(volume);
  volume.connect(audio.destination);
  som.start(agora);
  som.stop(agora + 0.1);
}
