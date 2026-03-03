// serviceAnimations.js - GSAP Animations for Service Pages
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
  sec1Tl.from(".serviceSec1Heading", {
    y: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // b. Para – left fade
  sec1Tl.from(
    ".serviceSec1Para",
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
    ".serviceSec1Btn",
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
    ".serviceSec1Cap",
    {
      y: -500,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    },
    "-=0.8"
  );

  // d. Right object image – clip-path circle expand with bounce
//   gsap.set(".serviceSec1RightImage", {
//     clipPath: "circle(12% at 50% 50%)",
//     opacity: 0,
//   });
  sec1Tl.from(
    ".serviceSec1RightImage",
    {
      clipPath: "circle(12% at 50% 50%)",
      opacity: 1,
      duration: 1.3,
      ease: "linear",
    },
    "-=0.5"
  );

  // ════════════════════════════════════════════════════════════════════════════
  // SECTION 2  –  Scroll triggered
  // ════════════════════════════════════════════════════════════════════════════
  const sec2Tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#serviceSec2Trigger",
      start: "top 30%",
      end: "top -60%",
      toggleActions: "play none none none",
      scrub: 1,
    },
  });

  // a. Left Image 1 – top-left fade bounce
  sec2Tl.from(".serviceSec2LeftImage1", {
    x: -60,
    y: -60,
    opacity: 0,
    duration: 0.9,
    ease: "back.out(1.4)",
  },
'a');

  // b. Left Image 2 – bottom-left fade bounce
  sec2Tl.from(
    ".serviceSec2LeftImage2",
    {
      x: -60,
      y: 60,
      opacity: 0,
      duration: 0.9,
      ease: "back.out(1.4)",
    },
   'a'
  );

  // c. Left Image 3 – right fade bounce
  sec2Tl.from(
    ".serviceSec2LeftImage3",
    {
      x: 70,
      opacity: 0,
      duration: 0.9,
      ease: "back.out(1.4)",
    },
    'a'
  );

  // d. Right content cards – right fade stagger
  sec2Tl.from(
    ".serviceSec2RightContent",
    {
      x: 70,
      opacity: 0,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
    },
   'a'
  );

  // ════════════════════════════════════════════════════════════════════════════
  // BANNER  –  Scroll triggered
  // ════════════════════════════════════════════════════════════════════════════
 const bannerTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#bannerTrigger",
      start: "top 65%",
      end: "top 30%",
      toggleActions: "play none none none",
      scrub: 1,
    },
  });

  // a. Left image – clip-path circle + continuous float after
  gsap.from(".bannerLeftImage", {
        clipPath: "circle(5% at 50% 50%)",
    duration: 2,
    ease: "power3.out",
    scrollTrigger: {
        trigger: "#bannerTrigger",
      start: "top 50%",
      toggleActions: "play none none none",
    },
    onComplete: () => {
      gsap.to(".bannerLeftImage", {
        y: -20,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    },
  });

  // b. Right heading – top fade
  bannerTl.from(
    ".bannerRightHeading",
    {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.6"
  );

  // c. Right para – right fade
  bannerTl.from(
    ".bannerRightPara",
    {
      x: 60,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    },
    "-=0.5"
  );

  // d. Right button – bottom fade
  bannerTl.from(
    ".bannerBtn",
    {
      y: 40,
      opacity: 0,
      duration: 0.7,
      ease: "back.out(1.4)",
    },
    "-=0.4"
  );

  // ════════════════════════════════════════════════════════════════════════════
  // REVIEWS  –  Scroll triggered
  // ════════════════════════════════════════════════════════════════════════════
 const reviewsTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#reviewsTrigger",
      start: "top 70%",
      end: "top 0%",
      toggleActions: "play none none none",
      scrub: 1,
    },
  });

  // a. Heading – right fade
  reviewsTl.from(".reviewsHeading", {
    x: 70,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
  });

  // b. Rating para – left fade
  reviewsTl.from(
    ".reviewsPara",
    {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    },
    "-=0.5"
  );

  // c. Cards – flip (rotateY)
  reviewsTl.from(
    ".reviewCard",
    {
      rotateY: 90,
      opacity: 0,
      duration: 0.85,
      stagger: 0.2,
      ease: "back.out(1.4)",
      transformOrigin: "center center",
    },
    "-=0.3"
  );
});