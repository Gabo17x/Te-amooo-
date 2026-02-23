const messages = [
  "Me encantas más de lo que debería 😌💛",
  "No sé qué hice para merecerte, pero gracias 🥺💛",
  "Si sonreír fuera delito, tú estarías en problemas 😏✨",
  "Tú + yo = mi plan favorito ",
  "Pensarte ya es mi hobby favorito 😘",
  "Contigo todo se siente más bonito 🌹",
  "No te presumo… pero debería 😌🔥",
  "Si el amor tuviera nombre, tendría el tuyo 💛",
  "Te elegiría una y mil veces 💛",
  "No necesito suerte, te tengo a ti 🍀💛",
  "Eres ese mensaje que siempre quiero recibir 📱💛",
  "Contigo me quedo, sin pensarlo 💍✨",
  "Me encantas!!😏💛",
  "Dulce TE AMOOO",
  "Dulce, eres lo más bonito que me pasó 💛",
  "Mi lugar favorito siempre será contigo, Dulce 💛",
  "Dulce, tu sonrisa calma todo 🥺✨",
  "Cada día te elijo a ti, Dulce 💛",
];

function createTextBubble() {
  const bubble = document.createElement("div");
  bubble.className = "text-bubble";
  bubble.innerText =
    messages[Math.floor(Math.random() * messages.length)];

  const left = Math.random() * 80 + 10;
  const top = Math.random() * 80 + 10;

  bubble.style.position = "absolute";
  bubble.style.left = left + "vw";
  bubble.style.top = top + "vh";

  const container = document.getElementById("bubbles-text");
  container.appendChild(bubble);

  setTimeout(() => {
    const rect = bubble.getBoundingClientRect();

    if (rect.right > window.innerWidth) {
      const newLeft = window.innerWidth - rect.width - 10;
      bubble.style.left = `${newLeft}px`;
    }

    if (rect.bottom > window.innerHeight) {
      const newTop = window.innerHeight - rect.height - 10;
      bubble.style.top = `${newTop}px`;
    }

    if (rect.left < 0) {
      bubble.style.left = "10px";
    }

    if (rect.top < 0) {
      bubble.style.top = "10px";
    }
  }, 10);

  setTimeout(() => {
    bubble.remove();
  }, 8000);
}

setInterval(createTextBubble, 500);