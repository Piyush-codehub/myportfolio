
// Smooth scroll for nav links and buttons
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll("a[href^='#'], button");

  links.forEach(link => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      // If it's a button with href attribute
      if (href && href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    });
  });

  // Button-specific functionality
  document.querySelector(".contact-btn").addEventListener("click", () => {
    document.getElementById("foot").scrollIntoView({ behavior: "smooth" });
  });

  document.querySelector(".hire-btn").addEventListener("click", () => {
    alert("Thank you for showing interest! 😊");
  });
});

document.querySelectorAll(".accordion-header").forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    const body = item.querySelector(".accordion-body");
    const isOpen = item.classList.contains("active");

    // Close all items first
    document.querySelectorAll(".accordion-item").forEach(i => {
      i.classList.remove("active");
      i.querySelector(".accordion-header").classList.remove("active-header");
      i.querySelector(".accordion-body").classList.remove("active-body");
    });

    // Open only if it wasn't already open
    if (!isOpen) {
      item.classList.add("active");
      header.classList.add("active-header");
      body.classList.add("active-body");
    }
  });
});

  document.addEventListener("DOMContentLoaded", function () {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const target = entry.target;
        if (entry.isIntersecting) {
          target.classList.add('reveal');
        } else {
          target.classList.remove('reveal');
        }
      });
    }, {
      threshold: 0.5 // Trigger when 50% of the element is visible
    });

    const circle = document.querySelector('.circle-container');
    observer.observe(circle);
  });
