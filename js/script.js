let hour = document.querySelector(".h"),
  min = document.querySelector(".m"),
  sec = document.querySelector(".s"),
  hoursNumber = document.querySelector(".hours"),
  minutesNumber = document.querySelector(".minutes");

function clocks() {
  let time = new Date(),
    seconds = time.getSeconds() * 6,
    minutes = time.getMinutes() * 6,
    hours = time.getHours() * 30;

  sec.style = `transform: rotate(${seconds}deg)`;
  min.style = `transform: rotate(${minutes}deg)`;
  hour.style = `transform: rotate(${hours}deg)`;

  hoursNumber.innerHTML =
    time.getHours() < 10 ? "0" + time.getHours() : time.getHours();
  minutesNumber.innerHTML =
    time.getMinutes() < 10 ? "0" + time.getMinutes() : time.getMinutes();

  setTimeout(() => clocks(), 1000);
}

clocks();

let links = document.querySelectorAll(".tabsItem");
let tabs = document.querySelectorAll(".tabsContentItem");

for (let i = 0; i < links.length; i++) {
  let link = links[i];
  let tab = tabs[i];
  link.addEventListener("click", () => {
    for (let i = 0; i < links.length; i++) {
      links[i].classList.remove("active");
      tabs[i].classList.remove("active");
    }
    tabView(link, tab);
  });
}

function tabView(el1, el2) {
  el1.classList.add("active");
  el2.classList.add("active");
}

let watchSeconds = document.querySelector(".stopwatch__seconds"),
  watchMinutes = document.querySelector(".stopwatch__minutes"),
  watchHours = document.querySelector(".stopwatch__hours"),
  watchBtn = document.querySelector(".stopwatch__btn"),
  watchInfo = document.querySelector(".tabsLink__span");



let continueBtn = document.querySelector(".stopwatch__continue");


watchBtn.after(continueBtn);




watchBtn.addEventListener("click", () => {
  if (watchBtn.innerHTML == "start") {
    watchBtn.innerHTML = "stop";
    watchInfo.classList.add("active");
    let i = Number(watchSeconds.innerHTML);
    setTimeout(() => stopWatch(i), 500);

  } else if (watchBtn.innerHTML == "stop") {
    watchBtn.innerHTML = "clear";
    watchInfo.classList.add("active_clear");
    watchInfo.classList.remove("active");

    
    continueBtn.style.display = "inline-block";

  } else if (watchBtn.innerHTML == "clear") {
    watchBtn.innerHTML = "start";
    watchInfo.classList.remove("active_clear");

   
    continueBtn.style.display = "none";

    watchSeconds.innerHTML = 0;
    watchMinutes.innerHTML = 0;
    watchHours.innerHTML = 0;
  }
});


continueBtn.addEventListener("click", () => {
 
  continueBtn.style.display = "none";
  watchBtn.innerHTML = "stop";
  watchInfo.classList.add("active");

  let s = Number(watchSeconds.innerHTML);
  stopWatch(s);
});


function stopWatch(seconds) {
  if (watchBtn.innerHTML == "stop") {
    if (seconds == 59) {
      seconds = 0;
      watchSeconds.innerHTML = 0;

      if (watchMinutes.innerHTML == 59) {
        watchMinutes.innerHTML = 0;
        watchHours.innerHTML++;
      } else {
        watchMinutes.innerHTML++;
      }
    } else {
      seconds++;
      watchSeconds.innerHTML = seconds;
    }
    setTimeout(() => stopWatch(seconds), 200);
  }
}
