  tailwind.config = {
    theme: {
      screens: {
        xs: '375px',   // small phones
        sm: '640px',   // phones
        md: '768px',   // tablets
        lg: '1024px',  // laptops
        xl: '1280px',  // desktops
        '2xl': '1536px', // large desktops
        '3xl': '1920px', // iMac / full HD+
      }
    }
  }



const tabs = document.querySelectorAll(".tabCard");

tabs.forEach(tab => {
  const header = tab.querySelector(".tabHeader");
  const content = tab.querySelector(".tabContent");
  const closeBtn = tab.querySelector(".closeTab");

  header.addEventListener("click", () => {

    // Close others
    tabs.forEach(otherTab => {
      if (otherTab !== tab) {
        const otherContent = otherTab.querySelector(".tabContent");
        const otherClose = otherTab.querySelector(".closeTab");

        otherContent.style.maxHeight = null;
        otherClose.classList.add("hidden");

        otherTab.classList.remove("bg-[#2925A9]", "gap-8", "py-10");
        otherTab.classList.add("bg-transparent", "gap-0", "py-6");
      }
    });

    // Open current
    content.style.maxHeight = content.scrollHeight + "px";
    closeBtn.classList.remove("hidden");

    tab.classList.remove("bg-transparent", "gap-0", "py-6");
    tab.classList.add("bg-[#2925A9]", "gap-8", "py-10");

  });

  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();

    content.style.maxHeight = null;
    closeBtn.classList.add("hidden");

    tab.classList.remove("bg-[#2925A9]", "gap-8", "py-10");
    tab.classList.add("bg-transparent", "gap-0", "py-6");
  });

});


  const mobileMenu = document.getElementById("mobileMenu");
  const openBtn = document.getElementById("menuOpen");
  const closeBtn = document.getElementById("closeMenu");

  openBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("-translate-y-full");
    mobileMenu.classList.add("translate-y-0");
    document.body.classList.add("overflow-hidden");
  });

  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("translate-y-0");
    mobileMenu.classList.add("-translate-y-full");
    document.body.classList.remove("overflow-hidden");
  });
