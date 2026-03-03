// whyUsAnimations.js - GSAP Animations for Why Us Page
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
  sec1Tl.from(".whyUsSec1Heading", {
    y: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });

  // b. Para – left fade
  sec1Tl.from(
    ".whyUsSec1Para",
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
    ".whyUsSec1Btn",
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
    ".whyUsSec1Cap",
    {
      y: -500,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    },
    "-=0.8"
  );

  // d. Right object image – clip-path circle expand with bounce
//   gsap.set(".whyUsSec1RightImage", {
//     clipPath: "circle(12% at 50% 50%)",
//     opacity: 0,
//   });
  sec1Tl.from(
    ".whyUsSec1RightImage",
    {
      clipPath: "circle(12% at 50% 50%)",
      opacity: 1,
      duration: 1.3,
      ease: "linear",
    },
    "-=0.5"
  );

  // ════════════════════════════════════════════════════════════════════════════
  // SECTION 2  –  Why Choose Us  (scroll triggered)
  // ════════════════════════════════════════════════════════════════════════════
  const sec2Tl = gsap.timeline({
    scrollTrigger: {
      trigger: "#whyChooseUsTrigger",
      start: "top 70%",
      end: "top -30%",
      toggleActions: "play none none none",
        scrub: 1,
    },
  });

  // a. Heading – right
  sec2Tl.from(".whyChooseUsHeading", {
    x: 70,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
  });

  // b. Slogan – left
  sec2Tl.from(
    ".whyChooseUsSologan",
    {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.5"
  );

  // c. Image – bottom fade
  sec2Tl.from(
    ".whyChooseUsLeftImage",
    {
      y: 70,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    },
    "-=0.5"
  );

  // d. Cards – flip in
  sec2Tl.from(
    ".whyCards",
    {
      rotateY: 90,
      opacity: 0,
      duration: 0.8,
      stagger: 0.18,
      ease: "back.out(1.5)",
      transformOrigin: "center center",
    },
    "-=0.4"
  );

  // e. Numbers – top fade; Paras – bottom fade
  sec2Tl.from(
    ".whyChooseUsNumber",
    {
      y: -30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: "power2.out",
    },
    "-=0.3"
  );
  sec2Tl.from(
    ".whyChooseUsPara",
    {
      y: 30,
      opacity: 0,
      duration: 0.6,
      stagger: 0.12,
      ease: "power2.out",
    },
    "-=0.4"
  );

  // ════════════════════════════════════════════════════════════════════════════
  // PROUD SECTION  –  Scroll triggered
  // ════════════════════════════════════════════════════════════════════════════
  const proudTl = gsap.timeline({
    scrollTrigger: {
      trigger: "#proudTrigger",
      start: "top 70%",
      end: "top -20%,",
      toggleActions: "play none none none",
      scrub: 1,
    },
  });

  // a. Heading – top
  proudTl.from(".proudHeading", {
    y: -50,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out",
  });

  // b. Sub heading – bottom
  proudTl.from(
    ".proudSubHeading",
    {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out",
    },
    "-=0.5"
  );

  // c. Para – left
  proudTl.from(
    ".proudPara",
    {
      x: -60,
      opacity: 0,
      duration: 0.8,
      ease: "power2.out",
    },
    "-=0.5"
  );

  // d. Buttons – opposite directions
  proudTl.from(
    ".proudLeftBtn",
    {
      x: -60,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    },
    "-=0.4"
  );
  proudTl.from(
    ".proudRightBtn",
    {
      x: 60,
      opacity: 0,
      duration: 0.7,
      ease: "power2.out",
    },
    "-=0.6"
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