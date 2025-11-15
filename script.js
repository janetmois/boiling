let soft = document.querySelector("#soft");
let medium = document.querySelector("#medium");
let hard = document.querySelector("#hard");
let text = document.querySelector("#text");

let softTimer = 1;
let softTime = softTimer * 60;
let mediumTimer = 5;
let mediumTime = mediumTimer * 60;
let hardTimer = 9;
let hardTime = hardTimer * 60;

// let audio = new Audio("https://cdn.glitch.global/11e30d3c-e162-4c38-92db-c9ad1e5e2c27/11072-bulkanja-zelja-v-kotle.mp3?v=1651472892207");

soft.addEventListener("click", () => {
  let timerId = setInterval(calculateTime, 1000);
  function calculateTime() {
    const countdown = document.querySelector("#soft");
    let minutes = Math.floor(softTime / 60);
    let seconds = softTime % 60;
    if (seconds < 10) {
      seconds = "0" + seconds;
    }
    countdown.textContent = `${minutes} : ${seconds}`;
    softTime--;
    if (softTime < 0) {
      stopTimer();
      softTime = 0;
      audio.stop();
    }
    function stopTimer() {
      clearInterval(timerId);
    }
    if ((soft = "clicked")) {
      medium.style.display = "none";
      hard.style.display = "none";
      back.style.display = "block";
      myVideo.style.display = "block";
      audio.play();
      text.style.display = "none";
    }
  }
});

medium.addEventListener("click", () => {
  let timerId = setInterval(calculateTime, 1000);
  function calculateTime() {
    const countdown = document.querySelector("#medium");
    let minutes = Math.floor(mediumTime / 60);
    let seconds = mediumTime % 60;
    if (seconds < 10) {
      seconds = "0" + seconds;
    }
    countdown.textContent = `${minutes} : ${seconds}`;
    mediumTime--;
    if (mediumTime < 0) {
      stopTimer();
      mediumTime = 0;
      audio.stop();
    }
    function stopTimer() {
      clearInterval(timerId);
    }
    if ((medium = "clicked")) {
      soft.style.display = "none";
      hard.style.display = "none";
      back.style.display = "block";
      myVideo.style.display = "block";
      document.querySelector("#audio").play();
      // audio.play();
      text.style.display = "none";
    }
  }
});

hard.addEventListener("click", () => {
  let timerId = setInterval(calculateTime, 1000);
  function calculateTime() {
    const countdown = document.querySelector("#hard");
    let minutes = Math.floor(hardTime / 60);
    let seconds = hardTime % 60;
    if (seconds < 10) {
      seconds = "0" + seconds;
    }
    countdown.textContent = `${minutes} : ${seconds}`;
    hardTime--;
    if (hardTime < 0) {
      stopTimer();
      hardTime = 0;
      audio.stop();
    }
    function stopTimer() {
      clearInterval(timerId);
    }
    if ((hard = "clicked")) {
      soft.style.display = "none";
      medium.style.display = "none";
      back.style.display = "block";
      myVideo.style.display = "block";
      audio.play();
      text.style.display = "none";
    }
  }
});

back.addEventListener("click", reload);
function reload() {
  window.location.reload();
}
