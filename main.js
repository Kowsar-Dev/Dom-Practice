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

input.addEventListener("input", function () {
  const name = input.value.trim();
  if (name) {
    show.textContent = `Hello ${name}`;
  } else {
    show.textContent = `Hello!`;
  }
});

//Task number 3

const images = [
  "https://images.unsplash.com/photo-1648994594278-4bd900caed85?q=80&w=767&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",

  "https://images.unsplash.com/photo-1699588443584-269798ecd184?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1728724642718-7b03846e3720?q=80&w=872&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  "https://images.unsplash.com/photo-1738475789024-62044a27b25c?q=80&w=725&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
];

let currentIndex = 0;
const imageGallery = document.getElementById("imageGallery");
const preBtn = document.getElementById("prebtn");
const nextBtn = document.getElementById("nextbtn");

nextBtn.addEventListener("click", function () {
  currentIndex++;
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }
  imageGallery.src = images[currentIndex];
});
preBtn.addEventListener("click", function () {
  currentIndex--;
  if (currentIndex < 0) {
    currentIndex = images.length - 1;
  }
  imageGallery.src = images[currentIndex];
});

// Task Number 4

const form = document.getElementById("contactForm");
const email = document.getElementById("email");
const emailError = document.getElementById("emailError");

function showError(message) {
  emailError.textContent = message;
  emailError.style.display = "block";
  email.classList.add("invalid");
  email.setAttribute("aria-invalid", "true");
}

function hideError() {
  emailError.textContent = "";
  emailError.style.display = "none";
  email.classList.remove("invalid");
  email.removeAttribute("aria-invalid");
}

form.addEventListener("submit", function (e) {
  hideError();

  const value = email.value.trim();

  if (!value) {
    e.preventDefault();
    showError("Email is required!");
    email.focus();
    return;
  }
});

//Task Number 5

const commentBox = document.getElementById("commentArea");
const wordsRemain = document.getElementById("words");
const maxlength = 240;

commentBox.addEventListener("input", function () {
  const currentlength = commentBox.value.length;
  const remaining = maxlength - currentlength;
  if (remaining >= 0) {
    words.textContent = `${remaining} characters remaining`;
    words.classList.remove("red");
  } else {
    words.textContent = `${Math.abs(remaining)} characters over limit!`;
    words.classList.add("red");
  }
});

//Task Number 6

const questions = document.querySelectorAll(".question");

questions.forEach((question) => {
  question.addEventListener("click", function () {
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

//Task number 10

const form = document.getElementById("loginForm");
const password = document.getElementById("password");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault();
  errorMsg.textContent = "";
  successMsg.textContent = "";
  if (password.value.length < 8) {
    errorMsg.textContent = "Password must be at least 8 characters long!";
  } else {
    successMsg.textContent = "Login Successful!";
  }
});

//Task number 11
const commentInput = document.getElementById("commentInput");
const postBtn = document.getElementById("postBtn");
const commentList = document.getElementById("commentList");
const errorMsg = document.getElementById("errorMsg");

postBtn.addEventListener("click", function () {
  const text = commentInput.value.trim();

  if (text === "") {
    errorMsg.textContent = "Please write something before posting!";
    return;
  }

  errorMsg.textContent = "";

  const newComment = document.createElement("div");
  newComment.classList.add("comment");

  const time = new Date().toLocaleString();
  newComment.innerHTML = `
        <p>${text}</p>
        <div class="time">Posted at: ${time}</div>
        <button class="delete-btn">Delete</button>
      `;
  commentList.prepend(newComment);
  commentInput.value = "";
  const deleteBtn = newComment.querySelector(".delete-btn");
  deleteBtn.addEventListener("click", function () {
    newComment.remove();
  });
});

//Task number 12

const removeBtn = document.querySelectorAll(".remove-btn");
const lielem = document.querySelectorAll("li");

removeBtn.forEach(function (tn) {
  tn.addEventListener("click", function () {
    tn.parentElement.remove();
  });
});

//  13 NUMBER TASK

const stars = document.querySelectorAll(".star");

stars.forEach((star) => {
  star.addEventListener("click", function () {
    const rating = parseInt(star.getAttribute("data-value"));

    stars.forEach((s) => s.classList.remove("gold"));

    for (let i = 0; i < rating; i++) {
      stars[i].classList.add("gold");
    }
  });
});

// 14 NUMBER TASK

const addBtn = document.getElementById("add-expense-btn");
const tableBody = document.querySelector("#expense-table tbody");

addBtn.addEventListener("click", function () {
  // নতুন row তৈরি
  const newRow = document.createElement("tr");

  // Date input
  const dateCell = document.createElement("td");
  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateCell.appendChild(dateInput);
  newRow.appendChild(dateCell);

  // Description input
  const descCell = document.createElement("td");
  const descInput = document.createElement("input");
  descInput.type = "text";
  descInput.placeholder = "Description";
  descCell.appendChild(descInput);
  newRow.appendChild(descCell);

  // Amount input
  const amountCell = document.createElement("td");
  const amountInput = document.createElement("input");
  amountInput.type = "number";
  amountInput.placeholder = "Amount";
  amountCell.appendChild(amountInput);
  newRow.appendChild(amountCell);

  // Remove button
  const actionCell = document.createElement("td");
  const removeBtn = document.createElement("button");
  removeBtn.innerText = "Remove";
  removeBtn.classList.add("remove-btn");
  removeBtn.addEventListener("click", function () {
    newRow.remove(); // row remove করা
  });
  actionCell.appendChild(removeBtn);
  newRow.appendChild(actionCell);

  // নতুন row table body তে add করা
  tableBody.appendChild(newRow);
});

//15 NUMBER TASK

const tagContainer = document.getElementById("tag-container");
const input = document.getElementById("tag-input");

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter" && input.value.trim() !== "") {
    e.preventDefault();
    createTag(input.value.trim());
    input.value = "";
  }
});

function createTag(text) {
  const tag = document.createElement("div");
  tag.classList.add("tag");
  tag.innerHTML = `${text} <span>&times;</span>`;

  tag.querySelector("span").addEventListener("click", function () {
    tag.remove();
  });

  tagContainer.insertBefore(tag, input);
}

//   16  NUMBER TASK

const links = document.querySelectorAll(".nav-link");

links.forEach((link) => {
  link.addEventListener("click", function () {
    document.querySelector(".active")?.classList.remove("active");

    this.classList.add("active");
  });
});

//   17 NUMBER TASK

const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");
const button = document.getElementById("complete-btn");

let progress = 0;

button.addEventListener("click", () => {
  if (progress < 100) {
    progress += 10;
    progressBar.style.width = progress + "%";
    progressText.textContent = `Progress: ${progress}%`;
  } else {
    alert("Course Completed!");
  }
});

// 18 NUMBER TASK

const passwordInput = document.getElementById("password");
const toggleIcon = document.getElementById("toggleIcon");

toggleIcon.addEventListener("click", () => {
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
    toggleIcon.innerHTML = '<i class="fa-solid fa-eye"></i>';
  } else {
    passwordInput.type = "password";
    toggleIcon.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
  }
});

//   19 NUMBER TASK

const avatar = document.getElementById("avatar");
const dropdown = document.getElementById("dropdownMenu");
avatar.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdown.style.display =
    dropdown.style.display === "block" ? "none" : "block";
});
document.addEventListener("click", () => {
  dropdown.style.display = "none";
});

//20 NUMBER TASK

const sendBtn = document.getElementById("sendBtn");
const banner = document.getElementById("messageBanner");

sendBtn.addEventListener("click", () => {
  banner.classList.add("show");

  setTimeout(() => {
    banner.classList.remove("show");
  }, 3000);
});

//21 NUMBER TASK

const searchBer = document.getElementById("searchBox");
const contact = document.getElementById("contactList");
const contacts = contact.querySelectorAll("li");

searchBer.addEventListener("keyup", function () {
  const filter = searchBer.value.toLowerCase().trim();

  for (let i = 0; i < contacts.length; i++) {
    const element = contacts[i].textContent.toLowerCase().trim();
    if (element.includes(filter)) {
      contacts[i].style.display = "";
    } else {
      contacts[i].style.display = "none";
    }
  }
});

//22 NUMBER TASK

const selectAll = document.getElementById("selectAll");
const emails = document.querySelectorAll(".email");

selectAll.addEventListener("change", function () {
  emails.forEach((email) => {
    email.checked = selectAll.checked;
  });
});

emails.forEach((email) => {
  email.addEventListener("change", function () {
    const allChecked = Array.from(emails).every((e) => e.checked);
    selectAll.checked = allChecked;
  });
});

// 23 NUMBER TASK

const pizzaForm = document.getElementById("pizzaForm");
const priceDisplay = document.getElementById("priceDisplay");

pizzaForm.addEventListener("change", (e) => {
  const selectedSize = e.target.value;

  if (selectedSize === "Large") {
    priceDisplay.textContent = "Price: $15.99";
  } else if (selectedSize === "Medium") {
    priceDisplay.textContent = "Price: $12.99";
  } else if (selectedSize === "Small") {
    priceDisplay.textContent = "Price: $9.99";
  }
});

// 24 NUMBER TASK

const slider = document.getElementById("volumeSlider");
const volumeValue = document.getElementById("volumeValue");

slider.addEventListener("input", () => {
  volumeValue.textContent = slider.value;
});

// 25 NUMBER TASK

const form = document.getElementById("multiStepForm");
const steps = document.querySelectorAll(".form-step");
let currentStep = 0;

function showStep(step) {
  steps.forEach((s, i) => {
    s.classList.toggle("active", i === step);
  });
}

form.addEventListener("click", (e) => {
  if (e.target.classList.contains("next-btn")) {
    if (currentStep < steps.length - 1) {
      currentStep++;
      showStep(currentStep);
    }
  } else if (e.target.classList.contains("prev-btn")) {
    if (currentStep > 0) {
      currentStep--;
      showStep(currentStep);
    }
  }
});

showStep(currentStep);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Form submitted successfully! 🎉");
});

//26 NUMBER TASK

const modal = document.getElementById("modal");
const openBtn = document.getElementById("openModalBtn");
const closeBtn = document.getElementById("closeModal");

openBtn.addEventListener("click", () => {
  modal.style.display = "flex";
});

closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

// 27 NUMBER TASK

const taskList = document.getElementById("tasks");

taskList.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = btn.closest("li");
  if (!li) return;

  if (btn.classList.contains("up")) {
    moveUp(li);
  } else if (btn.classList.contains("down")) {
    moveDown(li);
  }
  updateButtonsState();
});

function moveUp(li) {
  const prev = li.previousElementSibling;
  if (prev) {
    taskList.insertBefore(li, prev);
  }
}

function moveDown(li) {
  const next = li.nextElementSibling;
  if (next) {
    taskList.insertBefore(next, li);
  }
}

function updateButtonsState() {
  const items = taskList.querySelectorAll("li");
  items.forEach((item, idx) => {
    const upBtn = item.querySelector(".btn.up");
    const downBtn = item.querySelector(".btn.down");

    upBtn.disabled = idx === 0;
    downBtn.disabled = idx === items.length - 1;
  });
}

updateButtonsState();

//28 NUMBER TASk

const tabLinks = document.querySelectorAll(".tab-link");
const tabContents = document.querySelectorAll(".tab-content");

tabLinks.forEach((link) => {
  link.addEventListener("click", () => {
    // Remove 'active' class from all
    tabLinks.forEach((btn) => btn.classList.remove("active"));
    tabContents.forEach((content) => content.classList.remove("active"));

    // Add 'active' to clicked button + corresponding tab content
    link.classList.add("active");
    document.getElementById(link.dataset.tab).classList.add("active");
  });
});

//29 NUMBER TASk

const copyBtn = document.getElementById("copyBtn");
const codeBox = document.getElementById("codeBox");

copyBtn.addEventListener("click", () => {
  const textToCopy = codeBox.innerText;
  navigator.clipboard.writeText(textToCopy);

  copyBtn.innerText = "Copied!";

  setTimeout(() => {
    copyBtn.innerText = "Copy Code";
  }, 1000);
});

 //  30 NUMBER TASK

const postContainer = document.getElementById("postContainer");
const loader = document.getElementById("loader");

let postCount = 0;

function createPosts(num) {
  for(let i=0; i<num ; i++){
     postCount++;
     const post = document.createElement("div");
     post.classList.add("post");
     post.innerHTML =`<h3> post ${postCount} </h3>
     <p>This is a sample post content for number ${postCount}.
     Keep scrolling for more posts!</p>`;
     postContainer.appendChild(post);
  }
}

createPosts(5);

window.addEventListener("scroll", () => {
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 10) {
    loader.style.display = "block";

    setTimeout(() => {
      loader.style.display = "none";
      createPosts(5);
    }, 1500);
  }
});

//31 NUMBER TASK

const a = document.getElementById("quantity");
const b = document.querySelector("#totalPrice");
const c = document.querySelectorAll("input[name = 'product' ] ");

let price = 0;
c.forEach(radio =>{
    radio.addEventListener("change",()=>{
        price = parseInt(radio.value);
       total()

    })

} )

a.addEventListener("change",()=>{
 total()
})

function total (){
    const q = parseInt(a.value);
    const total = price*q;
    b.textContent = `Total: $${total || 0}`;

}

//32 NUMBER TASK

const celsiusInput = document.getElementById("celsius");
const fahrenheitInput = document.getElementById("fahrenheit");

// Celsius → Fahrenheit
celsiusInput.addEventListener("input", () => {
  const c = parseFloat(celsiusInput.value);
  if (!isNaN(c)) {
    fahrenheitInput.value = ((c * 9) / 5 + 32).toFixed(2);
  } else {
    fahrenheitInput.value = "";
  }
});

// Fahrenheit → Celsius
fahrenheitInput.addEventListener("input", () => {
  const f = parseFloat(fahrenheitInput.value);
  if (!isNaN(f)) {
    celsiusInput.value = (((f - 32) * 5) / 9).toFixed(2);
  } else {
    celsiusInput.value = "";
  }
});

//33 NUMBER TASK

const countdownEl = document.getElementById("countdownTimer");

let timeLeft = 3600;

function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
    2,
    "0"
  )}:${String(secs).padStart(2, "0")}`;
}

// Initial display
countdownEl.textContent = formatTime(timeLeft);

// Countdown function
const timerInterval = setInterval(() => {
  timeLeft--;
  countdownEl.textContent = formatTime(timeLeft);

  if (timeLeft <= 0) {
    clearInterval(timerInterval);
    countdownEl.textContent = "Sale Ended!";
  }
}, 1000);

//34 NUMBER TASK

const progressBar1 = document.getElementById("progressBar");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY; // how much user scrolled
  const docHeight = document.documentElement.scrollHeight - window.innerHeight; // total scrollable height
  const scrollPercent = (scrollTop / docHeight) * 100; // percentage

  progressBar1.style.width = scrollPercent + "%";
});



// 35 NUMBER TASK



document.addEventListener("DOMContentLoaded", () => {
  const weightInput = document.getElementById("weight");
  const heightInput = document.getElementById("height");
  const bmiResult = document.getElementById("bmiResult");

  function calculateBMI() {
    const weight = parseFloat(weightInput.value);
    const height = parseFloat(heightInput.value);

    if (!weight || !height) {
      bmiResult.textContent = "BMI: - | Category: -";
      return;
    }

    const heightMeters = height / 100;
    const bmi = weight / (heightMeters * heightMeters);
    const bmiRounded = bmi.toFixed(2);

    let category = "";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi < 25) category = "Normal";
    else if (bmi < 30) category = "Overweight";
    else category = "Obese";

    bmiResult.textContent = `BMI: ${bmiRounded} | Category: ${category}`;
  }

  weightInput.addEventListener("input", calculateBMI);
  heightInput.addEventListener("input", calculateBMI);
});



// 36 NUMBER TASK



const hamburger = document.getElementById("hamburger");
const sidebar = document.getElementById("sidebar");
const body = document.body;

hamburger.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});
document.addEventListener("click", (e) => {
  if (!sidebar.contains(e.target) && !hamburger.contains(e.target)) {
    sidebar.classList.remove("open");
  }
});


// 37 NUMBER TASK

const galleryImages = document.querySelectorAll('.gallery img');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const closeBtn = document.getElementById('closeBtn');

    // When a thumbnail is clicked
    galleryImages.forEach(img => {
      img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src.replace('/300/200', '/1000/700'); // Larger version
      });
    });

    // Close button
    closeBtn.addEventListener('click', () => {
      lightbox.style.display = 'none';
    });

    // Click outside image to close
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.style.display = 'none';
      }
    });


// 38 NUMBER TASK



(function () {
  const dropArea = document.getElementById("dropArea");
  const fileInput = document.getElementById("fileInput");
  const fileList = document.getElementById("fileList");
  const chooseBtn = document.getElementById("chooseBtn");
  const statusText = document.getElementById("statusText");

  // internal array to hold files (File objects)
  let filesStore = [];

  // helpers
  function humanFileSize(bytes) {
    const thresh = 1024;
    if (Math.abs(bytes) < thresh) return bytes + " B";
    const units = ["KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    let u = -1;
    do {
      bytes /= thresh;
      ++u;
    } while (Math.abs(bytes) >= thresh && u < units.length - 1);
    return bytes.toFixed(1) + " " + units[u];
  }

  function updateStatus() {
    if (filesStore.length === 0) {
      statusText.textContent = "No files selected";
    } else {
      statusText.textContent =
        filesStore.length +
        " file" +
        (filesStore.length > 1 ? "s" : "") +
        " selected";
    }
  }

  function renderFileList() {
    fileList.innerHTML = "";
    if (filesStore.length === 0) return;
    filesStore.forEach((f, idx) => {
      const li = document.createElement("li");
      li.className = "file-item";
      li.innerHTML = `
        <div class="file-meta">
          <div>
            <div class="file-name">${escapeHtml(f.name)}</div>
            <div class="file-size">${humanFileSize(f.size)}</div>
          </div>
        </div>
        <div>
          <button class="remove-btn" data-index="${idx}" aria-label="Remove ${escapeHtml(
        f.name
      )}">Remove</button>
        </div>
      `;
      fileList.appendChild(li);
    });
    updateStatus();
  }

  // sanitize small text for insertion
  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, function (m) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      }[m];
    });
  }

  // add files (FileList or Array)
  function addFiles(newFiles) {
    // convert FileList -> array and append
    const arr = Array.from(newFiles);
    // simple dedupe by name+size+lastModified
    arr.forEach((f) => {
      const exists = filesStore.some(
        (existing) =>
          existing.name === f.name &&
          existing.size === f.size &&
          existing.lastModified === f.lastModified
      );
      if (!exists) filesStore.push(f);
    });
    renderFileList();
  }

  // remove file by index
  fileList.addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-btn")) {
      const idx = Number(e.target.dataset.index);
      if (!Number.isNaN(idx)) {
        filesStore.splice(idx, 1);
        renderFileList();
      }
    }
  });

  // click to open native picker
  chooseBtn.addEventListener("click", () => fileInput.click());
  dropArea.addEventListener("click", () => fileInput.click());

  // file input change
  fileInput.addEventListener("change", (e) => {
    addFiles(e.target.files);
    // reset input so same file can be chosen again if removed
    fileInput.value = "";
  });

  // Drag & Drop events
  ["dragenter", "dragover"].forEach((evt) => {
    dropArea.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      dropArea.classList.add("highlight");
    });
  });

  ["dragleave", "dragend", "drop"].forEach((evt) => {
    dropArea.addEventListener(evt, (e) => {
      e.preventDefault();
      e.stopPropagation();
      // if leaving to outside, remove highlight
      // for drop we also remove
      if (evt === "drop" || evt === "dragleave" || evt === "dragend") {
        dropArea.classList.remove("highlight");
      }
    });
  });

  // handle drop
  dropArea.addEventListener("drop", (e) => {
    const dt = e.dataTransfer;
    if (!dt) return;
    // dt.files is a FileList
    addFiles(dt.files);
  });

  // keyboard accessibility: Enter or Space opens file picker
  dropArea.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      fileInput.click();
    }
  });

  // optional: support paste (Ctrl+V) to drop files (some browsers)
  window.addEventListener("paste", (e) => {
    if (
      e.clipboardData &&
      e.clipboardData.files &&
      e.clipboardData.files.length
    ) {
      addFiles(e.clipboardData.files);
    }
  });

  // initial render
  renderFileList();
})();



// 39 NUMBER TASK





const colorInput = document.getElementById("themeColor");

const previewBox = document.getElementById("previewBox");

const buttons = previewBox.querySelectorAll("button");

// যখন কালার চেঞ্জ হবে

colorInput.addEventListener("input", () => {
  const color = colorInput.value;

  // প্রিভিউ বক্সের ব্যাকগ্রাউন্ড চেঞ্জ

  previewBox.style.background = color;

  // contrast হিসাব করে টেক্সট কালার ঠিক করা

  const textColor = getContrastColor(color);

  previewBox.style.color = textColor;

  // বাটন কালারও টেক্সট অনুযায়ী পরিবর্তন করা

  buttons.forEach((btn) => {
    btn.style.background = textColor;

    btn.style.color = color;
  });
});

// contrast color বের করার function (light/dark detection)

function getContrastColor(hex) {
  const r = parseInt(hex.substr(1, 2), 16);

  const g = parseInt(hex.substr(3, 2), 16);

  const b = parseInt(hex.substr(5, 2), 16);

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness > 155 ? "#000000" : "#FFFFFF";
}



// 40 NUMBER TASK



const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});

// 41 NUMBER TASK

let highlightBtn = document.getElementById("highlightBtn");

let textContent = document.getElementById("textContent"); // ঠিক করা

highlightBtn.addEventListener("click", () => {
  let selection = window.getSelection();

  if (selection.rangeCount > 0) {
    let range = selection.getRangeAt(0);

    // Check if selection is inside the content div

    if (textContent.contains(range.commonAncestorContainer)) {
      let span = document.createElement("span"); // comma বাদ দিলাম

      span.className = "highlight";

      range.surroundContents(span);

      // Clear selection

      selection.removeAllRanges();
    }
  }
});



 // 42 NUMBER TASK



let textEditor = document.getElementById("textEditor");

let stats = document.getElementById("stats");

function updateStatus() {

  let text = textEditor.value;

  let words = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  let chars = text.length;

  let readingTime = Math.ceil(words / 200);

  stats.textContent = `words : ${words} | Characters: ${chars} | Reading Time: ${readingTime} min`

};

 textEditor.addEventListener('input', updateStatus);



//43 NUMBER TASK



let notes = document.getElementById('notes');

let statuse = document.getElementById('statuse');

let timeoutId;

notes.addEventListener('input', () => {

  statuse.textContent = "Saving...";

  statuse.classList.remove('saved');

  clearTimeout(timeoutId);

  timeoutId = setTimeout(() => {

    statuse.textContent = "All changes saved ✓";

    statuse.classList.add('saved');

  }, 2000);

});




//44 NUMBER TASK



let ttsBtn = document.getElementById('ttsBtn');

let article = document.getElementById("article");

let paragraphs = article.querySelectorAll("p");

let utterance = null;

let currentIndex = 0;

function readParagraph(index) {

  if (index >= paragraphs.length) {

    ttsBtn.textContent = "Read Aloud";

    currentIndex = 0;

    return;

  }

  let text = paragraphs[index].textContent;

  utterance = new SpeechSynthesisUtterance(text);

  // Highlight current paragraph

  paragraphs.forEach(p => p.classList.remove('highlight'));

  paragraphs[index].classList.add('highlight');

  utterance.onend = () => {

    readParagraph(index + 1);

  };

  speechSynthesis.speak(utterance);

}

ttsBtn.addEventListener('click', () => {

  if (speechSynthesis.speaking) {

    speechSynthesis.cancel(); // Stop reading

    ttsBtn.textContent = "Read Aloud";

    paragraphs.forEach(p => p.classList.remove('highlight'));

    currentIndex = 0;

  } else {

    ttsBtn.textContent = "Stop Reading";

    readParagraph(currentIndex);

  }

});





//45 NUMBER TASK



function parseMarkdown(mdText) {

  let html = mdText;

  // Headers

  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');

  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');

  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // Bold **text**

  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // Italic *text*

  html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

  // Inline code `code`

  html = html.replace(/`(.*?)`/g, '<code>$1</code>');

  // Line breaks

  html = html.replace(/\n/g, '<br>');

  return html;

}

const markdownInput = document.getElementById('markdownInput');

const markdownPreview = document.getElementById('markdownPreview');

markdownInput.addEventListener('input', () => {

  const mdText = markdownInput.value;

  markdownPreview.innerHTML = parseMarkdown(mdText);

});



//46 NUMBER TASK



const table = document.getElementById("employeeTable");

const headers = table.querySelectorAll("th");

let sortDirection = {};

headers.forEach((header, index) => {
  sortDirection[index] = "asc";

  header.addEventListener("click", () => {
    const tbody = table.querySelector("tbody");

    const rows = Array.from(tbody.querySelectorAll("tr"));

    const columnType = header.dataset.column; // name, department, salary

    const dir = sortDirection[index];

    rows.sort((a, b) => {
      let cellA = a.cells[index].textContent;

      let cellB = b.cells[index].textContent;

      // Convert salary to number

      if (columnType === "salary") {
        cellA = Number(cellA);

        cellB = Number(cellB);
      }

      if (cellA < cellB) return dir === "asc" ? -1 : 1;

      if (cellA > cellB) return dir === "asc" ? 1 : -1;

      return 0;
    });

    // Remove existing rows

    tbody.innerHTML = "";

    // Append sorted rows

    rows.forEach((row) => tbody.appendChild(row));

    // Toggle sort direction

    sortDirection[index] = dir === "asc" ? "desc" : "asc";

    // Update arrow

    headers.forEach((h) => (h.querySelector(".arrow").textContent = ""));

    header.querySelector(".arrow").textContent =
      sortDirection[index] === "asc" ? "↑" : "↓";
  });
});



//47 NUMBER TASK



const table = document.getElementById("inventoryTable");

table.addEventListener("click", (e) => {
  const cell = e.target;

  if (cell.tagName.toLowerCase() !== "td") return;

  if (cell.classList.contains("editing")) return; // Already editing

  const originalText = cell.textContent;

  cell.classList.add("editing");

  const input = document.createElement("input");

  input.type = "text";

  input.value = originalText;

  cell.textContent = "";

  cell.appendChild(input);

  input.focus();

  // Save on Enter

  input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      cell.textContent = input.value;

      cell.classList.remove("editing");
    }
  });

  // Save on click outside

  input.addEventListener("blur", () => {
    cell.textContent = input.value;

    cell.classList.remove("editing");
  });
});



// 48 NUMBER TASK



const posts = Array.from({ length: 49 }, (_, i) => `Blog Post #${i + 1}`);

const postsPerPage = 10;

let currentPage = 1;

const postsContainer = document.getElementById("postsContainer");

const pagination = document.getElementById("pagination");

function renderPosts(page) {
  postsContainer.innerHTML = "";

  const start = (page - 1) * postsPerPage;

  const end = start + postsPerPage;

  const pagePosts = posts.slice(start, end);

  pagePosts.forEach((post) => {
    const div = document.createElement("div");

    div.className = "post";

    div.textContent = post;

    postsContainer.appendChild(div);
  });
}

function renderPagination() {
  pagination.innerHTML = "";

  const pageCount = Math.ceil(posts.length / postsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    const btn = document.createElement("button");

    btn.textContent = i;

    if (i === currentPage) btn.classList.add("active");

    btn.addEventListener("click", () => {
      currentPage = i;

      renderPosts(currentPage);

      renderPagination();
    });

    pagination.appendChild(btn);
  }
}

// Initial render

renderPosts(currentPage);

renderPagination();



// 49 NUMBER TASK



const jobContainer = document.getElementById("jobContainer");

const locationFilters = document.querySelectorAll(".location");

const jobTypeFilters = document.querySelectorAll(".jobType");

const salaryFilters = document.querySelectorAll(".salary");

function filterJobs() {
  const selectedLocations = Array.from(locationFilters)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);

  const selectedJobTypes = Array.from(jobTypeFilters)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);

  const selectedSalaries = Array.from(salaryFilters)
    .filter((cb) => cb.checked)
    .map((cb) => cb.value);

  const jobs = jobContainer.querySelectorAll(".job-card");

  jobs.forEach((job) => {
    const jobLocation = job.dataset.location;

    const jobType = job.dataset.jobtype;

    const salary = Number(job.dataset.salary);

    let salaryMatch =
      selectedSalaries.length === 0 ||
      selectedSalaries.some((range) => {
        const [min, max] = range.split("-").map(Number);

        return salary >= min && salary <= max;
      });

    const show =
      (selectedLocations.length === 0 ||
        selectedLocations.includes(jobLocation)) &&
      (selectedJobTypes.length === 0 || selectedJobTypes.includes(jobType)) &&
      salaryMatch;

    job.classList.toggle("hidden", !show);
  });
}

// Attach event listeners

[...locationFilters, ...jobTypeFilters, ...salaryFilters].forEach((cb) => {
  cb.addEventListener("change", filterJobs);
});

// Initial render

filterJobs();




// 50 NUMBER TASK



function updateProgress(task) {
  const children = task.querySelectorAll(".child");

  const total = children.length;

  const completed = Array.from(children).filter((cb) => cb.checked).length;

  // Check/uncheck parent based on all children

  const parentCheckbox = task.querySelector(".parent");

  parentCheckbox.checked = completed === total;

  const percent = Math.round((completed / total) * 100);

  const progressDiv = task.querySelector(".progress");

  progressDiv.textContent = `${completed}/${total} tasks complete - ${percent}%`;
}

// Event listener for child checkboxes

const childCheckboxes = document.querySelectorAll(".child");

childCheckboxes.forEach((cb) => {
  cb.addEventListener("change", (e) => {
    const task = e.target.closest(".task");

    updateProgress(task);
  });
});

// Optional: parent checkbox toggles all children

const parentCheckboxes = document.querySelectorAll(".parent");

parentCheckboxes.forEach((cb) => {
  cb.addEventListener("change", (e) => {
    const task = e.target.closest(".task");

    const children = task.querySelectorAll(".child");

    children.forEach((child) => (child.checked = cb.checked));

    updateProgress(task);
  });
});




