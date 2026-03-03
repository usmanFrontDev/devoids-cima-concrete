// sharedAnimations.js - Common animations for Header, NavBar, Footer

function initSharedAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // ─── HEADER ─────────────────────────────────────────────────────────────────
  gsap.from(".header", {
    x: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    delay: 0.1,
  });

  // ─── HEADER NAVBAR ──────────────────────────────────────────────────────────
  gsap.from(".headerNavBar", {
    y: 500,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
    stagger: 0.1,
    delay: 0.3,
  });

  // ─── FOOTER ─────────────────────────────────────────────────────────────────
  const footerTrigger = document.querySelector("#footerTrigger");
  if (footerTrigger) {
    const footerTl = gsap.timeline({
      scrollTrigger: {
        trigger: "#footerTrigger",
        start: "top 70%",
        end: "top 40%",
        toggleActions: "play none none none",
        scrub: 2,
      },
    });

    footerTl
      .from(".footerLogo", {
        y: -40,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
      .from(
        ".footerPara",
        {
          y: 30,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        "-=0.4"
      )
      .from(
        ".footerMiddle",
        {
          x: -30,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power2.out",
        },
        "-=0.4"
      )
      .from(
        ".footerRight",
        {
          x: 40,
          opacity: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: "power2.out",
        },
        "-=0.5"
      );
  }
}