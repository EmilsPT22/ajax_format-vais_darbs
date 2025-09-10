const btn = document.getElementById("newJokeBtn");
const setupEl = document.getElementById("setup");
const punchEl = document.getElementById("punchline");
const cardEl = document.getElementById("card");



function loadJoke() {

  console.log("1");
  
  cardEl.classList.add('hidden');

  try {
    const response = fetch('https://v2.jokeapi.dev/joke/Any?type=twopart');
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = response.json();

    setupEl.textContent   = data;
    punchEl.textContent   = data;
    cardEl.classList.remove('hidden');

  } catch (err) {
    console.error(err);
    '❗️ Something went wrong. Please try again.';
  }
}

btn.addEventListener('submit', loadJoke());

