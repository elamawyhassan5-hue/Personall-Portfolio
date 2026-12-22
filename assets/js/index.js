var html = document.documentElement;

/* 1) Active link مع الـ Scroll */
var navLinks = document.querySelectorAll(".nav-links a");
var header = document.getElementById("header");

function updateActiveLink() {
  var currentId = "hero-section";
  navLinks.forEach(function (link) {
    var section = document.querySelector(link.getAttribute("href"));
    if (section.getBoundingClientRect().top <= header.offsetHeight + 100) {
      currentId = section.id;
    }
  });
  // آخر الصفحة: فعّل "تواصل"
  if (window.innerHeight + window.scrollY >= html.scrollHeight - 5)
    currentId = "contact";

  navLinks.forEach(function (link) {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === "#" + currentId,
    );
  });
}

/* 2) Dark / Light Mode */
var themeBtn = document.getElementById("theme-toggle-button");

function setTheme(theme) {
  var isDark = theme === "dark";
  html.classList.toggle("dark", isDark);
  themeBtn.setAttribute("aria-pressed", isDark);
  localStorage.setItem("theme", theme);
}
themeBtn.addEventListener("click", function () {
  setTheme(html.classList.contains("dark") ? "light" : "dark");
});
setTheme(localStorage.getItem("theme") || "dark");

/* 3) Portfolio Tabs */
var filters = document.querySelectorAll(".portfolio-filter");
var items = document.querySelectorAll(".portfolio-item");
var activeClasses = [
  "active",
  "bg-linear-to-r",
  "from-primary",
  "to-secondary",
  "text-white",
];
var idleClasses = [
  "bg-white",
  "dark:bg-slate-800",
  "text-slate-600",
  "dark:text-slate-300",
  "border",
  "border-slate-300",
  "dark:border-slate-700",
];

filters.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filters.forEach(function (other) {
      var isActive = other === btn;
      activeClasses.forEach(function (c) {
        other.classList.toggle(c, isActive);
      });
      idleClasses.forEach(function (c) {
        other.classList.toggle(c, !isActive);
      });
      other.setAttribute("aria-pressed", isActive);
    });
    var filter = btn.dataset.filter;
    items.forEach(function (item) {
      var show = filter === "all" || item.dataset.category === filter;
      item.style.display = show ? "" : "none";
    });
  });
});

/* 4) Testimonials Carousel */
var carousel = document.getElementById("testimonials-carousel");
var cards = document.querySelectorAll(".testimonial-card");
var dotsBox = document.querySelector(".carousel-indicator").parentElement;
var slide = 0;

function perView() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}
function maxSlide() {
  return cards.length - perView();
}

function goTo(index) {
  // لو عدّى الآخر يرجع للأول والعكس
  if (index > maxSlide()) index = 0;
  if (index < 0) index = maxSlide();
  slide = index;
  // موجب عشان الصفحة RTL
  carousel.style.transform = "translateX(" + slide * (100 / perView()) + "%)";
  Array.from(dotsBox.children).forEach(function (dot, i) {
    dot.classList.toggle("bg-accent", i === slide);
    dot.classList.toggle("bg-slate-400", i !== slide);
    dot.classList.toggle("dark:bg-slate-600", i !== slide);
    dot.setAttribute("aria-selected", i === slide);
  });
}

// عدد النقط بيتغير حسب حجم الشاشة
function buildDots() {
  var template = dotsBox.firstElementChild;
  dotsBox.innerHTML = "";
  for (let i = 0; i <= maxSlide(); i++) {
    var dot = template.cloneNode();
    dot.setAttribute("aria-label", "التوصية " + (i + 1));
    dot.addEventListener("click", function () {
      goTo(i);
    });
    dotsBox.appendChild(dot);
  }
  goTo(Math.min(slide, maxSlide()));
}
document
  .getElementById("next-testimonial")
  .addEventListener("click", function () {
    goTo(slide + 1);
  });
document
  .getElementById("prev-testimonial")
  .addEventListener("click", function () {
    goTo(slide - 1);
  });
window.addEventListener("resize", buildDots);
buildDots();

/* 5) Settings Sidebar */
var sidebar = document.getElementById("settings-sidebar");
var settingsBtn = document.getElementById("settings-toggle");

function toggleSidebar(open) {
  sidebar.classList.toggle("translate-x-full", !open);
  sidebar.setAttribute("aria-hidden", !open);
  settingsBtn.setAttribute("aria-expanded", open);
  // الزرار يتحرك مع الـ Sidebar
  settingsBtn.style.right = open ? sidebar.offsetWidth + "px" : "0";
}
settingsBtn.addEventListener("click", function () {
  toggleSidebar(sidebar.classList.contains("translate-x-full"));
});
document
  .getElementById("close-settings")
  .addEventListener("click", function () {
    toggleSidebar(false);
  });

// Fonts
var fontBtns = document.querySelectorAll(".font-option");
function setFont(font) {
  var name = font.charAt(0).toUpperCase() + font.slice(1);
  document.body.style.fontFamily = '"' + name + '", sans-serif';
  fontBtns.forEach(function (btn) {
    var isActive = btn.dataset.font === font;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-checked", isActive);
  });
  localStorage.setItem("font", font);
}
fontBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    setFont(btn.dataset.font);
  });
});

// Colors: [primary, secondary, accent]
var palettes = [
  ["#6366f1", "#8b5cf6", "#a855f7"], // بنفسجي (الافتراضي)
  ["#db2777", "#ec4899", "#f472b6"], // وردي
  ["#059669", "#10b981", "#34d399"], // أخضر
  ["#2563eb", "#3b82f6", "#60a5fa"], // أزرق
  ["#ea580c", "#f97316", "#fb923c"], // برتقالي
  ["#dc2626", "#ef4444", "#f87171"], // أحمر
  ["#7c3aed", "#9333ea", "#c026d3"], // موف غامق
  ["#0891b2", "#06b6d4", "#22d3ee"], // سماوي
];
var grid = document.getElementById("theme-colors-grid");

function setColors(index) {
  var colors = palettes[index] || palettes[0];
  html.style.setProperty("--color-primary", colors[0]);
  html.style.setProperty("--color-secondary", colors[1]);
  html.style.setProperty("--color-accent", colors[2]);
  Array.from(grid.children).forEach(function (btn, i) {
    btn.style.outline = i === index ? "2px solid " + colors[0] : "none";
    btn.style.outlineOffset = "3px";
  });
  localStorage.setItem("palette", index);
}
palettes.forEach(function (colors, i) {
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", "لون " + (i + 1));
  btn.style.cssText =
    "width:48px;height:48px;border-radius:50%;cursor:pointer;background:linear-gradient(135deg," +
    colors[0] +
    "," +
    colors[1] +
    ")";
  btn.addEventListener("click", function () {
    setColors(i);
  });
  grid.appendChild(btn);
});

document
  .getElementById("reset-settings")
  .addEventListener("click", function () {
    setFont("tajawal");
    setColors(0);
  });
setFont(localStorage.getItem("font") || "tajawal");
setColors(Number(localStorage.getItem("palette")) || 0);

/* 6) Scroll To Top */
var topBtn = document.getElementById("scroll-to-top");
function updateTopBtn() {
  var show = window.scrollY > 300;
  topBtn.classList.toggle("opacity-0", !show);
  topBtn.classList.toggle("invisible", !show);
}
topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", function () {
  updateActiveLink();
  updateTopBtn();
});
updateActiveLink();
updateTopBtn();

/* إضافي: القوايم المنسدلة في فورم التواصل (ظاهرة في الفيديو) */
var wrappers = document.querySelectorAll(".custom-select-wrapper");

function closeSelect(wrapper) {
  wrapper.querySelector(".custom-options").classList.add("hidden");
  wrapper
    .querySelector(".custom-select")
    .setAttribute("aria-expanded", "false");
  wrapper.querySelector("i").style.transform = "";
}
wrappers.forEach(function (wrapper) {
  var select = wrapper.querySelector(".custom-select");
  var options = wrapper.querySelector(".custom-options");

  select.addEventListener("click", function () {
    var wasClosed = options.classList.contains("hidden");
    wrappers.forEach(closeSelect);
    if (wasClosed) {
      options.classList.remove("hidden");
      select.setAttribute("aria-expanded", "true");
      wrapper.querySelector("i").style.transform = "rotate(180deg)";
    }
  });
  select.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      select.click();
    }
  });
  wrapper.querySelectorAll(".custom-option").forEach(function (option) {
    option.addEventListener("click", function () {
      wrapper.querySelector(".selected-text").textContent =
        option.dataset.value;
      closeSelect(wrapper);
    });
  });
});

// الضغط برا يقفل الـ Sidebar والقوايم
document.addEventListener("click", function (e) {
  if (!sidebar.contains(e.target) && !settingsBtn.contains(e.target))
    toggleSidebar(false);
  if (!e.target.closest(".custom-select-wrapper"))
    wrappers.forEach(closeSelect);
});

/* Validation فورم التواصل */
var form = document.querySelector("#contact form");
var emailInput = document.getElementById("email");
var phoneInput = document.getElementById("phone");
form.noValidate = true; // نستخدم رسايلنا بدل رسايل المتصفح

var rules = [
  {
    input: document.getElementById("full-name"),
    regex: /^.{3,}$/,
    message: "اكتب اسمك (3 حروف على الأقل)",
  },
  {
    input: emailInput,
    regex: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,
    message: "اكتب إيميل صحيح، مثال: name@gmail.com",
  },
  {
    input: phoneInput,
    regex: /^01[0125][0-9]{8}$/,
    message: "رقم مصري من 11 رقم يبدأ بـ 010 أو 011 أو 012 أو 015",
  },
  {
    input: document.getElementById("project-details"),
    regex: /^[\s\S]{10,}$/,
    message: "اكتب تفاصيل المشروع (10 حروف على الأقل)",
  },
];

function validate(rule) {
  var valid = rule.regex.test(rule.input.value.trim());
  rule.error.style.display = valid ? "none" : "block";
  rule.input.style.borderColor = valid ? "#22c55e" : "#ef4444";
  rule.input.setAttribute("aria-invalid", !valid);
  return valid;
}

rules.forEach(function (rule) {
  rule.error = document.createElement("p");
  rule.error.textContent = rule.message;
  rule.error.style.cssText =
    "display:none;color:#ef4444;margin-top:6px;font-size:14px";
  rule.input.insertAdjacentElement("afterend", rule.error);
  rule.input.addEventListener("input", function () {
    validate(rule);
  });
});

// الرقم: أرقام بس و11 كحد أقصى
phoneInput.maxLength = 11;
phoneInput.inputMode = "numeric";
phoneInput.placeholder = "01012345678";
phoneInput.addEventListener("beforeinput", function (e) {
  if (e.data && /\D/.test(e.data)) e.preventDefault();
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  var invalid = rules.filter(function (rule) {
    return !validate(rule);
  });
  if (invalid.length) {
    invalid[0].input.focus();
    return;
  }
  alert("تم التحقق من البيانات بنجاح ✅");
  form.reset();
  rules.forEach(function (rule) {
    rule.input.style.borderColor = "";
  });
  document.querySelector(
    '[data-name="project-type"] .selected-text',
  ).textContent = "اختر نوع المشروع";
  var budget = document.querySelector('[data-name="budget"] .selected-text');
  if (budget) budget.textContent = "اختر الميزانية";
});
