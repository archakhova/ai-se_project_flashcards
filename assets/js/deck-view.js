import { hexToString } from "./colors.js";

const page = document.querySelector(".page");
const deckViewSection = document.querySelector("#deck-view");
const cardTemplate = deckViewSection.querySelector("#card-template");
const deckViewList = deckViewSection.querySelector(".gallery__list");
const deckViewTitle = deckViewSection.querySelector(".gallery__title");

function createFlashcardEl(card, deck) {
  const cardEl = cardTemplate.content.querySelector(".card").cloneNode(true);
  const titleEl = cardEl.querySelector(".card__titles");
  const flipButton = cardEl.querySelector(".card__flip-btn");
  const deleteButton = cardEl.querySelector(".card__delete-btn");
  let showingAnswer = false;

  titleEl.textContent = card.question;
  cardEl.classList.add(`card_color_${hexToString(deck.color)}`);

  flipButton.addEventListener("click", () => {
    showingAnswer = !showingAnswer;
    titleEl.textContent = showingAnswer ? card.answer : card.question;
    flipButton.setAttribute(
      "aria-label",
      showingAnswer ? "Show question" : "Show answer",
    );
  });

  deleteButton.addEventListener("click", () => {
    cardEl.remove();
  });

  return cardEl;
}

function renderDeckView(deck) {
  page.classList.remove("page_no-mobile-bar");
  deckViewTitle.textContent = deck.name;
  deckViewList.querySelectorAll(".card").forEach((cardEl) => {
    cardEl.remove();
  });
  deck.cards.forEach((card) => {
    deckViewList.append(createFlashcardEl(card, deck));
  });
}

export { renderDeckView };
