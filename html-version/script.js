import { animate, inView, stagger } from "https://cdn.jsdelivr.net/npm/motion@12.0.0/+esm";

document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons (loaded via CDN script tag in HTML)
  if (window.lucide) {
    lucide.createIcons();
  }

  // Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileMenuIcon = document.getElementById("mobile-menu-icon");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  let isMobileMenuOpen = false;

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      isMobileMenuOpen = !isMobileMenuOpen;
      
      if (isMobileMenuOpen) {
        mobileMenu.style.display = "block";
        animate(mobileMenu, { opacity: [0, 1], height: [0, mobileMenu.scrollHeight] }, { duration: 0.3 });
        mobileMenuIcon.style.display = "none";
        mobileMenuClose.style.display = "block";
      } else {
        animate(mobileMenu, { opacity: [1, 0], height: [mobileMenu.scrollHeight, 0] }, { duration: 0.3 }).then(() => {
          mobileMenu.style.display = "none";
        });
        mobileMenuIcon.style.display = "block";
        mobileMenuClose.style.display = "none";
      }
    });
  }

  // Scroll Animations using Framer Motion (inView)

  // Hero Section Animations
  inView(".hero-content", ({ target }) => {
    animate(target, { opacity: [0, 1], y: [20, 0] }, { duration: 0.6 });
  });

  inView(".hero-stats", ({ target }) => {
    animate(
      target.querySelectorAll(".stat-card"),
      { opacity: [0, 1], y: [30, 0] },
      { duration: 0.5, delay: stagger(0.1) }
    );
  });

  // Category Section Animations
  inView(".search-box", ({ target }) => {
    animate(target, { opacity: [0, 1], y: [-20, 0] });
  });

  inView(".category-grid", ({ target }) => {
    animate(
      target.querySelectorAll(".category-card"),
      { opacity: [0, 1], y: [10, 0] },
      { duration: 0.4, delay: stagger(0.05) }
    );
  });

  // Features Section Animations
  inView(".features-grid", ({ target }) => {
    animate(
      target.querySelectorAll(".feature-card"),
      { opacity: [0, 1], y: [20, 0] },
      { duration: 0.4, delay: stagger(0.1) }
    );
  });

  // Featured Section Animations
  inView(".featured-suppliers", ({ target }) => {
    animate(
      target.querySelectorAll(".supplier-card"),
      { opacity: [0, 1], y: [20, 0] },
      { duration: 0.5, delay: stagger(0.1) }
    );
  });

  inView(".featured-products", ({ target }) => {
    animate(
      target.querySelectorAll(".product-card"),
      { opacity: [0, 1], scale: [0.95, 1] },
      { duration: 0.5, delay: stagger(0.1) }
    );
  });

  // RFQ Workflow Animations
  inView(".rfq-steps", ({ target }) => {
    animate(
      target.querySelectorAll(".rfq-step"),
      { opacity: [0, 1], y: [30, 0] },
      { duration: 0.5, delay: stagger(0.15) }
    );
  });

  // AI Recommendation Animations
  inView(".ai-mockup", ({ target }) => {
    animate(target, { opacity: [0, 1], scale: [0.95, 1] }, { duration: 0.5 });
  });

  // Logistics & BNPL Animations
  inView(".logistics-card", ({ target }) => {
    animate(target, { opacity: [0, 1], x: [-30, 0] }, { duration: 0.5 });
  });

  inView(".bnpl-card", ({ target }) => {
    animate(target, { opacity: [0, 1], x: [30, 0] }, { duration: 0.5 });
  });

  // Testimonials Animations
  inView(".testimonials-grid", ({ target }) => {
    animate(
      target.querySelectorAll(".testimonial-card"),
      { opacity: [0, 1], y: [20, 0] },
      { duration: 0.5, delay: stagger(0.1) }
    );
  });
});
