const card = document.querySelector(".card");

const shareButton = document.querySelector(
  ".card__share-button"
);

const shareMenu = document.querySelector(
  ".card__share-menu"
);

function toggleShareMenu() {
  const isOpen =
    card.classList.toggle("card--share-open");

  shareButton.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
}

shareButton.addEventListener(
  "click",
  toggleShareMenu
);

document.addEventListener("click", (event) => {
  const clickedInsideCard =
    card.contains(event.target);

  if (!clickedInsideCard) {
    card.classList.remove("card--share-open");

    shareButton.setAttribute(
      "aria-expanded",
      "false"
    );
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    card.classList.remove("card--share-open");

    shareButton.setAttribute(
      "aria-expanded",
      "false"
    );
  }
});