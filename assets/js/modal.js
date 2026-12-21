export const modal = document.querySelector("#confirmation-modal");
const cancelBtn = modal.querySelector(".modal__btn_type_cancel");
const confirmBtn = modal.querySelector(".modal__btn_type_confirm");

cancelBtn.addEventListener("click", () => {
  modal.classList.remove("modal_visible");
  currentDeckEl = null;
});

export let currentDeckEl = null;

confirmBtn.addEventListener("click", () => {
  currentDeckEl.remove();
  modal.classList.remove("modal_visible");
  currentDeckEl = null;
});

export function openConfirmationModal(deckEl) {
  currentDeckEl = deckEl;
  modal.classList.add("modal_visible");
}
