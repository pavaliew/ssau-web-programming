const list = document.getElementById("orderedList");
const actionButton = document.getElementById("actionButton");

list.addEventListener("click", (event) => {
  const item = event.target.closest(".list-panel__item");
  if (!item) return;

  actionButton.textContent = item.textContent.trim();

  const prevSelected = list.querySelector(".list-panel__item--selected");
  if (prevSelected) {
    prevSelected.classList.remove("list-panel__item--selected");
  }
  item.classList.add("list-panel__item--selected");
});

// Клик по кнопке — убрать первый пункт из начала и добавить его в конец
actionButton.addEventListener("click", () => {
  const firstItem = list.firstElementChild;
  if (!firstItem) return;

  list.append(firstItem);
});