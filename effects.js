// Three effects, styled in effects.css. Load this after video.js, because the flip uses it.
// Water and lean need a mouse. The flip works with a mouse, a tap or the keyboard.
// Without JavaScript the page works as before.

// Flip: turns the circle over like a coin. Each time the page opens, the back shows first,
// and the circle flips to the front once by itself. After that it flips only on a click.

// Decided before the page is drawn, so the front never flashes first
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.documentElement.classList.add("back-first");
}

function setUpFlip(button) {
  const coin = button.querySelector(".coin-turn");
  const [front, back] = coin.children;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const flipTime = 900; // In milliseconds, the same as in effects.css
  const openingTime = 3000; // How long the back shows before the circle flips by itself
  const checkTime = 100;

  // Always turns the same way. Odd means the back is showing
  let halfTurns = document.documentElement.classList.contains("back-first") ? 1 : 0;
  let backStarted = false;
  let hiding;
  let opening = null; // The timer that waits to flip by itself. Empty when it isn't waiting
  let resets = 0; // How often the circle was put back to its opening side

  // The back's video loads only when it's needed. video.js looks after it from then on.
  // video.js plays two copies, and many browsers would download each one. Fetching the
  // video here first means it's downloaded once.
  function startBack() {
    if (backStarted) {
      return;
    }
    backStarted = true;
    fetch(back.dataset.laterVideo).then(function (answer) {
      if (!answer.ok) {
        throw new Error("The video didn't load");
      }
      return answer.blob();
    }).then(function (video) {
      return URL.createObjectURL(video);
    }).catch(function () {
      return back.dataset.laterVideo; // Opened straight from a folder, fetch isn't allowed
    }).then(function (address) {
      back.dataset.video = address;
      setUpCover(back);
    });
  }

  function stopWaiting() {
    clearInterval(opening);
    opening = null;
  }

  function flip() {
    stopWaiting();
    halfTurns += 1;
    const backShows = halfTurns % 2 === 1;
    front.style.display = "";
    back.style.display = "";
    if (backShows) {
      startBack();
    }
    coin.style.transform = "rotateY(" + halfTurns * 180 + "deg)";

    // Once turned, take the hidden side away. video.js pauses what isn't on the screen
    clearTimeout(hiding);
    hiding = setTimeout(function () {
      (backShows ? front : back).style.display = "none";
    }, reducedMotion.matches ? 0 : flipTime + 100);
  }

  // Puts the circle on its opening side at once, without turning: the back, or the
  // front with reduced motion on. It works from any state, also in the middle of a flip.
  function reset() {
    stopWaiting();
    clearTimeout(hiding);
    resets += 1;
    halfTurns = reducedMotion.matches ? 0 : 1;
    coin.style.transition = "none";
    coin.style.transform = "rotateY(" + halfTurns * 180 + "deg)";
    front.style.display = "";
    back.style.display = "";
    coin.getBoundingClientRect(); // Makes the browser apply the jump before turning is allowed again
    coin.style.transition = "";
  }

  // Flips by itself once the back has been seen for a while and the front is ready
  function waitToFlip() {
    if (halfTurns !== 1) {
      return; // Reduced motion: the front already shows
    }
    let seenFor = 0;

    opening = setInterval(function () {
      const picture = front.querySelector("img");
      const video = front.querySelector("video");
      const playing = video && video.classList.contains("started") && video.readyState >= 3;

      // No video by the end of the wait means it's a photo, or the phone refused the video.
      // Then the picture is enough
      const ready = playing || (!video && picture.complete && picture.naturalWidth > 0);

      // The back's video waits until the front's has fully loaded, so they don't compete.
      // On a slow connection that comes too late, and the back stays a still picture
      const loaded = playing && video.buffered.length === 1 && video.duration - video.buffered.end(0) <= 0.1;
      if (loaded && seenFor < openingTime * 0.7) {
        startBack();
      }

      const box = button.getBoundingClientRect();
      const onScreen = box.bottom > 0 && box.top < window.innerHeight;
      if (document.hidden || !onScreen) {
        return;
      }
      seenFor += checkTime;
      if (seenFor >= openingTime && ready) {
        flip();
      }
    }, checkTime);
  }

  // Turns to a side only once its picture is there, so it never shows an empty circle
  button.addEventListener("click", function () {
    stopWaiting();
    const resetsBefore = resets;
    const side = halfTurns % 2 === 1 ? front : back;
    side.querySelector("img").decode().then(function () {
      // Skip it if the visitor has left and come back in the meantime
      if (resets === resetsBefore) {
        flip();
      }
    }).catch(function () {});
  });

  reducedMotion.addEventListener("change", function () {
    if (reducedMotion.matches && opening !== null) {
      flip(); // Turned on during the wait: show the front at once
    }
  });

  // The Back button can bring this page back without loading it again. The circle is reset
  // on the way out, so the front never flashes on return. It's reset again on return,
  // in case something changed in between, and then the opening starts over.
  window.addEventListener("pagehide", function (event) {
    if (event.persisted) {
      reset();
    }
  });
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) {
      reset();
      waitToFlip();
    }
  });

  waitToFlip();
  button.disabled = false;
}

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".flip").forEach(setUpFlip);

  // The rest is only for a mouse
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
