const closeFace = document.querySelector(".close");
const openFace  = document.querySelector(".open");

// When the closed face is clicked, show open
closeFace.addEventListener("click", () => {
  openFace.classList.add("active");
  openFace.setAttribute("aria-hidden", "false");

  closeFace.classList.remove("active");
  closeFace.setAttribute("aria-hidden", "true");
});

// When the open face is clicked, show closed
openFace.addEventListener("click", () => {
  closeFace.classList.add("active");
  closeFace.setAttribute("aria-hidden", "false");

  openFace.classList.remove("active");
  openFace.setAttribute("aria-hidden", "true");
});
