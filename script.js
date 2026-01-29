const observerOptions = {
  threshold: 0.15,
};

const revealElements = document.querySelectorAll(
  ".link-card, .about__card, .hero__content"
);

const revealOnScroll = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      revealOnScroll.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach((element) => {
  element.classList.add("reveal");
  revealOnScroll.observe(element);
});
