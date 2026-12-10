// Load Popover polyfill only when native Popover API is unavailable
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  const polyfill = document.createElement("script");
  polyfill.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
  document.head.appendChild(polyfill);
}

// Responsive navigation bar: switches between collapsed popover and inline wide layout
(function initResponsiveNavigation() {
  const header = document.querySelector(".site-header");
  const inner = document.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  const menuButton = document.querySelector(".menu-button");

  if (!header || !inner || !menu || !menuButton) return;

  let lastMeasuredWidth = 0;

  function updateNavLayout() {
    const currentWidth = header.clientWidth;
    const isWide = header.classList.contains("is-wide");

    if (!isWide && currentWidth <= lastMeasuredWidth && lastMeasuredWidth > 0) {
      return;
    }
    lastMeasuredWidth = currentWidth;

    const wasOpen = menu.matches(":popover-open");
    header.classList.add("is-measuring");
    header.classList.add("is-wide");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (fitsInline) {
      menu.removeAttribute("popover");
      menuButton.setAttribute("aria-expanded", "false");
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        menu.showPopover();
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }

  menu.addEventListener("toggle", (event) => {
    menuButton.setAttribute("aria-expanded", event.newState === "open" ? "true" : "false");
  });

  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(updateNavLayout);
    observer.observe(header);
    observer.observe(menu);
  } else {
    window.addEventListener("resize", updateNavLayout);
  }

  updateNavLayout();
})();

// jQuery interactive functionality
$(document).ready(function () {
  // 1. Dynamic current year in footer
  $("#current-year").text(new Date().getFullYear());

  // 2. Smooth scroll Back to Top button
  $("#back-to-top").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 300);
  });

  // 3. Smooth scroll for same-page anchor links
  $('a[href^="#"]').on("click", function (event) {
    const targetSelector = $(this).attr("href");
    if (targetSelector && targetSelector.length > 1) {
      const $target = $(targetSelector);
      if ($target.length) {
        event.preventDefault();
        $("html, body").animate({ scrollTop: $target.offset().top - 72 }, 300);
      }
    }
  });

  // 4. Print Resume & Print Bio-data buttons
  $("#print-resume-btn, #print-biodata-btn").on("click", function () {
    window.print();
  });

  // 5. Interactive filter for Certifications & Hackathons on Resume page
  $(".filter-btn").on("click", function () {
    const filter = $(this).data("filter");

    $(".filter-btn").removeClass("is-active");
    $(this).addClass("is-active");

    if (filter === "all") {
      $(".cert-item").fadeIn(150);
    } else {
      $(".cert-item").each(function () {
        const itemType = $(this).data("type");
        if (itemType === filter) {
          $(this).fadeIn(150);
        } else {
          $(this).hide();
        }
      });
    }
  });

  // 6. Copy Email interaction on Bio-data page
  $("#copy-email-btn").on("click", function () {
    const email = $("#contact-email").text().trim();
    const $feedback = $("#copy-feedback");

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(
        function () {
          $feedback.text("Copied!");
          setTimeout(function () {
            $feedback.text("");
          }, 2000);
        },
        function () {
          $feedback.text("Copy failed");
        }
      );
    } else {
      $feedback.text("Copy not supported");
    }
  });
});
