document.addEventListener("DOMContentLoaded", () => {

  // 1. Mouse-Tracking Spotlight Effect
  const cursorGlow = document.getElementById("cursorGlow");
  const spotlightCards = document.querySelectorAll(".spotlight-card");

  document.addEventListener("mousemove", (e) => {
    if (cursorGlow) {
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }
    spotlightCards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    });
  });

  // 2. Subtle 3D Tilt on Cards (Desktop)
  if (window.innerWidth > 768) {
    document.querySelectorAll(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -4;
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 4;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.01)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) scale(1)";
      });
    });
  }

  // 3. Typing Effect for Roles (Interview Friendly!)
  const typingEl = document.getElementById("typingText");
  const roles = [
    "B.Tech CS Enthusiast.",
    "Web Developer.",
    "Problem Solver.",
    "Tech Learner."
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = roles[roleIndex];
    if (!isDeleting) {
      typingEl.textContent = currentRole.slice(0, ++charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      typingEl.textContent = currentRole.slice(0, --charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, isDeleting ? 45 : 85);
  }
  if (typingEl) typeLoop();

  // 4. Live Warangal Clock
  const clockEl = document.getElementById("liveClock");
  function updateClock() {
    clockEl.textContent = new Date().toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 5. Theme Color Switcher
  const themeBtns = document.querySelectorAll(".theme-btn");
  themeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      themeBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.documentElement.style.setProperty("--accent-rgb", btn.dataset.color);
    });
  });

  // 6. Project Case Study Modal
  const modal = document.getElementById("projectModal");
  const openModalBtn = document.getElementById("openModalBtn");
  const closeModalBtn = document.getElementById("closeModalBtn");

  openModalBtn.addEventListener("click", () => modal.classList.add("active"));
  closeModalBtn.addEventListener("click", () => modal.classList.remove("active"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("active");
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.remove("active");
  });

  // 7. Toast Helper + Copy Email + Resume Notice + Contact Form
  const toast = document.getElementById("toast");
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2600);
  }

  document.getElementById("copyEmailBtn").addEventListener("click", () => {
    const email = "pranaygoud.dev@gmail.com"; // Update with your real email
    navigator.clipboard.writeText(email).then(() => {
      showToast("Email copied: " + email);
    });
  });

  document.getElementById("resumeBtn").addEventListener("click", (e) => {
    if (e.currentTarget.getAttribute("href") === "#") {
      e.preventDefault();
      showToast("Add your Resume PDF link in index.html!");
    }
  });

  document.getElementById("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const sender = document.getElementById("name").value;
    showToast(`Thanks ${sender}! Pranay will reply soon.`);
    e.target.reset();
  });

});