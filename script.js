  let currentSlide = 1;
  const totalSlides = 2; // তোমার কতগুলো slide আছে সেটি লিখো

  setInterval(() => {
    // index update
    currentSlide = currentSlide % totalSlides + 1;

    // target slide id
    const slide = document.getElementById("slide1" + currentSlide);
    if (slide) {
      slide.scrollIntoView({ behavior: "smooth" });
    }
  }, 3000); // 3000 ms = 3 second

// ============== favorite ==============
const hearts = document.querySelectorAll(".favorite");
const heartCountElement = document.getElementById("favorite-count");

let heartCount = 0;

for (const heart of hearts) {
  heart.addEventListener("click", function () {
    if (heart.classList.contains("fa-regular")) {
      heart.classList.remove("fa-regular");
      heart.classList.add("fa-solid", "text-red-500");
      heartCount++;
    } else {
      heart.classList.remove("fa-solid", "text-red-500");
      heart.classList.add("fa-regular");
      heartCount--;
    }
    heartCountElement.innerText = heartCount;
  });
}
