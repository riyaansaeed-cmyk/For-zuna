
const petals = document.querySelectorAll(".petal");
const message = document.querySelector(".message");

let bloomedPetals = 0;

petals.forEach(petal => {
    petal.addEventListener("animationend", event => {
        if (event.animationName !== "bloom") return;

        bloomedPetals++;

        if (bloomedPetals === petals.length) {
            message.classList.add("visible");
        }
    });
});
