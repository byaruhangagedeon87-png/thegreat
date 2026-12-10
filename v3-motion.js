/* Portfolio V3 motion layer — no framework dependency; reduced-motion friendly */
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const main = document.querySelector("main");
  if (!main) return;

  // Add a brief cinematic title card on the homepage only. Visitors can skip it.
  const isHome = location.pathname.endsWith("/") || location.pathname.endsWith("/index.html");
  let introSeen = false;\n  try { introSeen = sessionStorage.getItem("gb-v3-intro-seen") === "1"; } catch (_) {}\n  if (isHome && !reduceMotion && !introSeen) {
    const intro = document.createElement("div");
    intro.className = "cinematic-intro";
    intro.setAttribute("role", "dialog");
    intro.setAttribute("aria-label", "Gedeon Byaruhanga portfolio introduction");
    intro.innerHTML = '<div class="intro-orb" aria-hidden="true"></div><div class="intro-content"><span class="intro-kicker">RWANDA · TECHNOLOGY · INNOVATION</span><div class="intro-mark">GB<span>.</span></div><p>Curiosity builds. Technology moves us forward.</p><button type="button" class="intro-skip">SKIP INTRO ↗</button></div>';
    document.body.prepend(intro);
    const finish = () => {
      if (!intro.isConnected) return;
      try { sessionStorage.setItem("gb-v3-intro-seen", "1"); } catch (_) {}
      intro.classList.add("intro-leave");
      window.setTimeout(() => intro.remove(), 650);
    };
    intro.querySelector("button").addEventListener("click", finish);
    window.setTimeout(finish, 2400);
  }

  // Scroll reveals are progressive enhancement: content remains visible without JS.
  const revealTargets = document.querySelectorAll(".hero-copy,.portrait-side,.section-index,.about-body,.work-head,.project-card,.research-main,.recognition-inner,.media-main,.contact-inner,.case-study");
  revealTargets.forEach((el, index) => {
    el.setAttribute("data-reveal", "");
    el.style.transitionDelay = (index % 4) * 75 + "ms";
  });
  if (!reduceMotion && "IntersectionObserver" in window) {
    document.documentElement.classList.add("reveal-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(el => observer.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add("is-visible"));
  }

  // Gentle pointer spotlight on desktop only; never tracks touch input.
  if (!reduceMotion && window.matchMedia("(pointer:fine)").matches) {
    const hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("pointermove", event => {
        const rect = hero.getBoundingClientRect();
        hero.style.setProperty("--pointer-x", ((event.clientX - rect.left) / rect.width * 100) + "%");
        hero.style.setProperty("--pointer-y", ((event.clientY - rect.top) / rect.height * 100) + "%");
      }, { passive: true });
    }
  }
})();
