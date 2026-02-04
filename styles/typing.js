const texts = ["Hi", "I'm Ivan Glenn"];
let index = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 100;
const delay = 1000;

document.addEventListener("DOMContentLoaded", () => {
  const typingElement = document.getElementById("typing");

  function typeEffect() {
    const currentText = texts[index];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex--);
    } else {
      typingElement.textContent = currentText.substring(0, charIndex++);
    }

    if (!isDeleting && charIndex === currentText.length) {
      setTimeout(() => (isDeleting = true), delay);
    }

    if (isDeleting && charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % texts.length;
    }

    setTimeout(typeEffect, speed);
  }

  typeEffect();
});
