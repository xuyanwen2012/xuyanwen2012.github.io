// Reading aids on full-text paper pages. Without JavaScript the same links
// still work: a citation jumps to its reference, a figure opens as an image,
// and a heading's # is an ordinary link.
document.addEventListener("DOMContentLoaded", () => {
  const paper = document.querySelector(".paper");
  if (!paper) return;
  citationCards(paper);
  figureViewer(paper);
  headingLinks(paper);
});

// Shows the reference beside a citation on hover, keyboard focus, or tap
function citationCards(paper) {
  const card = document.createElement("div");
  card.className = "ref-card";
  card.id = "ref-card";
  card.setAttribute("role", "tooltip");
  card.hidden = true;
  document.body.append(card);

  let current;
  let timer;

  const hide = () => {
    clearTimeout(timer);
    current?.removeAttribute("aria-describedby");
    current = undefined;
    card.hidden = true;
  };
  // Leaves time to move the pointer onto the card and use its link
  const hideSoon = () => {
    clearTimeout(timer);
    timer = setTimeout(hide, 250);
  };
  const show = (link) => {
    clearTimeout(timer);
    if (link === current) return;
    const entry = document.getElementById(link.hash.slice(1));
    if (!entry) return;
    current?.removeAttribute("aria-describedby");
    current = link;

    const number = document.createElement("b");
    number.textContent = `[${link.hash.slice("#ref-".length)}] `;
    const text = [...entry.childNodes].map((node) => node.cloneNode(true));
    card.replaceChildren(number, ...text);
    card.hidden = false;
    link.setAttribute("aria-describedby", card.id);

    const gap = 8;
    const at = link.getClientRects()[0];
    const right = document.documentElement.clientWidth - card.offsetWidth - gap;
    const above = at.top - card.offsetHeight - gap;
    const top = above >= gap ? above : at.bottom + gap;
    card.style.left = `${scrollX + Math.max(gap, Math.min(at.left, right))}px`;
    card.style.top = `${scrollY + top}px`;
  };

  for (const link of paper.querySelectorAll("a.ref")) {
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "touch") show(link);
    });
    link.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "touch") hideSoon();
    });
    link.addEventListener("focus", () => {
      if (link.matches(":focus-visible")) show(link);
    });
    link.addEventListener("blur", hideSoon);
    link.addEventListener("click", (event) => {
      if (event.pointerType !== "touch") return hide();
      // The first tap shows the card, a second one goes to the reference list
      if (link === current) return hide();
      event.preventDefault();
      show(link);
    });
  }
  card.addEventListener("pointerenter", () => clearTimeout(timer));
  card.addEventListener("pointerleave", (event) => {
    if (event.pointerType !== "touch") hideSoon();
  });
  document.addEventListener("pointerdown", (event) => {
    if (!card.contains(event.target) && !event.target.closest("a.ref")) hide();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide();
  });
}

// Opens a figure over the page instead of leaving it
function figureViewer(paper) {
  const dialog = document.createElement("dialog");
  dialog.className = "figure-viewer";
  dialog.setAttribute("aria-label", "Enlarged figure");
  const close = document.createElement("button");
  close.type = "button";
  close.textContent = "Close";
  const view = document.createElement("div");
  view.className = "figure-viewer-image";
  dialog.append(close, view);
  document.body.append(dialog);

  dialog.addEventListener("click", (event) => {
    if (event.target.tagName !== "IMG") dialog.close();
  });

  for (const link of paper.querySelectorAll(".fig-img")) {
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const image = link.querySelector("img").cloneNode();
      image.loading = "eager";
      const ratio = image.getAttribute("width") / image.getAttribute("height");
      image.style.setProperty("--ratio", ratio);
      view.replaceChildren(image);
      dialog.showModal();
      view.scrollTo(0, 0);
    });
  }
}

// The # beside a heading copies the link to that section
function headingLinks(paper) {
  for (const link of paper.querySelectorAll(".zola-anchor")) {
    let timer;
    link.addEventListener("click", async (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      history.replaceState(null, "", link.hash);
      try {
        await navigator.clipboard.writeText(link.href);
      } catch {
        return;
      }
      link.textContent = "Link copied";
      clearTimeout(timer);
      timer = setTimeout(() => (link.textContent = "#"), 2000);
    });
  }
}
