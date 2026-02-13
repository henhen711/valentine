const messages = [
  "Are you sure?",
  "Really sure?",
  "Are you really really sure?",
  "Pleaseeee 🥺",
  "please Thickums",
  "Please Elizabeth 😭",
  "Don't break my heart 💔",
  "I'll cry 😭",
  "Last chance..."
];

let messageIndex = 0;

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(
    window.getComputedStyle(yesButton).fontSize
  );

  yesButton.style.fontSize = `${Math.min(currentSize * 1.3, 100)}px`;
}

function handleYesClick() {
  window.location.href = "yes.html";
}
