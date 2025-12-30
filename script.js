const [
  start_button,
  dialog,
  timerCurrent,
  wpmCurrent,
  accuracyCurrent,
  highscore,
  testText,
] = [
  document.querySelector(".start-button"),
  document.querySelector("#startDialog"),
  document.querySelector(".time-current"),
  document.querySelector(".wpm-current"),
  document.querySelector(".acc-current"),
  document.querySelector(".highscore-num"),
  document.querySelector(".test-text-container"),
];

[(start_button, dialog)].map((item) =>
  item.addEventListener("click", () => {
    dialog.classList.add("hidden");
  })
);

function livecheck(text, typedText) {
  [...typedText].map((char) => {
    let newEl = document.createElement("span");
    newEl.textContent = char;
  });
}
