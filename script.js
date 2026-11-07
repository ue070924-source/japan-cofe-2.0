const secondImage = document.querySelector(".second");

setInterval(() => {
    secondImage.classList.toggle("active");
}, 5000);


const menuTrack = document.querySelector(".menu-items");

const nextButton = document.querySelector(".menu-next");
const prevButton = document.querySelector(".menu-prev");

function moveMenu(direction) {
    const card = menuTrack.querySelector(".menu-item");
    const gap = parseFloat(getComputedStyle(menuTrack).gap) || 0;

    const distance = card.getBoundingClientRect().width + gap;

    menuTrack.scrollBy({
        left: distance * direction,
        behavior: "smooth"
    });
}

nextButton.addEventListener("click", () => {
    moveMenu(1);
});

prevButton.addEventListener("click", () => {
    moveMenu(-1);
});

