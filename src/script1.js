document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu functionality
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle");
  const sideMenu = document.querySelector(".side-menu");

  if (mobileMenuToggle && sideMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      sideMenu.classList.toggle("active");
      const icon = mobileMenuToggle.querySelector("i");
      icon.classList.toggle("fa-bars");
      icon.classList.toggle("fa-times");
    });

    document.addEventListener("click", (e) => {
      if (
        !sideMenu.contains(e.target) &&
        !mobileMenuToggle.contains(e.target)
      ) {
        sideMenu.classList.remove("active");
        const icon = mobileMenuToggle.querySelector("i");
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-times");
      }
    });
  }

  const sections = document.querySelectorAll(".content-section");
  const navLinks = document.querySelectorAll(".side-menu a");

  const removeActiveClasses = () => {
    navLinks.forEach((link) => link.classList.remove("active"));
  };

  const addActiveClass = (id) => {
    const link = document.querySelector(`.side-menu a[href="#${id}"]`);
    if (link) link.classList.add("active");
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        if (sideMenu.classList.contains("active")) {
          sideMenu.classList.remove("active");
          const icon = mobileMenuToggle.querySelector("i");
          icon.classList.add("fa-bars");
          icon.classList.remove("fa-times");
        }
        targetSection.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          removeActiveClasses();
          this.classList.add("active");
        }, 100);
      }
    });
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          removeActiveClasses();
          addActiveClass(entry.target.id);
        }
      });
    },
    { root: null, rootMargin: "-20% 0px -70% 0px", threshold: 0.1 },
  );

  sections.forEach((section) => sectionObserver.observe(section));

  // Animate skill bars on scroll
  const skillBars = document.querySelectorAll(
    ".skill-progress, .language-progress",
  );
  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const progressBar = entry.target;
          const width = progressBar.getAttribute("data-width");
          setTimeout(() => {
            progressBar.style.width = width;
          }, 200);
          skillObserver.unobserve(progressBar);
        }
      });
    },
    { threshold: 0.5 },
  );
  skillBars.forEach((bar) => skillObserver.observe(bar));

  // Fade-in animations
  const elements = document.querySelectorAll(
    ".project-card, .timeline-item, .skill-item, .language-item, .contact-method",
  );
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fade-in", "visible");
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );
  elements.forEach((el) => {
    el.classList.add("fade-in");
    fadeObserver.observe(el);
  });

  // Scroll progress indicator
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `position:fixed;top:0;left:0;width:0%;height:3px;background:linear-gradient(135deg,#667eea,#764ba2);z-index:9999;transition:width 0.1s ease;`;
  document.body.appendChild(progressBar);
  window.addEventListener("scroll", () => {
    const scrollPercent =
      (window.pageYOffset / (document.body.scrollHeight - window.innerHeight)) *
      100;
    progressBar.style.width = scrollPercent + "%";
  });

  // Timeline reveal
  const timelineItems = document.querySelectorAll(".timeline-item");
  const timelineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 200);
          timelineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 },
  );
  timelineItems.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(30px)";
    item.style.transition = "all 0.6s ease-out";
    timelineObserver.observe(item);
  });

  // Form button loading
  const buttons = document.querySelectorAll(".btn");
  buttons.forEach((button) => {
    button.addEventListener("click", function (e) {
      if (this.type === "submit") {
        e.preventDefault();
        this.classList.add("loading");
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        setTimeout(() => {
          this.classList.remove("loading");
          this.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
          this.style.background = "linear-gradient(135deg, #48bb78, #38a169)";
          setTimeout(() => {
            const form = this.closest("form");
            if (form) form.reset();
            this.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            this.style.background = "";
          }, 2000);
        }, 2000);
      }
    });
  });

  // Form validation
  const form = document.querySelector(".contact-form form");
  if (form) {
    form.querySelectorAll("input, textarea").forEach((input) => {
      input.addEventListener("blur", function () {
        this.style.borderColor =
          this.value.trim() === "" ? "#e53e3e" : "#48bb78";
      });
      input.addEventListener("focus", function () {
        this.style.borderColor = "var(--primary-color)";
      });
    });
  }

  // Page transition
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease-in-out";
  setTimeout(() => {
    document.body.style.opacity = "1";
  }, 100);

  // Keyboard nav
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      sideMenu &&
      sideMenu.classList.contains("active")
    ) {
      sideMenu.classList.remove("active");
      const icon = mobileMenuToggle.querySelector("i");
      icon.classList.add("fa-bars");
      icon.classList.remove("fa-times");
    }
  });

  // Lazy load images
  document.querySelectorAll("img").forEach((img) => {
    img.style.opacity = "0";
    img.style.transition = "opacity 0.5s ease";
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
        }
      });
    }).observe(img);
  });

  console.log("Portfolio loaded! 🚀");
});
