(() => {
  const presentation = document.querySelector(".presentation");
  const deck = document.querySelector("#deck");
  const slides = [...deck.querySelectorAll(".slide")];
  const controls = document.querySelector(".controls");
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const counter = document.querySelector(".counter");
  const progress = document.querySelector(".progress");
  const fullscreen = document.querySelector("#fullscreen");
  const fullscreenLabel = fullscreen.querySelector("span");

  function indexFromHash() {
    const index = slides.findIndex((slide) => "#" + slide.id === location.hash);
    return index < 0 ? 0 : index;
  }

  let active = indexFromHash();

  function render() {
    slides.forEach((slide, index) => { slide.hidden = index !== active; });
    const atStart = active === 0;
    const atEnd = active === slides.length - 1;
    deck.classList.toggle("can-advance", !atEnd);
    previous.disabled = atStart;
    next.disabled = atEnd;
    counter.textContent = "Trang " + (active + 1) + " / " + slides.length;
    progress.max = slides.length;
    progress.value = active + 1;
  }

  function scrollToTop() {
    presentation.scrollTop = 0;
    window.scrollTo(0, 0);
  }

  function move(index) {
    if (index < 0 || index >= slides.length || index === active) return;
    const focused = document.activeElement;
    active = index;
    history.replaceState(null, "", "#" + slides[active].id);
    render();
    if (active === 0 && focused === previous) next.focus({ preventScroll: true });
    if (active === slides.length - 1 && focused === next) previous.focus({ preventScroll: true });
    scrollToTop();
  }

  const isExpanded = () => document.body.classList.contains("presentation-expanded");

  function syncFullscreen() {
    const enabled = document.fullscreenElement === presentation || isExpanded();
    fullscreen.setAttribute("aria-pressed", String(enabled));
    fullscreenLabel.textContent = enabled ? "Thoát trình chiếu" : "Toàn màn hình";
  }

  async function toggleFullscreen() {
    if (isExpanded()) {
      document.body.classList.remove("presentation-expanded");
    } else if (document.fullscreenElement === presentation) {
      await document.exitFullscreen();
    } else {
      try {
        await presentation.requestFullscreen();
      } catch {
        document.body.classList.add("presentation-expanded");
      }
    }
    syncFullscreen();
  }

  for (const switcher of deck.querySelectorAll("[data-switcher]")) {
    const group = switcher.querySelector(".pills");
    const choices = [...group.querySelectorAll("[data-choice]")];
    const panels = choices.map((choice) => document.getElementById(choice.dataset.choice));

    function select(selected) {
      choices.forEach((choice, index) => {
        const isSelected = choice === selected;
        choice.setAttribute("aria-pressed", String(isSelected));
        panels[index].hidden = !isSelected;
      });
    }

    for (const choice of choices) choice.addEventListener("click", () => select(choice));
    select(choices[0]);
    group.hidden = false;
  }

  fullscreen.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", syncFullscreen);
  previous.addEventListener("click", () => move(active - 1));
  next.addEventListener("click", () => move(active + 1));
  deck.addEventListener("click", (event) => {
    if (event.target.closest("a, button") || window.getSelection()?.toString()) return;
    move(active + 1);
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (event.key.toLowerCase() === "f" && !event.repeat) {
      event.preventDefault();
      toggleFullscreen();
      return;
    }
    if (event.key === "Escape" && isExpanded()) {
      document.body.classList.remove("presentation-expanded");
      syncFullscreen();
      return;
    }
    if (event.key === " " && event.target.closest?.("a, button")) return;
    const destination = {
      ArrowRight: active + 1, PageDown: active + 1, " ": active + 1,
      ArrowLeft: active - 1, PageUp: active - 1, Home: 0, End: slides.length - 1,
    }[event.key];
    if (typeof destination !== "number") return;
    event.preventDefault();
    move(destination);
  });

  window.addEventListener("hashchange", () => {
    active = indexFromHash();
    render();
    scrollToTop();
  });
  document.body.classList.add("deck-ready");
  controls.hidden = false;
  fullscreen.hidden = false;
  render();
})();
