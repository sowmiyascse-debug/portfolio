const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("open", !isExpanded);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navItems.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  });
});

const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navItems.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));
document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const fields = [
  { input: document.querySelector("#name"), error: document.querySelector("#name-error"), message: "Please enter your name." },
  { input: document.querySelector("#email"), error: document.querySelector("#email-error"), message: "Please enter a valid email address." },
  { input: document.querySelector("#message"), error: document.querySelector("#message-error"), message: "Please add a short message." },
];

function validateField(field) {
  const value = field.input.value.trim();
  const isValid = field.input.type === "email"
    ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    : value.length > 0;
  field.input.setAttribute("aria-invalid", String(!isValid));
  field.error.textContent = isValid ? "" : field.message;
  return isValid;
}

fields.forEach(({ input }) => {
  input.addEventListener("input", () => {
    if (input.hasAttribute("aria-invalid")) {
      const field = fields.find((item) => item.input === input);
      validateField(field);
    }
    formFeedback.textContent = "";
    formFeedback.classList.remove("error");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const isValid = fields.map(validateField).every(Boolean);
  if (!isValid) {
    formFeedback.textContent = "Please check the highlighted fields and try again.";
    formFeedback.classList.add("error");
    fields.find(({ input }) => input.getAttribute("aria-invalid") === "true").input.focus();
    return;
  }

  const [name, email, message] = fields.map(({ input }) => input.value.trim());
  const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  formFeedback.textContent = "Your email app will open with your message ready to send.";
  formFeedback.classList.remove("error");
  window.location.href = `mailto:hello@alexmorgan.dev?subject=${subject}&body=${body}`;
});
