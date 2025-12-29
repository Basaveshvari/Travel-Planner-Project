new Swiper(".gallerypackage", {
    loop: true,
    pagination: { el: ".swiper-pagination", clickable: true },
    autoplay: { delay: 2500, disableOnInteraction: false },
  });

const formParis = document.getElementById("bookingForm");
formParis.addEventListener("submit", e => {
  e.preventDefault();
  const name = formParis.querySelector('input[type="text"]').value;
  const email = formParis.querySelector('input[type="email"]').value;
  const date = formParis.querySelector('input[type="date"]').value;

  alert(`Booking Confirmed!\nName: ${name}\nEmail: ${email}\nDate: ${date}\nPackage: Paris`);
  formParis.reset();
});
