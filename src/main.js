import "./style.css";
import Swiper from "swiper/bundle";
import "swiper/css/bundle";
import "@fortawesome/fontawesome-free/css/all.min.css";

const app = document.querySelector("#app");
if(app) {
  app.innerHTML = ``;
}

const swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});



window.addEventListener("DOMContentLoaded", () => {

  const currentPage = window.location.pathname;
  const navLinks = document.querySelectorAll(".nav-menu a");

  navLinks.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  const openBtns = document.querySelectorAll(".open-popup-btn");
  const closeBtns = document.querySelectorAll(".popup-close-btn");

  function showPopup(popupId) {
    const popup = document.querySelector(popupId);
    const inner = popup.querySelector("div");

    popup.classList.remove("invisible", "opacity-0");
    popup.classList.add("opacity-100");
    inner.classList.remove("scale-95");
    inner.classList.add("scale-100");

    // Optional: focus input inside the popup
    const input = popup.querySelector("input[type='text']");
    if (input) input.focus();
  }

  // Open correct popup
  openBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const popupId = btn.dataset.popup;
      showPopup(popupId);
    });
  });

  // Close on close button
  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const popup = btn.closest(".fixed");
      hidePopup(popup);
    });
  });

  // Close on outside click
  document.querySelectorAll(".fixed").forEach((popup) => {
    popup.addEventListener("click", (e) => {
      if (e.target === popup || e.target.classList.contains("popup-wrapper")) {
        hidePopup(popup);
      }
    });
  });

  // Close on ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document
        .querySelectorAll(".fixed.opacity-100")
        .forEach((popup) => hidePopup(popup));
    }
  });

  function hidePopup(popup) {
    console.log(popup)
    const inner = popup.querySelector("div");

    popup.classList.remove("opacity-100");
    popup.classList.add("opacity-0");
    inner.classList.remove("scale-100");
    inner.classList.add("scale-95");

    setTimeout(() => {
      popup.classList.add("invisible");
    }, 300);
  }
});

const btnDuration = document.querySelectorAll(".btn-duration");
const btnSelectedDuration = document.getElementById("btnSelectedDuration");

let activeBtn = null;

btnDuration.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    // Remove from previously active button
    if (activeBtn && activeBtn !== btn) {
      activeBtn.classList.remove("bg-[var(--primary-color)]");
      activeBtn.classList.add("bg-black");
    }

    // Set new active button
    btn.classList.remove("bg-black");
    btn.classList.add("bg-[var(--primary-color)]");

    activeBtn = btn;
    btnSelectedDuration.value = btn.getAttribute("data-value");
  });
});

const collapsibleButtons = document.querySelectorAll('.collapsible-button');

collapsibleButtons.forEach((collapsibleBtn) => {
  collapsibleBtn.addEventListener('click', () => {
    const associatedContent = collapsibleBtn.nextElementSibling;
     const arrowIcon = collapsibleBtn.querySelector('.collapsible-arrow');

    // Close all other collapsible items
    document.querySelectorAll('.collapsible-item').forEach((collapsibleItem) => {
      if (collapsibleItem !== associatedContent) {
        collapsibleItem.style.maxHeight = null;
      }
    });

    document.querySelectorAll('.collapsible-arrow').forEach((arrow) => {
      if (arrow !== arrowIcon) {
        arrow.classList.remove('rotate-180');
      }
    });

    // Toggle the clicked item's visibility
    if (associatedContent.style.maxHeight) {
      associatedContent.style.maxHeight = null;
      arrowIcon.classList.remove('rotate-180');
    } else {
      associatedContent.style.maxHeight = associatedContent.scrollHeight + 'px';
      arrowIcon.classList.add('rotate-180');
    }
  });
});
