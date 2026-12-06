document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile menu toggle
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("main-nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });

  // 2. Dark/light theme switch (remembered in localStorage)
  const themeBtn = document.getElementById("theme-btn");
  const apply = (t) => {
    document.documentElement.setAttribute("data-theme", t);
    themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  };
  let saved = "light";
  try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
  apply(saved);
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}
    apply(next);
  });

  // 3. Product filter (products page only)
  const filters = document.querySelectorAll(".filter");
  filters.forEach((btn) => btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll("#product-table tbody tr").forEach((row) => {
      row.hidden = btn.dataset.filter !== "all" && row.dataset.cat !== btn.dataset.filter;
    });
  }));

  // 4. Contact form validation (contact page only)
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      const check = (id, valid, msg) => {
        document.getElementById(id + "-error").textContent = valid ? "" : msg;
        if (!valid) ok = false;
      };
      check("name", form.name.value.trim().length >= 2, "Please enter your name.");
      check("email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value), "Please enter a valid email.");
      check("message", form.message.value.trim().length >= 10, "Message must be at least 10 characters.");
      document.getElementById("form-success").hidden = !ok;
      if (ok) form.reset();
    });
  }
});
