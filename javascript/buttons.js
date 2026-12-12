let current = 0;

let przesun = () => {
  const PRZEPISY = document.querySelectorAll(".przepis");
  current++;
  if (current >= PRZEPISY.length) {
    current = 0;
  }
  for (let i = 0; i < PRZEPISY.length; i++) {
    PRZEPISY[i].style.display = "none";
  }
  PRZEPISY[current].style.display = "flex";
};


let cofnij = () => {
  const PRZEPISY = document.querySelectorAll(".przepis");
  for (let i = 0; i < PRZEPISY.length; i++) {
    PRZEPISY[i].style.display = "none";
  }
  current--;
  if (current < 0) {
    current = PRZEPISY.length - 1;
  }
  PRZEPISY[current].style.display = "flex";
};

$(document).on("click", "#nextBtn", przesun);
$(document).on("click", "#prevBtn", cofnij);

