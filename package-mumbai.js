  const swiper = new Swiper(".gallerypackage", {
    loop: true,
    pagination: { el: ".swiper-pagination", clickable: true },
    autoplay: { delay: 2500, disableOnInteraction: false },
  });

  const form = document.getElementById("bookingForm");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const date = form.querySelector('input[type="date"]').value;
    alert(`Booking Confirmed!\nName: ${name}\nEmail: ${email}\nDate: ${date}\nPackage: Mumbai`);
    form.reset();
  });