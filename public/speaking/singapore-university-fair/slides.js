(() => {
  const deck = document.querySelector("#deck");
  const slides = [...deck.querySelectorAll(".slide")];
  const controls = document.querySelector(".controls");
  const previous = document.querySelector("#previous");
  const next = document.querySelector("#next");
  const counter = document.querySelector(".counter");

  function indexFromHash() {
    const index = slides.findIndex((slide) => "#" + slide.id === location.hash);
    return index < 0 ? 0 : index;
  }

  let active = indexFromHash();

  function render() {
    slides.forEach((slide, index) => { slide.hidden = index !== active; });
    deck.classList.toggle("can-advance", active < slides.length - 1);
    const atStart = active === 0;
    const atEnd = active === slides.length - 1;
    if (atStart && document.activeElement === previous) next.focus({ preventScroll: true });
    if (atEnd && document.activeElement === next) previous.focus({ preventScroll: true });
    previous.disabled = atStart;
    next.disabled = atEnd;
    counter.textContent = "Slide " + (active + 1) + " of " + slides.length;
  }

  function move(index) {
    if (index < 0 || index >= slides.length || index === active) return;
    active = index;
    history.replaceState(null, "", "#" + slides[active].id);
    render();
    window.scrollTo(0, 0);
  }

  previous.addEventListener("click", () => move(active - 1));
  next.addEventListener("click", () => move(active + 1));
  deck.addEventListener("click", (event) => {
    if (event.target.closest("a, button") || window.getSelection()?.toString()) return;
    move(active + 1);
  });

  document.addEventListener("keydown", (event) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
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
    window.scrollTo(0, 0);
  });
  document.body.classList.add("deck-ready");
  controls.hidden = false;
  render();
})();
