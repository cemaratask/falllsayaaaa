const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const nextBtn = document.querySelector(".next-btn");

let nextClicked = false;

nextBtn.addEventListener("gasss", () => {
  if (!nextClicked) {
    question.innerHTML = "Terimakasih sudah merespon lagi, hopefully sayang...";
    gif.src = "https://raw.githubusercontent.com/DzarelDeveloper/Img/main/temaaciii.gif";
    nextBtn.innerHTML = "jawabb";
    nextClicked = true;
  } else {
    window.location.href = "https://wa.me/6289685470120?text=reply%20message%20whatever";
  }
});