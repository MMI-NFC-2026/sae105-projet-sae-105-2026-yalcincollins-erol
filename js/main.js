// Un seul menu déroulant à la fois, y compris au clavier.
const menus = document.querySelectorAll(".masthead details");

function closeMenus(except) {
  for (const menu of menus) {
    if (menu !== except) menu.open = false;
  }
}

for (const menu of menus) {
  menu.addEventListener("toggle", () => {
    if (menu.open) closeMenus(menu);
  });
}

document.addEventListener("click", (event) => {
  if (!event.target.closest(".masthead summary")) closeMenus();
});

document.addEventListener("focusin", (event) => {
  closeMenus(event.target.closest("details"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const menu = document.querySelector(".masthead details[open]");
    if (menu) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }
});

// Créer les chiffres seulement à la première ouverture du menu.
const secretLink = document.querySelector(".secret-link");
if (secretLink) {
  const menu = secretLink.closest("details");
  if (menu.open) createSecretCode();
  else menu.addEventListener("toggle", createSecretCode, { once: true });
}

function createSecretCode() {
  const code = document.createElement("span");
  code.className = "secret-code";
  code.setAttribute("aria-hidden", "true");

  function randomDigit() {
    return Math.floor(Math.random() * 10);
  }

  for (let i = 0; i < 60; i++) {
    const digit = document.createElement("span");
    digit.textContent = randomDigit();
    digit.style.left = (Math.random() - .5) * .4 + "em";
    digit.style.top = (Math.random() - .5) * .3 + "em";
    digit.style.animationDelay = -Math.random() * 4 + "s";
    code.append(digit);
  }

  // Chaque chiffre change au moment où son fondu le rend invisible.
  code.addEventListener("animationiteration", (event) => {
    event.target.textContent = randomDigit();
  });
  secretLink.prepend(code);
}

// Le défilement natif permet aussi de parcourir les images au doigt.
for (const gallery of document.querySelectorAll(".gallery")) {
  const track = gallery.querySelector(".slides");
  const controls = gallery.querySelector(".controls");
  const choices = controls.querySelectorAll(".pick");
  const counter = controls.querySelector("[aria-live]");
  const count = track.children.length;
  if (count < 2) continue;
  let index = -1;

  // La distance entre deux diapositives inclut l’espace entre les images.
  function slideStep() {
    return (track.scrollWidth - track.clientWidth) / (count - 1);
  }

  function display(number) {
    const next = (number + count) % count;
    // Au passage de la dernière image à la première, éviter de tout faire défiler.
    track.scrollTo({
      left: next * slideStep(),
      behavior: Math.abs(index - next) > 1 ? "instant" : "auto"
    });
  }

  function update() {
    const position = Math.round(track.scrollLeft / slideStep());
    if (position === index || position < 0 || position >= count) return;
    index = position;
    if (counter) {
      const current = String(index + 1).padStart(2, "0");
      counter.textContent = current + " / " + String(count).padStart(2, "0");
    }
    choices.forEach((choice, i) => {
      choice.setAttribute("aria-pressed", String(i === index));
    });
    // La touche Tab doit atteindre le lien de la diapositive visible.
    track.querySelectorAll(".action").forEach((link, i) => {
      link.tabIndex = i === index ? 0 : -1;
    });
  }

  controls.hidden = false;
  controls.querySelector(".prev").addEventListener("click", () => display(index - 1));
  controls.querySelector(".next").addEventListener("click", () => display(index + 1));
  choices.forEach((choice, i) => choice.addEventListener("click", () => display(i)));
  track.addEventListener("scroll", update, { passive: true });
  track.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      track.focus({ preventScroll: true });
      display(index + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  update();
}

// Démonstration locale. Aucune saisie ne quitte le navigateur.
const contact = document.querySelector(".contact-form");
if (contact) {
  contact.addEventListener("submit", (event) => {
    event.preventDefault();
    document.querySelector("dialog").showModal();
  });
}
