const searchBtn = document.querySelector('#search-btn');
const searchBar = document.querySelector('.search-bar-container');
const loginBtn = document.querySelector('#login-btn');
const loginForm = document.querySelector('.login-form-container');
const formClose = document.querySelector('#form-close');
const menu = document.querySelector('#menu-bar');
const navbar = document.querySelector('.navbar');

window.onscroll = () => {
  searchBtn.classList.remove('fa-times');
  searchBar.classList.remove('active');
  menu.classList.remove('fa-times');
  navbar.classList.remove('active');
  loginForm.classList.remove('active');
};

menu.addEventListener('click', () => {
  menu.classList.toggle('fa-times');
  navbar.classList.toggle('active');
});

searchBtn.addEventListener('click', () => {
  searchBtn.classList.toggle('fa-times');
  searchBar.classList.toggle('active');
});

loginBtn.addEventListener('click', () => loginForm.classList.add('active'));
formClose.addEventListener('click', () => loginForm.classList.remove('active'));

// SWIPER 
new Swiper(".home-slider", {
  loop: true,
  autoplay: { delay: 2500, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
});

new Swiper(".review-slider", {
  spaceBetween: 10,
  loop: true,
  autoplay: { delay: 2500, disableOnInteraction: false },
  breakpoints: {
    640: { slidesPerView: 1 },
    768: { slidesPerView: 2 },
    1024: { slidesPerView: 3 }
  },
});

new Swiper(".brand-slider", {
  spaceBetween: 10,
  loop: true,
  autoplay: { delay: 2500, disableOnInteraction: false },
  breakpoints: {
    450: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    991: { slidesPerView: 4 },
    1200: { slidesPerView: 5 }
  },
});

// LOCAL STORAGE 

//  SEARCH STORAGE
const searchInput = document.querySelector("#search-bar");

// Load previous search
if (localStorage.getItem("searchValue")) {
  searchInput.value = localStorage.getItem("searchValue");
}

// Save search on typing
searchInput.addEventListener("input", () => {
  localStorage.setItem("searchValue", searchInput.value);
});

// LOGIN STORAGE 
const emailInput = document.querySelector('.login-form-container input[type="email"]');
const rememberCheckbox = document.querySelector("#remember");

// Load saved email
if (localStorage.getItem("rememberEmail")) {
  emailInput.value = localStorage.getItem("rememberEmail");
  rememberCheckbox.checked = true;
}

// Save email on submit
loginForm.querySelector("form").addEventListener("submit", () => {
  if (rememberCheckbox.checked) {
    localStorage.setItem("rememberEmail", emailInput.value);
  } else {
    localStorage.removeItem("rememberEmail");
  }
});

// ---------- BOOKING FORM STORAGE ----------
const bookingForm = document.querySelector(".book .form");
const bookingInputs = bookingForm.querySelectorAll("input");

// Load booking data
bookingInputs.forEach(input => {
  const savedValue = localStorage.getItem(input.placeholder || input.type);
  if (savedValue) input.value = savedValue;
});

// Save booking data
bookingInputs.forEach(input => {
  input.addEventListener("input", () => {
    localStorage.setItem(input.placeholder || input.type, input.value);
  });
});
