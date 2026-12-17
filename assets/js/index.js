import { decks, getDeckByID } from "./decks.js";

import { hexToString } from "./colors.js";

import { renderCarouselView } from "./carousel.js";

import { renderDeckView } from "./deck-view.js";

import { currentDeckEl, modal } from "./modal.js";

const page = document.querySelector(".page");
const deckTemplate = document.querySelector("#deck-template");
const decksList = document.querySelector(".gallery__list");

const homeSection = document.querySelector("#home");
const deckViewSection = document.querySelector("#deck-view");
const practiceButton = deckViewSection.querySelector(".gallery__practice-btn");
const notFoundSection = document.querySelector("#not-found");
const carouselSection = document.querySelector("#carousel");
const mainContent = document.querySelector(".page__main-content");

let currentDeck = null;

function showView(currentSection, display) {
  const sections = [
    homeSection,
    deckViewSection,
    notFoundSection,
    carouselSection,
  ];

  sections.forEach((section) => {
    section.style.display = "none";
  });

  currentSection.style.display = display;
}

function renderHomeView() {
  showView(homeSection, "block");
  page.classList.remove("page_no-mobile-bar");
  homeSection.style.display = "block";
  deckViewSection.style.display = "none";
  notFoundSection.style.display = "none";
  carouselSection.style.display = "none";
}

function createDeckEl(item) {
  const deckEl = deckTemplate.content.querySelector(".card").cloneNode(true);

  const deckTitleEl = deckEl.querySelector(".card__titles");
  deckTitleEl.textContent = item.name;

  const deckCountEl = deckEl.querySelector(".card__count");
  deckCountEl.textContent = `${item.cards.length} cards`;

  const deckLinkEl = deckEl.querySelector(".card__link");
  deckLinkEl.href = `#deck/${item.id}`;

  const deleteBtn = deckEl.querySelector(".card__delete-btn");
  deleteBtn.addEventListener("click", () => {
    modal.classList.add("modal_visible");
    currentDeckEl = deckEl;
  });

  const colorName = hexToString(item.color);
  deckEl.classList.add(`card_color_${colorName}`);

  return deckEl;
}

function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  decksList.prepend(deckEl);
}

function renderNotFoundView() {
  showView(notFoundSection, "flex");
  page.classList.add("page_no-mobile-bar");
  homeSection.style.display = "none";
  deckViewSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "flex";
}

function router() {
  const hash = window.location.hash.slice(1) || "home";

  mainContent.classList.remove(`page__main-content_location_carousel`);

  if (hash === "home") {
    renderHomeView();
  } else if (hash.startsWith("deck/")) {
    const deckID = hash.slice("deck/".length);
    const deck = getDeckByID(deckID);

    if (!deck) {
      renderNotFoundView();
      return;
    }

    currentDeck = deck;

    showView(deckViewSection, "block");
    renderDeckView(deck);
  } else if (hash.startsWith("carousel/")) {
    const parts = hash.split("/");
    const deckID = parts[1];
    const deck = getDeckByID(deckID);

    if (!deck) {
      renderNotFoundView();
      return;
    }

    showView(carouselSection, "flex");
    mainContent.classList.add("page__main-content_location_carousel");

    page.classList.add("page_no-mobile-bar");
    renderCarouselView(deck);
  } else {
    renderNotFoundView();
  }
}

practiceButton.addEventListener("click", () => {
  if (!currentDeck) {
    return;
  }

  window.location.hash = `carousel/${currentDeck.id}`;
});

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);

decks.forEach(renderDeckEl);
