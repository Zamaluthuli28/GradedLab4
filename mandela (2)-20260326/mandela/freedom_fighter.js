//Keeps track of things we need to remember
let favoriteCount = 0;
let totalImages = 6;
let remaining = totalImages;

let originalOrder = [];

//When the page has fully loaded this must set everything up
document.addEventListener("DOMContentLoaded", function () {
  let allImages = document.querySelectorAll("#pics img");

  allImages.forEach(function (img) {
    originalOrder.push(img);
  });

  allImages.forEach(function (img, index) {
    img.addEventListener("click", function () {
      moveToFavorites(img, index + 1);
    });
  });
});

//Move an image to Favorites

function moveToFavorites(img, imgNumber) {
  if (img.classList.contains("selected")) {
    return;
  }

  favoriteCount = favoriteCount + 1;
  remaining = remaining - 1;

  img.classList.add("selected");

  let favoritesArea = document.getElementById("favorites");
  favoritesArea.appendChild(img);

  img.onclick = function () {
    revertToMain(img, imgNumber);
  };

  addAction("Moved " + img.src + " to favorites");

  let confirmation = document.getElementById("confirmation");
  confirmation.textContent =
    "Image " + imgNumber + " selected as favorite number " + favoriteCount;

  updateCounter();

  if (remaining === 0) {
    confirmation.textContent = "All images have been selected!";
  }
}

//Revert an image back to main area

function revertToMain(img, imgNumber) {
  if (!img.classList.contains("selected")) {
    return;
  }

  img.classList.remove("selected");

  favoriteCount = favoriteCount - 1;
  remaining = remaining + 1;

  let picsArea = document.getElementById("pics");

  let targetIndex = originalOrder.indexOf(img);

  let currentImages = picsArea.querySelectorAll("img");

  let inserted = false;
  for (let i = 0; i < currentImages.length; i++) {
    let currentIndex = originalOrder.indexOf(currentImages[i]);
    if (currentIndex > targetIndex) {
      picsArea.insertBefore(img, currentImages[i]);
      inserted = true;
      break;
    }
  }

  if (!inserted) {
    picsArea.appendChild(img);
  }

  img.onclick = function () {
    moveToFavorites(img, imgNumber);
  };

  addAction("Reverted " + img.src + " back to the main list");

  updateCounter();
  let confirmation = document.getElementById("confirmation");
  confirmation.textContent =
    "Image reverted. " + remaining + " image(s) remaining.";
}

//Add a bullet point to actions list

function addAction(message) {
  let actionsList = document.getElementById("actions");
  let bullet = document.createElement("li");
  bullet.textContent = message;
  actionsList.appendChild(bullet);
}

//Update the remaining counter display

function updateCounter() {
  let counterDisplay = document.getElementById("counter");
  counterDisplay.textContent = "Images remaining to select: " + remaining;
}
