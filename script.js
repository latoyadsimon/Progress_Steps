const progress = document.getElementById("progress");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
const circles = document.querySelectorAll(".circle");

let currentActive = 1;

next.addEventListener("click", () => {
  currentActive++;
  //   console.log(currentActive);
  if (currentActive > circles.length) {
    // this helps us not go past the actual amount of items in the nodes list array
    currentActive = circles.length;
  }
  // console.log(currentActive);
  update();
});
prev.addEventListener("click", () => {
  currentActive--;
  //   console.log(currentActive);
  if (currentActive < 1) {
    // this helps us not go past the actual amount of items in the nodes list array
    currentActive = 1;
  }
  // console.log(currentActive);
  update();
});

function update() {
  circles.forEach((circle, index) => {
    if (index < currentActive) {
      circle.classList.add("active");
    } else {
      circle.classList.remove("active");
    }
  });

  const actives = document.querySelectorAll(".active");
  //   console.log(actives.length, circles.length);
  //   console.log((actives.length / circles.length)*100);
  // we want the progress bar to hit each circle so it needs to  be a little less than 50, 75, etc.
  //we are adding the percent so that it changes the width to a unit of measurement it can use.
  progress.style.width =
    ((actives.length - 1) / (circles.length - 1)) * 100 + "%";

  if (currentActive === 1) {
    prev.disabled = true;
  } else if (currentActive === circles.length) {
    next.disabled = true;
  } else {
    prev.disabled = false;
    next.disabled = false;
  }
}
