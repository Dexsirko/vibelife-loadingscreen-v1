// --- Fond d’écran dynamique ---
const images = [
  "images/image_1.png",
  "images/image_2.png",
  "images/image_3.png",
  "images/image_4.png",
  "images/image_5.png",
  "images/image_6.png",
  "images/image_7.png",
  "images/image_8.png",
  "images/image_9.png"
];
let bgIndex = 0;
const background = document.getElementById('background');

function changeBackground() {
  bgIndex = (bgIndex + 1) % images.length;
  background.style.backgroundImage = `url('${images[bgIndex]}')`;
}
background.style.backgroundImage = `url('${images[0]}')`;
setInterval(changeBackground, 5000); // toutes les 5 secondes

// --- Tips aléatoires ---
const tips = [
  "Les taxis et le métro sont le moyen le plus rapide pour se balader en ville.",
  "Vos voitures peuvent être améliorées au garage.",
  "Faire de l'illégal est plus compliqué que de rester dans la légalitée.",
  "Pensez à lire le règlement avant de jouer.",
  "Rejoignez notre Discord pour suivre les nouveautés !"
];
const tipBox = document.getElementById('tip-box');
const tipText = document.getElementById('tip-text');

function changeTip() {
  const randomTip = tips[Math.floor(Math.random() * tips.length)];
  tipText.style.opacity = 0;
  setTimeout(() => {
    tipText.textContent = "💡 " + randomTip;
    tipText.style.opacity = 1;
  },);
}
changeTip();
setInterval(changeTip, 7000); // toutes les 7 secondes
