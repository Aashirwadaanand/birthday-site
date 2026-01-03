let current = 1;

/* NAVIGATION */
function nextPage() {
  document.getElementById("page" + current).classList.remove("active");
  current++;
  document.getElementById("page" + current).classList.add("active");

  if (current === 4) startTyping();
}

/* MUSIC */
function toggleMusic() {
  const music = document.getElementById("bgMusic");
  music.paused ? music.play() : music.pause();
}

/* CANDLE */
const flame = document.getElementById("flame");
const nextBtn = document.getElementById("nextBtn");

if (flame) flame.addEventListener("click", blowOut);

function blowOut() {
  if (flame.classList.contains("out")) return;
  flame.classList.add("out");
  setTimeout(() => nextBtn.style.display = "inline-block", 500);
}

/* CAKE */
function cutCake() {
  const knife = document.querySelector(".knife");
  const cake = document.querySelector(".cake");
  knife.style.top = "-20px";
  setTimeout(() => cake.classList.add("cut"), 700);
}

/* TYPING MESSAGE */
const message = `H-Appy birthday ❤️
Its honestly crazy how life works, its just few years back, i never imagined that you'd become one of my closest friends🫂, someone i genuinely trust and feel comfortable with😚. In this period we laughed so many many times, had random convos  💭💬🗯like anything, stupid jokes, serious talks (which u may not like sometimes 😅 but listens for me)and small moment that is not small for me. When we talk it's not like forced ; they just flow naturally. I love how kind u are, the way to manage things around you. You make people heard, valued and comfortable. I am genuinely grateful for the bond we share, for the memories we created(in patna, saharsa,and ofc raipur we had so much fun, 10 days flew like nothing 😭) .`;
let i = 0;

function startTyping() {
  const wish = document.getElementById("wish");
  wish.innerHTML = "";
  i = 0;

  function type() {
    if (i < message.length) {
      wish.innerHTML += message.charAt(i);
      i++;
      setTimeout(type, 40);
    }
  }
  type();
}
