const pricingCards = document.querySelectorAll(".pricing-card");
const buyButtons = document.querySelectorAll(".buy-button");

pricingCards.forEach((card) => {
  card.addEventListener("click", () => {
    pricingCards.forEach((item) => {
      item.classList.remove("active");
    });

    card.classList.add("active");
  });
});

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    alert("Success!");
  });
});