const carousels = document.querySelectorAll(".event-carousel");

carousels.forEach((carousel) => {
  const track = carousel.querySelector(".event-track");
  const cards = track.querySelectorAll(".event-card");
  const next = carousel.querySelector(".carousel-next");
  const prev = carousel.querySelector(".carousel-prev");
  const dots = carousel.querySelectorAll(".dot");

  if (!cards.length || !dots.length) return;

  const cardsPerPage = Math.ceil(cards.length / dots.length);
  let currentPage = 0;

  function updateDots() {
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentPage);
    });
  }

  function goToPage(page) {
    const card = cards[page * cardsPerPage];

    if (!card) return;

    currentPage = page;

    track.scrollTo({
      left: card.offsetLeft - cards[0].offsetLeft,
      behavior: "smooth",
    });

    updateDots();
  }

  next?.addEventListener("click", () => {
    goToPage((currentPage + 1) % dots.length);
  });

  prev?.addEventListener("click", () => {
    goToPage((currentPage - 1 + dots.length) % dots.length);
  });

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => goToPage(index));
  });

  track.addEventListener("scroll", () => {
    const pageWidth = cards[cardsPerPage]?.offsetLeft - cards[0].offsetLeft;

    if (!pageWidth) return;

    currentPage = Math.min(dots.length - 1, Math.round(track.scrollLeft / pageWidth));

    updateDots();
  });
});
