const swiperHawaii = new Swiper('.gallerypackage', {
  loop: true,
  pagination: { el: '.swiper-pagination', clickable: true },
  autoplay: { delay: 2500, disableOnInteraction: false }
});

const formHawaii = document.getElementById("bookingForm");
formHawaii.addEventListener("submit", e => {
  e.preventDefault();
  const name = formHawaii.querySelector('input[type="text"]').value;
  const email = formHawaii.querySelector('input[type="email"]').value;
  const date = formHawaii.querySelector('input[type="date"]').value;

  alert(`Booking Confirmed!\nName: ${name}\nEmail: ${email}\nDate: ${date}\nPackage: Hawaii`);
  formHawaii.reset();
});
