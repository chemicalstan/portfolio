import { e } from "../js/notebook.js";
import Handbook from "./handbook.js";
import MLWorldMap from "./index.js";
import Resources from "./resources.js";
import FAQ from "./faq.js";

const views = {
  "handbook.html": React.memo(Handbook),
  "index.html": React.memo(MLWorldMap),
  "resources.html": React.memo(Resources),
  "faq.html": React.memo(FAQ),
};

const tabs = [...document.querySelectorAll("main .tabs a")];
const heading = document.querySelector("main h1");
const canonical = document.querySelector('link[rel="canonical"]');
const root = ReactDOM.createRoot(document.getElementById("root"));
const visited = new Set();

// Changing a Learning tab does not need a new page loader.
if (window.Pace) Pace.options.restartOnPushState = false;
heading.setAttribute("aria-live", "polite");

function findTab(url) {
  const path = url.pathname === "/ml/" ? "/ml/index.html" : url.pathname;
  return tabs.find((tab) => tab.pathname === path);
}

function showTab(active) {
  for (const tab of tabs) {
    if (tab === active) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  }
  heading.textContent = active.textContent === "FAQ" ? "Frequently Asked Questions" : active.textContent;
  document.title = active.textContent + " · Learning · Stanley Okonkwo";
  canonical.href = new URL(active.pathname.replace(/index\.html$/, ""), canonical.href);

  // Mount each view on first use. Hidden views keep their searches and open notes.
  visited.add(active);
  const panels = Array.from(visited, (tab) => {
    const View = views[tab.pathname.split("/").pop()];
    const hidden = tab !== active;
    return e("div", { key: tab.pathname, hidden }, e(View, { hash: hidden ? "" : location.hash }));
  });
  // Restore the correct page height before the browser restores the scroll position.
  ReactDOM.flushSync(() => root.render(panels));
}

document.querySelector("main").addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest("a[href]");
  if (!link || link.origin !== location.origin || link.target || link.hasAttribute("download")) return;
  const tab = findTab(link);
  if (!tab) return;

  event.preventDefault();
  if (tab.hasAttribute("aria-current") && !link.hash) return;
  history.pushState(null, "", link.href);
  showTab(tab);
  if (link.hash) {
    const note = document.getElementById(link.hash.slice(1));
    note?.querySelector("button")?.focus({ preventScroll: true });
    note?.scrollIntoView({ block: "start" });
  }
});

window.addEventListener("popstate", () => showTab(findTab(location)));
showTab(findTab(location));
