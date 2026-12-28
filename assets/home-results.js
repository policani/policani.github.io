(() => {
  const panel = document.querySelector(".results");
  const banner = panel.closest("[data-portfolio-motion]");
  const list = panel.querySelector(".results-list");
  const cases = [...list.children];
  const position = panel.querySelector("#case-position");
  const playback = panel.querySelector("#case-playback");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let paused = false;
  let reading = false;
  let timer;

  function schedule() {
    clearTimeout(timer);
    const automatic = !paused && !motion.matches && !reading && !document.hidden &&
      panel.classList.contains("in-view");
    list.setAttribute("aria-live", automatic ? "off" : "polite");
    if (automatic) timer = setTimeout(() => show(index + 1), 9000);
  }

  function show(next) {
    cases[index].classList.remove("is-current");
    index = (next + cases.length) % cases.length;
    cases[index].classList.add("is-current");
    position.textContent = (index + 1) + " of " + cases.length;
    schedule();
  }

  function setPaused(value) {
    paused = value;
    const label = (paused ? "Play" : "Pause") + " banner animation and case rotation";
    playback.setAttribute("aria-label", label);
    playback.title = label;
    playback.querySelector("path").setAttribute("d", paused ?
      "M6 3v18l15-9Z" : "M6 4h4v16H6zM14 4h4v16h-4z");
    banner.dispatchEvent(new CustomEvent("case-playback", { detail: { paused } }));
    schedule();
  }

  playback.addEventListener("click", () => setPaused(!paused));
  for (const [id, step] of [["case-prev", -1], ["case-next", 1]]) {
    document.getElementById(id).addEventListener("click", () => {
      setPaused(true);
      show(index + step);
    });
  }
  panel.addEventListener("focusin", (event) => {
    if (event.target !== playback || playback.matches(":focus-visible")) setPaused(true);
  });
  list.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") { reading = true; schedule(); }
  });
  list.addEventListener("pointerleave", () => { reading = false; schedule(); });
  motion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  new IntersectionObserver(([entry]) => {
    panel.classList.toggle("in-view", entry.intersectionRatio >= .4);
    schedule();
  }, { threshold: .4 }).observe(panel);

  banner.setAttribute("data-case-playback", "");
  panel.querySelector(".results-tools").hidden = false;
  show(0);
  setPaused(false);
})();
