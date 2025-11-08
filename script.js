let currentJoke = "";


async function getJoke() {
  const response = await fetch("https://v2.jokeapi.dev/joke/Any?type=single");
  const data = await response.json();
  currentJoke = data.joke;

  document.getElementById("output").innerText = currentJoke;
}


function speakJoke() {
  if (!currentJoke) {
    alert("Please get a joke first!");
    return;
  }

  window.speechSynthesis.cancel();
  const speech = new SpeechSynthesisUtterance(currentJoke);
  speech.lang = "en-US";
  speech.pitch = 2;
  speech.rate = 2;
  window.speechSynthesis.speak(speech);
}


document.getElementById("jokeBtn").addEventListener("click", getJoke);
document.getElementById("speakBtn").addEventListener("click", speakJoke);
