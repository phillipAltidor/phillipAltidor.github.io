// Tells style.css that JavaScript works, so small screens get the hamburger menu.
// This runs before the page is drawn, so the full links never flash.
document.documentElement.classList.add("js");

// The rest waits until the button and the links exist
document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header");
  const button = document.querySelector(".menu-button");
  const menu = document.querySelector("#menu");

  // Adds the water that fills a link's bubble: four spans, one inside the other.
  // The last one holds a white copy of the word, which shows where the water covers
  // the dark one. aria-hidden stops screen readers from saying the word twice.
  menu.querySelectorAll("a").forEach(function (link) {
    const word = link.textContent;
    let parent = link;
    ["water-up", "water-wave", "water-still-x", "water-still-y"].forEach(function (name) {
      const span = document.createElement("span");
      span.className = name;
      parent.append(span);
      parent = span;
    });
    parent.textContent = word;
    link.querySelector(".water-up").setAttribute("aria-hidden", "true");
  });

  // aria-expanded is the only record of open or closed. style.css reads it too.
  function isOpen() {
    return button.getAttribute("aria-expanded") === "true";
  }

  function closeMenu() {
    button.setAttribute("aria-expanded", "false");
  }

  // The button opens the list, and closes it again
  button.addEventListener("click", function () {
    button.setAttribute("aria-expanded", String(!isOpen()));
  });

  // Choosing a link closes the list. The link still works as normal.
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  // Escape closes an open list and goes back to the button
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      closeMenu();
      button.focus();
    }
  });

  // Tabbing to something outside the header closes the list.
  // relatedTarget is what gets the focus next. It is empty after a tap on nothing.
  header.addEventListener("focusout", function (event) {
    if (event.relatedTarget && !header.contains(event.relatedTarget)) {
      closeMenu();
    }
  });

  // Switching between the hamburger and the full links closes the list.
  // Keep this width the same as the laptop block in style.css.
  window.matchMedia("(min-width: 1201px)").addEventListener("change", closeMenu);
});
