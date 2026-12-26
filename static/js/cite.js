// Paper pages: the Cite chip copies the BibTeX entry at the end of the page,
// and the .bib chip downloads it. Without JavaScript both jump to that entry.
document.addEventListener("DOMContentLoaded", () => {
  const entry = document.querySelector('pre code[data-lang="bibtex"]');
  if (!entry) return;
  const bibtex = entry.textContent.trim() + "\n";

  const cite = document.querySelector("[data-cite]");
  const label = cite.textContent;
  let timer;
  cite.addEventListener("click", async (event) => {
    event.preventDefault();
    try {
      await navigator.clipboard.writeText(bibtex);
    } catch {
      location.hash = "cite";
      return;
    }
    cite.textContent = "BibTeX copied";
    clearTimeout(timer);
    timer = setTimeout(() => (cite.textContent = label), 2000);
  });

  const download = document.querySelector("[data-bib]");
  const key = bibtex.match(/^@\w+\{([^,\s]+)/)?.[1] ?? "citation";
  download.href = URL.createObjectURL(
    new Blob([bibtex], { type: "application/x-bibtex" }),
  );
  download.download = `${key}.bib`;
});
