const jokeEl = document.getElementById('joke');
const jokeBtn = document.getElementById('jokeBtn');
const counterEl = document.getElementById('counter');

let jokeCount = 0;

jokeBtn.addEventListener('click', generateJoke);

generateJoke();

async function generateJoke() {
  const config = {
    headers: {
      Accept: 'application/json',
    },
  };

  jokeEl.classList.add('loading');

  try {
    const res = await fetch('https://icanhazdadjoke.com', config);
    const data = await res.json();

    // textContent is safer than innerHTML for data from an API
    jokeEl.textContent = data.joke;
    counterEl.textContent = `Jokes survived: ${jokeCount}`;
    jokeCount++;
  } catch (err) {
    jokeEl.textContent = 'Could not load a joke. Try again!';
  }

  jokeEl.classList.remove('loading');
}
