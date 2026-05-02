const header = document.querySelector("[data-header]");
const menuBtn = document.querySelector("[data-menu-btn]");
const menu = document.querySelector("[data-menu]");
const navLinks = [...document.querySelectorAll(".nav-links a")];
const revealItems = document.querySelectorAll(".reveal");
const form = document.querySelector("[data-contact-form]");
const formStatus = document.querySelector("[data-form-status]");
const year = document.querySelector("[data-year]");
const whatsappNumber = "201055669552";

year.textContent = new Date().getFullYear();

const setHeaderState = () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item, index) => {
  item.style.setProperty("--delay", `${Math.min(index * 55, 300)}ms`);
  revealObserver.observe(item);
});

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { rootMargin: "-42% 0px -52% 0px" }
);

document.querySelectorAll("main section[id]").forEach((section) => {
  sectionObserver.observe(section);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name").trim();
  const phone = data.get("phone").trim();
  const websiteType = data.get("websiteType");
  const budget = data.get("budget").trim();
  const idea = data.get("idea").trim();

  const text = encodeURIComponent(
    `مرحباً ELHDAD TECH، أريد البدء في مشروع موقع.\n\nالاسم: ${name}\nرقم الهاتف: ${phone}\nنوع الموقع: ${websiteType}\nفكرة المشروع: ${idea}\nالميزانية المتوقعة: ${budget}`
  );

  formStatus.textContent = "جاري فتح واتساب برسالة المشروع...";
  window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank", "noopener");
  form.reset();
});
