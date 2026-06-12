const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const profileImage = document.querySelector("#profileImage");
const year = document.querySelector("#year");

const imageCandidates = [
  "assets/20240504_151850.jpg",
  "profile.jpg",
  "profile.jpeg",
  "profile.png",
  "portrait.jpg",
  "portrait.jpeg",
  "portrait.png",
  "photo.jpg",
  "photo.jpeg",
  "photo.png",
  "image.jpg",
  "image.jpeg",
  "image.png",
  "IMG_20240612.jpg",
  "IMG_20240612.jpeg",
  "IMG_20240612.png"
];

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

function loadFirstAvailableImage(candidates) {
  let index = 0;

  function tryNextImage() {
    if (index >= candidates.length) {
      profileImage.removeAttribute("src");
      profileImage.alt = "Profile image could not be loaded";
      return;
    }

    const candidate = candidates[index];
    const tester = new Image();

    tester.onload = () => {
      profileImage.src = candidate;
      profileImage.alt = "Portfolio profile photo";
    };

    tester.onerror = () => {
      index += 1;
      tryNextImage();
    };

    tester.src = candidate;
  }

  tryNextImage();
}

loadFirstAvailableImage(imageCandidates);
