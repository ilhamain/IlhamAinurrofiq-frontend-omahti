const portfolioSection = document.querySelector(".portfolio");
const togglePortfolioBtn = document.getElementById("togglePortfolioBtn");
const togglePortfolioText = togglePortfolioBtn.querySelector("span");

togglePortfolioBtn.addEventListener("click", () => {
  portfolioSection.classList.toggle("expanded");

  const isExpanded = portfolioSection.classList.contains("expanded");

  if (isExpanded) {
    togglePortfolioText.textContent = "Show Less";
  } else {
    togglePortfolioText.textContent = "Show More";
  }
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const questionBtn = item.querySelector(".faq-question");

  questionBtn.addEventListener("click", () => {
    const isAlreadyActive = item.classList.contains("active");

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove("active");
      const otherIcon = otherItem.querySelector(".faq-question img");
      otherIcon.src = "./assets/icons/FAQ-1.svg"; 
    });

    if (!isAlreadyActive) {
      item.classList.add("active");
      const currentIcon = item.querySelector(".faq-question img");
      currentIcon.src = "./assets/icons/FAQ-2.svg"; 
    }
  });
});

const testimonialGrid = document.querySelector(".testimonial-grid");
const prevTestiBtn = document.getElementById("prevTestiBtn");
const nextTestiBtn = document.getElementById("nextTestiBtn");

function playSlideAnimation(animClass) {
  testimonialGrid.classList.remove("anim-next", "anim-prev");
  void testimonialGrid.offsetWidth; 
  testimonialGrid.classList.add(animClass);
}

nextTestiBtn.addEventListener("click", () => {
  const firstCard = testimonialGrid.firstElementChild;
  testimonialGrid.appendChild(firstCard);
  playSlideAnimation("anim-next");
});

prevTestiBtn.addEventListener("click", () => {
  const lastCard = testimonialGrid.lastElementChild;
  testimonialGrid.prepend(lastCard);
  playSlideAnimation("anim-prev");
});

const contactForm = document.querySelector(".contact-form");
const firstNameInput = document.getElementById("firstName");
const lastNameInput = document.getElementById("lastName");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const firstName = firstNameInput.value.trim();
  const lastName = lastNameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  formFeedback.classList.remove("error", "success");

  if (!firstName || !lastName || !email || !message) {
    formFeedback.textContent = "Harap isi semua kolom terlebih dahulu!";
    formFeedback.classList.add("error");
    return; 
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    formFeedback.textContent = "Format email tidak valid (contoh: nama@gmail.com).";
    formFeedback.classList.add("error");
    return;
  }

  formFeedback.textContent = `Terima kasih, ${firstName}! Pesanmu berhasil dikirim.`;
  formFeedback.classList.add("success");

  contactForm.reset();
});