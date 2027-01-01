const label = document.querySelector("#card-label");
const cardElement = document.querySelector(".card");
const number = document.querySelector("#card-number");
const symbol = document.querySelector("#card-symbol");
const prompt = document.querySelector("#prompt");
const cardHint = document.querySelector("#card-hint");
const action = document.querySelector("#action");
const controlHint = document.querySelector("#control-hint");
const deckPicker = document.querySelector("#deck");
const instructions = document.querySelector("#instructions");

const hints = {
  "Hum it": "Hum or whistle it. No words or lyrics!",
  "Who am I?": "Do your best impression. You can talk, but don't say any names.",
  "TV & film": "Act out the show or film without saying a word."
};

let deck = [];
let lastCard;
let revealed = false;

function drawCard() {
  if (deck.length === 0) {
    deck = [...(deckPicker.value === "kids" ? kidsCards : cards)];
    for (let i = deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [deck[i], deck[j]] = [deck[j], deck[i]];
    }
    if (deck.length > 1 && deck[deck.length - 1] === lastCard) {
      [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
    }
  }
  lastCard = deck.pop();
  return lastCard;
}

function hideCard() {
  label.textContent = "YOUR NEXT CARD";
  delete cardElement.dataset.type;
  number.textContent = "✦";
  symbol.textContent = "?";
  prompt.textContent = "Ready for your close-up?";
  cardHint.textContent = "Make sure only the actor can see the screen.";
  action.innerHTML = 'Reveal my card <span aria-hidden="true">↗</span>';
  controlHint.textContent = "Keep it secret from the guessers!";
  revealed = false;
}

deckPicker.addEventListener("change", () => {
  deck = [];
  lastCard = undefined;
  instructions.textContent = deckPicker.value === "kids"
    ? "Act it out without talking and let everyone guess!"
    : "Act, hum or impersonate, and let everyone guess. Follow the rule on your card!";
  hideCard();
});

action.addEventListener("click", () => {
  if (!revealed) {
    const card = drawCard();
    label.textContent = card.category.toUpperCase();
    cardElement.dataset.type = card.category === "Hum it" ? "hum"
      : card.category === "Who am I?" ? "impression" : "act";
    number.textContent = "✦";
    symbol.textContent = "✳";
    prompt.textContent = card.prompt;
    cardHint.textContent = hints[card.category] ?? "Act it out without saying a word.";
    action.innerHTML = 'Next card <span aria-hidden="true">↗</span>';
    controlHint.textContent = "Tap next before passing the phone.";
    revealed = true;
  } else {
    hideCard();
  }
});
