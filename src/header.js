// header.js
fetch("/header.html")
  .then((response) => response.text())
  .then((data) => {
    document.getElementById("header").innerHTML = data;

    // Element are now loaded
    const loginBtn = document.getElementById("loginBtn");
    const chevronIcon = document.querySelector("#loginBtn i");
    const loginPopup = document.getElementById("loginPopup");

    if (loginBtn && loginPopup && chevronIcon) {
      loginBtn.addEventListener("click", () => {
        loginPopup.classList.toggle("-top-30");
        loginPopup.classList.toggle("top-15");
        loginPopup.classList.toggle("opacity-0");
        chevronIcon.classList.toggle("rotate-180");
      });
    }

    // Mobile menu toggle

    const submenu = document.getElementById("humburgerMenu");
    const openBtn = document.querySelector(".humburger-menu-icon");
    const closeBtn = document.getElementById("closeMenu");

    openBtn.addEventListener("click", () => {
      console.log("button click");
      submenu.classList.remove("translate-x-[350px]");
      submenu.classList.add("translate-x-0");
    });

    closeBtn.addEventListener("click", () => {
      submenu.classList.remove("translate-x-0");
      submenu.classList.add("translate-x-[350px]");
    });

    document.addEventListener("click", (event) => {
      if (!submenu.contains(event.target) && !openBtn.contains(event.target)) {
        submenu.classList.remove("translate-x-0");
        submenu.classList.add("translate-x-[350px]");
      }
    });
    
  })
  .catch((err) => console.error("Header load error:", err));
