// projectAnimations.js - GSAP Animations for Projects Page
// Requires GSAP + ScrollTrigger loaded before this file

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // ─── SHARED: Header + NavBar + Footer ───────────────────────────────────────
  initSharedAnimations();

  // ════════════════════════════════════════════════════════════════════════════
  // SECTION 1  –  Direct trigger (no scroll, no scrub)
  // ════════════════════════════════════════════════════════════════════════════
  const sec1Tl = gsap.timeline({ delay: 0.2 });

  // a. Heading – top fade
  sec1Tl.from(".projectSec1Heading", {
    y: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // b. Para – left fade
  sec1Tl.from(
    ".projectSec1Para",
    {
      x: -60,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    },
    "-=0.6"
  );

  // Mobile CTA
  sec1Tl.from(
    ".projectSec1Btn",
    {
      y: 30,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    },
    "-=0.5"
  );

  // c. Gradient cap – top fade
  sec1Tl.from(
    ".projectSec1Cap",
    {
      y: -500,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    },
    "-=0.8"
  );

  // d. Right object image – clip-path circle expand with bounce
//   gsap.set(".projectSec1RightImage", {
//     clipPath: "circle(12% at 50% 50%)",
//     opacity: 0,
//   });
  sec1Tl.from(
    ".projectSec1RightImage",
    {
      clipPath: "circle(12% at 50% 50%)",
      opacity: 1,
      duration: 1.3,
      ease: "back.out(1.4)",
    },
    "-=0.5"
  );

  // ════════════════════════════════════════════════════════════════════════════
  // PROJECT SECTION 2  –  Scroll triggered
  // ════════════════════════════════════════════════════════════════════════════
  const projTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#projectTrigger",
      start: "top 80%",
      toggleActions: "play none none none",
    },
  });

  // a. Heading – bottom fade
  projTl.from(".projectHeading", {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  });

  // b. Cards – modern effect (scale + slight rotate + stagger)
  projTl.from(
    ".projectCard",
    {
      scale: 0.85,
      rotateZ: -4,
      opacity: 0,
      duration: 0.85,
      stagger: 0.18,
      ease: "expo.out",
    },
    "-=0.4"
  );
});