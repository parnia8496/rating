import "./style.css";

const rating = document.querySelectorAll(".rate-btn");
const Submit = document.querySelector("#submit-btn");
const ratingCard = document.querySelector("#rating-card");
const thankCard = document.querySelector("#thank-card");
const selected = document.querySelector("#selected-rating");
let selectedRating = null;

rating.forEach((rate) => {
  rate.addEventListener("click", () => {
    selectedRating = rate.textContent;
    rating.forEach((item) => {
      item.classList.remove("bg-orange", "text-white");
      item.classList.add("bg-dark-blue", "text-light-grey");
    });

    rate.classList.remove("bg-dark-blue", "text-light-grey");
    rate.classList.add("bg-orange", "text-white");
  });
});

Submit.addEventListener("click",()=>{
selected.textContent=selectedRating;
ratingCard.classList.add("hidden");
thankCard.classList.remove("hidden");
});
