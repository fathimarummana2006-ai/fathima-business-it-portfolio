const filter = document.querySelector("#gallery-filter");
const cards = [...document.querySelectorAll(".gallery-card")];
function applyFilter() {
  let count = 0;
  for (const card of cards) {
    const visible = filter.value === "all" || card.dataset.category === filter.value;
    card.hidden = !visible;
    if (visible) count++;
  }
  document.querySelector("#gallery-count").textContent = count + (count === 1 ? " work" : " works");
  document.querySelector("#empty-gallery").hidden = count > 0;
}
function readFilter() {
  const category = new URL(location.href).searchParams.get("category") || "all";
  filter.value = [...filter.options].some(option => option.value === category) ? category : "all";
  applyFilter();
}
filter.addEventListener("change", () => {
  const url = new URL(location.href);
  if (filter.value === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", filter.value);
  history.pushState(null, "", url);
  applyFilter();
});
window.addEventListener("popstate", readFilter);
readFilter();
for (const preview of document.querySelectorAll("[data-preview]")) {
  preview.closest("details").addEventListener("toggle", async () => {
    if (!preview.closest("details").open || preview.dataset.loaded) return;
    try {
      const response = await fetch("./assets/" + preview.dataset.preview);
      if (!response.ok) return;
      preview.textContent = await response.text();
      preview.dataset.loaded = "true";
    } catch { /* The download link remains available. */ }
  });
}
