/* ============================== trusted types policy (for Typed.js) ============================ */
if (window.trustedTypes && typeof window.trustedTypes.createPolicy === "function" && !window.trustedTypes.defaultPolicy) {
    try {
        window.trustedTypes.createPolicy("default", {
            createHTML: (value) => String(value).replace(/</g, "&lt;").replace(/>/g, "&gt;")
        });
    } catch (_) {
        // Ignore if a default policy is already configured
    }
}
/* ============================== non-blocking stylesheet activation ============================ */
document.querySelectorAll("link[data-async-style]").forEach((linkEl) => {
    const activate = () => {
        if (linkEl.media !== "all") {
            linkEl.media = "all";
        }
    };
    if (linkEl.sheet) {
        activate();
    } else {
        linkEl.addEventListener("load", activate, { once: true });
    }
});
/* ============================== project preview fallback ============================ */
document.querySelectorAll(".portfolio-img > img").forEach((imgEl) => {
    const showFallback = () => {
        imgEl.style.display = "none";
        if (imgEl.nextElementSibling) {
            imgEl.nextElementSibling.style.display = "flex";
        }
    };
    if (imgEl.complete && imgEl.naturalWidth === 0) {
        showFallback();
    } else {
        imgEl.addEventListener("error", showFallback, { once: true });
    }
});
/* ============================== typing animation ============================ */
var typed = new Typed(".typing",{
    strings:["","Software Engineer","Full-Stack Developer","Backend Developer","Digital Marketing Enthusiast","Technical SEO Practitioner"],
    typeSpeed:100,
    BackSpeed:60,
    loop:true
})
/* ============================== Aside ============================ */
const nav = document.querySelector(".nav"),
      navList = nav.querySelectorAll("li"),
      totalNavList = navList.length,
      allSection = document.querySelectorAll(".section"),
      totalSection = allSection.length;
      for(let i=0; i<totalNavList; i++)
      {
          const a = navList[i].querySelector("a");
          a.addEventListener("click", function()
          {
              removeBackSection();
              for(let j=0; j<totalNavList; j++)
              {
                  if(navList[j].querySelector("a").classList.contains("active"))
                  {
                      addBackSection(j);
                  }
                  navList[j].querySelector("a").classList.remove("active");
              }
              this.classList.add("active")
              showSection(this);
              if(window.innerWidth < 1200)
              {
                  asideSectionTogglerBtn();
              }
          })
      }
      function removeBackSection()
      {
        for(let i=0; i<totalSection; i++)
        {
            allSection[i].classList.remove("back-section");
        }   
      }
      function addBackSection(num)
      {
        allSection[num].classList.add("back-section");
      }
      function showSection(element)
      {
          for(let i=0; i<totalSection; i++)
          {
              allSection[i].classList.remove("active");
          }
          const target = element.getAttribute("href").split("#")[1];
          document.querySelector("#" + target).classList.add("active")
      }
      function updateNav(element)
      {
          for(let i=0; i<totalNavList; i++)
          {
              navList[i].querySelector("a").classList.remove("active");
              const target = element.getAttribute("href").split("#")[1];
              if(target === navList[i].querySelector("a").getAttribute("href").split("#")[1])
              {
                navList[i].querySelector("a").classList.add("active");
              }
          }
      }
      document.querySelector(".hire-me").addEventListener("click", function()
      {
          const sectionIndex = this.getAttribute("data-section-index");
          showSection(this);
          updateNav(this);
          removeBackSection();
          addBackSection(sectionIndex);
      })
      const navTogglerBtn = document.querySelector(".nav-toggler"),
            aside = document.querySelector(".aside");
            navTogglerBtn.addEventListener("click", () => 
            {
                asideSectionTogglerBtn();
            })
            navTogglerBtn.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    asideSectionTogglerBtn();
                }
            });
            function asideSectionTogglerBtn()
            {
                aside.classList.toggle("open");
                navTogglerBtn.classList.toggle("open");
                for(let i=0; i<totalSection; i++ )
                {
                    allSection[i].classList.toggle("open");
                }
            }
/* ============================== WebMCP imperative tool registration ============================ */
if ("modelContext" in navigator && typeof navigator.modelContext.registerTool === "function") {
    try {
        navigator.modelContext.registerTool({
            name: "navigatePortfolioSection",
            description: "Switch to a section of Muhammed Nahas N's portfolio (home, about, services, portfolio, or contact).",
            inputSchema: {
                type: "object",
                properties: {
                    section: {
                        type: "string",
                        enum: ["home", "about", "services", "portfolio", "contact"],
                        description: "Portfolio section ID to view."
                    }
                },
                required: ["section"]
            },
            execute: async ({ section }) => {
                const targetLink = document.querySelector(`.nav a[href="#${section}"]`);
                if (!targetLink) {
                    return JSON.stringify({ status: "error", message: `Section "${section}" not found.` });
                }
                targetLink.click();
                return JSON.stringify({ status: "success", activeSection: section });
            }
        });
    } catch (_) {
        // Ignore if modelContext tool registration is restricted
    }
}
