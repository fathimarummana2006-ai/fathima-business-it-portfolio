const links = [...document.querySelectorAll("[data-filter]")];
const sections = [...document.querySelectorAll("[data-category]")];
function displayCategory() {
  const requested = new URL(location.href).searchParams.get("category") || "all";
  const category = links.some(link => link.dataset.filter === requested) ? requested : "all";
  for (const link of links) link.setAttribute("aria-current", String(link.dataset.filter === category));
  for (const section of sections) section.hidden = category !== "all" && section.dataset.category !== category;
  const count = sections.filter(section => !section.hidden).reduce((sum, section) => sum + section.querySelectorAll("article").length, 0);
  const countLabel = count + (count === 1 ? " work" : " works");
  const unavailable = requested !== "all" && category === "all";
  document.querySelector("#gallery-status").textContent = unavailable
    ? "This category is unavailable. Showing all " + countLabel + "."
    : countLabel;
}
for (const link of links) {
  link.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, "", link.href);
    displayCategory();
  });
}
window.addEventListener("popstate", displayCategory);
displayCategory();
