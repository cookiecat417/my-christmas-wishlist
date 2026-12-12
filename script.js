// My Christmas Wishlist: script.js
console.log("script.js is connected!");

// ----- Find Things -----
const cardPage = document.querySelector("#card-page");
const listPage = document.querySelector("#list-page");
const openButton = document.querySelector("#open-button");
const backButton = document.querySelector("#back-button");

// ----- Functions -----
function openList() {
    cardPage.hidden = true;
    listPage.hidden = false;
    console.log("openList ran");
}

function backToCard() {
    cardPage.hidden = false;
    listPage.hidden = true;
    console.log("backToCard ran");
}

// ----- Clicks -----
openButton.addEventListener("click", openList);
backButton.addEventListener("click", backToCard);