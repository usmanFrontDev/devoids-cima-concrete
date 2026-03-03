// contactAnimations.js - GSAP Animations for Contact Page
// Requires GSAP + ScrollTrigger loaded before this file

document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // ─── SHARED: Header + NavBar + Footer ───────────────────────────────────────
  initSharedAnimations();

  // ════════════════════════════════════════════════════════════════════════════
  // SECTION 1  –  Direct trigger (no scroll, no scrub)
  // ════════════════════════════════════════════════════════════════════════════
  const sec1Tl = gsap.timeline({ delay: 0.2 });

  // a. Heading – left fade
  sec1Tl.from(".contactHeading", {
    x: -70,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
  });

  // b. Para – left fade
  sec1Tl.from(
    ".contactPara, .projectSec1Para",
    {
      x: -60,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
    },
    "-=0.6"
  );

  // c. Left info divs – left fade stagger
  sec1Tl.from(
    ".contactLeftInfo",
    {
      x: -50,
      opacity: 0,
      duration: 0.7,
      stagger: 0.12,
      ease: "power2.out",
    },
    "-=0.5"
  );

  // d. Form – flip in (rotateY)
  sec1Tl.from(
    "form",
    {
      rotateY: -80,
      opacity: 0,
      duration: 1,
      ease: "back.out(1.3)",
      transformOrigin: "left center",
    },
    "-=1.5"
  );
});