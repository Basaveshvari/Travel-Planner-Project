const swiperTokyo = new Swiper('.gallery', {
  loop: true,
  pagination: { el: '.swiper-pagination', clickable: true },
  autoplay: { delay: 2500, disableOnInteraction: false }
});

const formTokyo = document.getElementById("bookingForm");
formTokyo.addEventListener("submit", e => {
  e.preventDefault();
  const name = formTokyo.querySelector('input[type="text"]').value;
  const email = formTokyo.querySelector('input[type="email"]').value;
  const date = formTokyo.querySelector('input[type="date"]').value;

  alert(`Booking Confirmed!\nName: ${name}\nEmail: ${email}\nDate: ${date}\nPackage: Tokyo`);
  formTokyo.reset();
});
