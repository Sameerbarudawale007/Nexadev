const contactForm = document.getElementById("contactform");
const typingElement = document.getElementById("typing");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const successMsg = document.getElementById("successMsg");

  nameError.textContent = "";
  emailError.textContent = "";
  messageError.textContent = "";
  successMsg.textContent = "";

  nameError.classList.add("hidden");
  emailError.classList.add("hidden");
  messageError.classList.add("hidden");
  successMsg.classList.add("hidden");

  let isValid = true;

  if (!name) {
    nameError.textContent = "Please enter your name.";
    nameError.classList.remove("hidden");
    isValid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email) {
    emailError.textContent = "Please enter your email.";
    emailError.classList.remove("hidden");
    isValid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = "Please write a correct form of email.";
    emailError.classList.remove("hidden");
    isValid = false;
  }

  if (!message) {
    messageError.textContent = "Please enter your message.";
    messageError.classList.remove("hidden");
    isValid = false;
  }

  if (isValid) {
    successMsg.textContent = "Message sent successfully!";
    successMsg.classList.remove("hidden");

    const scriptURL =
      "https://script.google.com/macros/s/AKfycbx470eGdjbqLWDGe23VoT5cBCmaxnc_K73GN_WPs-hI-3IbhOuvXNiX6WelJU5mFo5IpA/exec";
    const form = document.forms["submit-to-google-sheet"];

    fetch(scriptURL, {
      method: "POST",
      body: new FormData(form),
    })
      .then((response) => {
        console.log("Success!", response);
      })
      .catch((error) => {
        console.error("Error!", error.message);
      });
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const settingsModal = document.getElementById("settingsModal");

  window.openSettings = function () {
    settingsModal.classList.remove("hidden");
  };

  window.closeSettings = function () {
    settingsModal.classList.add("hidden");
  };

  window.colors = function changeSidebarColor(color) {
    const sidebar = document.querySelector("aside");
    sidebar.style.backgroundColor = color;
  };

  window.mainColors = function changeMainContentColor(color) {
    const mainContent = document.querySelector("main");
    mainContent.style.backgroundColor = color;
  };
});

const names = "I am John Doe, a Creative";
let i = 0;

function typeWriter() {
  if (i < names.length) {
    typingElement.innerHTML += names.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  } else {
    setTimeout(() => {
      typingElement.innerHTML = "";
      i = 0;
      typeWriter();
    }, 1000);
  }
}
typeWriter();
