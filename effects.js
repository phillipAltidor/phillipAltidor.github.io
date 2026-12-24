// Two effects, styled in effects.css: water and lean. Both need a mouse.
// Without JavaScript the page works as before.

document.addEventListener("DOMContentLoaded", function () {
  // Both effects are only for a mouse
  if (!window.matchMedia("(hover: hover)").matches) {
    return;
  }

  // Water: puts a filled copy of each link's words and icon inside moving water.
  // To add it to other links, add them to this list.
  document.querySelectorAll(".site-name, #menu a, .button, .icons a, a.about-box, .contact-box a, .back-link").forEach(function (link) {
    const copy = Array.from(link.childNodes, function (node) {
      return node.cloneNode(true);
    });
    const water = document.createElement("span");
    water.className = "water";
    water.setAttribute("aria-hidden", "true"); // So a screen reader says the words once

    let inner = water;
    ["water-rise", "water-wave", "water-still", "water-hold", "water-copy"].forEach(function (name) {
      const layer = document.createElement("span");
      layer.className = name;
      inner.append(layer);
      inner = layer;
    });
    inner.append(...copy);
    inner.querySelectorAll("[id]").forEach(function (part) {
      part.removeAttribute("id"); // An id may only be used once on a page
    });
    link.append(water);
    link.classList.add("has-water");
  });

  // Lean: the circle turns slowly to face the mouse
  const mostDegrees = 7;
  const calm = 0.22; // In seconds. Higher is slower and softer
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  document.querySelectorAll(".lean").forEach(function (area) {
    const circle = area.firstElementChild;
    const goal = { x: 0, y: 0 };   // Where the mouse asks it to be
    const middle = { x: 0, y: 0 }; // Follows the goal
    const lean = { x: 0, y: 0 };   // Follows the middle. Two steps make it start and stop softly
    let following = false; // Is the mouse on the circle?
    let lastTime = null; // Empty while nothing moves

    function step(time) {
      // Long gaps count as short ones, so it never skips ahead
      const passed = Math.min((time - lastTime) / 1000, 0.05);
      const share = 1 - Math.exp(-passed / calm);
      let left = 0;
      ["x", "y"].forEach(function (axis) {
        middle[axis] += (goal[axis] - middle[axis]) * share;
        lean[axis] += (middle[axis] - lean[axis]) * share;
        left = Math.max(left, Math.abs(goal[axis] - middle[axis]), Math.abs(goal[axis] - lean[axis]));
      });
      circle.style.transform = "rotateX(" + -lean.y * mostDegrees + "deg) rotateY(" + lean.x * mostDegrees + "deg)";

      if (left > 0.001) {
        lastTime = time;
        requestAnimationFrame(step);
      } else {
        lastTime = null; // Close enough: rest until the mouse moves again
      }
    }

    function aim(x, y) {
      goal.x = x;
      goal.y = y;
      if (lastTime === null && (x !== lean.x || y !== lean.y)) {
        lastTime = performance.now();
        requestAnimationFrame(step);
      }
    }

    // Measured from the still area, not the leaning circle. Otherwise the circle's
    // own movement could carry its edge in and out from under the mouse.
    document.addEventListener("pointermove", function (event) {
      if (event.pointerType !== "mouse" || reducedMotion.matches) {
        return;
      }
      const box = area.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width) * 2 - 1;
      const y = ((event.clientY - box.top) / box.height) * 2 - 1;
      // Lets go a little outside the edge, so a mouse resting on the edge can't rock it
      following = Math.hypot(x, y) <= (following ? 1.08 : 1);
      if (following) {
        aim(x, y);
      } else {
        aim(0, 0);
      }
    });

    function rest() {
      following = false;
      aim(0, 0);
    }
    document.documentElement.addEventListener("pointerleave", rest);
    reducedMotion.addEventListener("change", rest);
  });
});
