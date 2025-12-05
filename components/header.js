//Function to start all INITs
function loadHeader() {
  const headerContainer = document.getElementById("header");
  if (!headerContainer) return;

  fetch("components/header.html")
    .then((res) => res.text())
    .then((html) => {
      headerContainer.innerHTML = html;

      initBurgerMenu();
      highlightActiveLink();
      initAuth();
    })
    .catch((err) => console.error("Header load error:", err));
}

//Burger Menu Logic Function
function initBurgerMenu() {
  const burger = document.querySelector(".burger");
  const navMobile = document.querySelector(".nav-mobile");

  if (!burger || !navMobile) return;

  burger.addEventListener("click", () => {
    navMobile.classList.toggle("active");
    burger.textContent = navMobile.classList.contains("active") ? "✖" : "☰";
  });
}

function highlightActiveLink() {
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
    }
  });
}

//Function for the logged user or not logic
function initAuth() {
  const loginBtns = document.querySelectorAll(".login-btn");
  const usernameEls = document.querySelectorAll(".username");
  const logoutBtns = document.querySelectorAll(".logout-btn");

  const logged = localStorage.getItem("logged");
  const user = localStorage.getItem("username");

  if (logged === "true" && user) {
    loginBtns.forEach((btn) => (btn.style.display = "none"));

    usernameEls.forEach((span) => {
      span.style.display = "inline-block";
      span.textContent = `Hola, ${user}!`;
    });

    logoutBtns.forEach((btn) => (btn.style.display = "inline-block"));
  } else {
    loginBtns.forEach((btn) => (btn.style.display = "inline-block"));
    usernameEls.forEach((span) => (span.style.display = "none"));
    logoutBtns.forEach((btn) => (btn.style.display = "none"));
  }

  loginBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      window.location.href = "login.html";
    });
  });

  logoutBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      localStorage.removeItem("logged");
      localStorage.removeItem("username");
      window.location.reload();
    });
  });
}

document.addEventListener("DOMContentLoaded", loadHeader);
