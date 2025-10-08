// Task Number 1

const button = document.getElementById("btn");
const body = document.body;

button.addEventListener("click", function () {
    body.classList.toggle("darkMode");

    if (body.classList.contains("darkMode")) {
        button.innerHTML = "Light";

        button.style.backgroundColor = "#fff";
        button.style.color = "#000";
    } else {
        button.innerHTML = "Dark";

        button.style.backgroundColor = "#000";
        button.style.color = "#fff";
    }
});

//Task number 2

const input = document.getElementById("inputName");
const show = document.getElementById("showinput");

input.addEventListener("input",function () {
    const name =input.value.trim();
    if(name){
       show.textContent  = `Hello ${name}`;
    }
    else{
        show.textContent  = `Hello!`;
    }
});

//Task number 3

const images = [
    "https://images.unsplash.com/photo-1648994594278-4bd900caed85?q=80&w=767&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

    "https://images.unsplash.com/photo-1699588443584-269798ecd184?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1728724642718-7b03846e3720?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    "https://images.unsplash.com/photo-1738475789024-62044a27b25c?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

]

let currentIndex = 0;
const imageGallery = document.getElementById ("imageGallery");
const preBtn = document.getElementById("prebtn");
const nextBtn = document.getElementById("nextbtn");

nextBtn.addEventListener( "click", function () {
    currentIndex++;
    if(currentIndex>=images.length){
        currentIndex = 0;
    }
    imageGallery.src = images[currentIndex]

})
preBtn.addEventListener("click",function() {
    currentIndex--;
    if(currentIndex<0){
        currentIndex = images.length-1;

    }
    imageGallery.src=images[currentIndex];
})

// Task Number 4

const form = document.getElementById('contactForm');
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');

    function showError(message) {
      emailError.textContent = message;
      emailError.style.display = 'block';
      email.classList.add('invalid');
      email.setAttribute('aria-invalid', 'true');
    }

    function hideError() {
      emailError.textContent = '';
      emailError.style.display = 'none';
      email.classList.remove('invalid');
      email.removeAttribute('aria-invalid');
    }

    form.addEventListener('submit', function (e) {

      hideError();

      const value = email.value.trim();

      if (!value) {
        e.preventDefault();
        showError('Email is required!');
        email.focus();
        return;
      }})

//Task Number 5

const commentBox = document.getElementById("commentArea");
const wordsRemain = document.getElementById("words");
const maxlength = 240;

commentBox.addEventListener("input",function () {
    const currentlength = commentBox.value.length;
    const remaining = maxlength-currentlength;
      if (remaining >= 0) {
        words.textContent = `${remaining} characters remaining`;
        words.classList.remove("red")
      }
      else{
         words.textContent = `${Math.abs(remaining)} characters over limit!`;
        words.classList.add("red");
      }
})

//Task Number 6

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {
  question.addEventListener("click", function() {
    const openItem = document.querySelector(".faq-item.active");

    if (openItem && openItem !== this.parentElement) {
      openItem.classList.remove("active");
    }

    this.parentElement.classList.toggle("active");
  });
});

//Task number 7

const addButtons = document.querySelectorAll(".add-btn");
const cartCount = document.getElementById("cartCount");
let count = 0;

addButtons.forEach((button) => {
  button.addEventListener("click", () => {
    count++;
    cartCount.textContent = count;
  });
});

//Task number 9
const todoItems = document.querySelectorAll("#todoList li");

todoItems.forEach((item) => {
  item.addEventListener("dblclick", function () {
    const currentText = this.textContent;
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.className = "edit-input";

    this.textContent = "";
    this.appendChild(input);
    input.focus();

    input.addEventListener("keypress", function (e) {
      if (e.key === "Enter") {
        item.textContent = this.value;
      }
    });

    input.addEventListener("blur", function () {
      item.textContent = this.value;
    });
  });
});
