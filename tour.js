"use strict";

const shots = {
  forest: [
    "Fox enters Green Forest on the upper screen.",
    "A blue arrow, chests, landmarks and zoom controls on the touch map."
  ],
  markers: [
    "Fox faces a path through Green Forest.",
    "The map menu lists landmarks and distances, with chests and shrines highlighted."
  ],
  level: [
    "White dogs surround Fox during a fight with Lil Bark.",
    "Upgrade offers for Bone, Evasion Tome and Size Tome, with Compare above."
  ],
  pause: [
    "The paused run with inventory on the left and character stats on the right.",
    "Six pause controls, with shortcuts for Inventory and Suspend below."
  ],
  results: [
    "Results for Fox with the damage breakdown, summary and quest unlocks.",
    "Firestaff details beside a list of gear from the run."
  ]
};

const choices = Array.from(document.querySelectorAll(".choices a"));
const capture = document.querySelector(".capture");
const zoom = document.querySelector(".zoom");
const dialog = document.querySelector("dialog");
const pair = document.querySelector("#pair");
const caption = document.querySelector("#caption");
const detail = document.createElement("p");
detail.className = "mobile-detail";
document.querySelector("figure").append(detail);

function select(link) {
  const id = link.dataset.image;
  const name = link.querySelector("strong").textContent;
  for (const item of choices) item.removeAttribute("aria-current");
  link.setAttribute("aria-current", "true");
  const count = document.createElement("b");
  count.textContent = [choices.indexOf(link) + 1, choices.length]
    .map(n => String(n).padStart(2, "0")).join(" / ");
  caption.replaceChildren(count, name);
  detail.textContent = link.querySelector("small").textContent;
  capture.setAttribute("aria-label", "Enlarge " + name + " capture");
  capture.href = link.href;
  document.querySelector("#viewer-title").textContent = name;
  for (const [i, img] of Array.from(capture.querySelectorAll("img")).entries()) {
    img.src = "shots/" + id + "-" + img.id + ".png";
    img.alt = shots[id][i];
  }
}

choices.forEach((link, index) => {
  const name = link.querySelector("strong").textContent;
  link.setAttribute("aria-label", name);
  link.title = name;
  link.addEventListener("click", event => {
    event.preventDefault();
    select(link);
  });
  link.addEventListener("keydown", event => {
    const step = {ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1}[event.key];
    if (!step) return;
    event.preventDefault();
    const next = choices[(index + step + choices.length) % choices.length];
    select(next);
    next.focus();
  });
});

function enlarge(event) {
  event.preventDefault();
  pair.replaceChildren(...Array.from(capture.querySelectorAll("img"), img => {
    const copy = img.cloneNode();
    copy.removeAttribute("id");
    return copy;
  }));
  dialog.showModal();
  dialog.scrollTop = 0;
  const viewport = document.querySelector("#viewport");
  viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
}

select(choices[0]);
if (typeof dialog.showModal === "function") {
  zoom.hidden = false;
  zoom.addEventListener("click", enlarge);
  capture.addEventListener("click", enlarge);
  document.querySelector(".close").addEventListener("click", () => dialog.close());
}
