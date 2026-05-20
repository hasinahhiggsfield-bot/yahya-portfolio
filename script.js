const imageMap = window.PORTFOLIO_IMAGES || {};

Object.values(imageMap).forEach((asset) => {
  if (!asset?.generated) return;

  const img = new Image();
  img.decoding = "async";
  img.src = asset.generated;
});

const updateHeaderTone = () => {
  document.body.classList.toggle("is-scrolled", window.scrollY > 120);
};

updateHeaderTone();
window.addEventListener("scroll", updateHeaderTone, { passive: true });

document.querySelectorAll("[data-visual]").forEach((element) => {
  const key = element.dataset.visual;
  const asset = imageMap[key];

  if (!asset) return;

  element.style.backgroundImage = [
    "linear-gradient(90deg, rgba(8, 10, 9, 0.78), rgba(8, 10, 9, 0.2))",
    "radial-gradient(circle at 70% 24%, rgba(84, 200, 216, 0.16), transparent 42%)",
    `url("${asset.generated}")`,
    `url("${asset.fallback}")`,
  ].join(", ");
});

const revealTargets = document.querySelectorAll(
  ".hero-inner, .proof-band article, .split-intro > *, .section-heading, .venture-card, .operating-card, .case-card, .training-media, .training-content, .steps article, .live-proof-card, .contact-copy, .contact-form",
);

revealTargets.forEach((element, index) => {
  element.classList.add("reveal");
  element.style.setProperty("--reveal-delay", `${Math.min(index * 36, 220)}ms`);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get("name")?.toString().trim();
  const phone = data.get("phone")?.toString().trim();
  const company = data.get("company")?.toString().trim() || "غير مذكور";
  const requestType = data.get("requestType")?.toString().trim();
  const message = data.get("message")?.toString().trim();

  const subject = encodeURIComponent(`طلب من موقع يحيى - ${requestType}`);
  const body = encodeURIComponent(
    [
      `الاسم: ${name}`,
      `الجوال: ${phone}`,
      `الشركة: ${company}`,
      `نوع الطلب: ${requestType}`,
      "",
      "الرسالة:",
      message,
    ].join("\n"),
  );

  status.textContent = "بيفتح لك البريد برسالة جاهزة للإرسال.";
  window.location.href = `mailto:theunkown901@gmail.com?subject=${subject}&body=${body}`;
});
