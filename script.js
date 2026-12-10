// Soft reveal animation as each scrapbook section enters the screen.
const sections = document.querySelectorAll(
  ".birthday-section, .memories-section, .reasons-section, .song-section, .letter-section, .final-section"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
} else {
  sections.forEach((section) => section.classList.add("visible"));
}
