// Plays a silent, endless video over a still picture, on each project card and in
// the round pictures on Home and About. In the comments below, "card" also means those.
// Some browsers block videos from starting, such as an iPhone in Low Power Mode.
// Then a moving picture (an animated WebP) plays instead. Windows up to 600px wide,
// such as phones, get a smaller file of it.
// Without JavaScript, or with reduced motion on, only the still picture shows.
//
// Loading: a video loads only once its card is on the screen or within 200px of it.
// When the card goes farther away, the video pauses. It plays on when the card returns.
// The second copy (see below) loads only once the first is playing, so the first starts sooner.
//
// Repeating: browsers can freeze for a moment when a video jumps back to its start.
// To hide that, two copies take turns. The last part of the video repeats its start,
// and during that part the next copy starts and takes over. Both show the same thing then.
//
// Safeguard: the current copy stays on screen until the next copy is really showing
// new frames and matches it. If the next copy is late, the current one holds its last
// frame. After two seconds of that, it plays on by itself. If the next copy hasn't
// loaded yet, the current one plays on at once.
//
// To use it on another card, copy the video and its three pictures into images/.
// In style.css, add a class for the card's background, in a color that matches the
// edges of the video. Then replace the card's picture with this, using the new
// class, file names and alt text:
//   <div class="project-picture project-video picture-COLOR" data-video="images/FILE.mp4" data-moving-picture="images/FILE.webp" data-moving-picture-small="images/FILE-small.webp">
//     <img src="images/FILE-still.webp" width="1200" height="800" alt="What it shows">
//   </div>
// The still picture must match the video's first frame, so the switch can't be seen.
// The video's last 0.8 seconds must repeat its first 0.8 seconds.

// All in seconds
const repeatedPart = 0.8;
const closeEnough = 0.05; // How far apart the two copies may be when they switch
const closeEnoughHeld = 0.1; // The same, when the current copy is holding its last frame
const longestHold = 2;
const longestDelay = 0.3; // The most a learned delay can be
const veryLate = 0.3; // A next copy that starts this far behind is moved at once
const tooFarOff = 0.3; // A next copy this far off is too unusual to learn from
const fadeWait = 0.4; // Must stay longer than the 0.3 second fade in style.css

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// Keeps a learned delay between 0 and the longest allowed
function limitDelay(seconds) {
  return Math.min(longestDelay, Math.max(0, seconds));
}

// Makes one silent copy, and keeps track of the frames it shows.
// It loads nothing until makePlayer gives it the video's address.
function makeCopy() {
  const video = document.createElement("video");
  video.muted = true;
  video.preload = "auto";
  video.setAttribute("playsinline", "");
  video.setAttribute("aria-hidden", "true");

  const copy = {
    video: video,
    time: 0, // Where the frame it shows is in the video
    newFrames: 0, // How many it has shown since it was started or moved
    reportsFrames: "requestVideoFrameCallback" in video
  };

  // The browser calls this each time the video shows a new frame
  function noteFrame(now, details) {
    // Right after a move, a frame from the old place can still arrive. Skip it.
    const oldFrame = video.seeking && Math.abs(details.mediaTime - video.currentTime) > 0.05;
    if (!oldFrame) {
      copy.time = details.mediaTime;
      copy.newFrames++;
    }
    video.requestVideoFrameCallback(noteFrame);
  }

  if (copy.reportsFrames) {
    video.requestVideoFrameCallback(noteFrame);
  }
  return copy;
}

// For browsers that can't report new frames: each step forward counts as one
function noteStep(copy) {
  if (!copy.reportsFrames && !copy.video.seeking && copy.video.currentTime > copy.time) {
    copy.time = copy.video.currentTime;
    copy.newFrames++;
  }
}

// Moves a copy to another point in the video
function moveCopy(copy, time) {
  copy.video.currentTime = time;
  copy.time = time;
  copy.newFrames = 0;
}

// Adds the two copies to one frame and returns three functions to control them:
// play, pause and remove. It calls giveUp(true) if the browser refuses to play,
// and giveUp(false) if the video fails.
function makePlayer(frame, giveUp) {
  const first = makeCopy();
  const second = makeCopy();
  first.video.src = frame.dataset.video; // The second copy gets it later, see below
  let current = first; // The copy the visitor sees
  let next = second;

  // "resting": only the current copy plays
  // "starting": the next copy was started, but is still hidden
  // "fading": the next copy just became the current one, and the old one fades
  let step = "resting";

  let near = false;
  let removed = false;
  let nextCheck;
  let fadeTimer;
  let holdStart = null; // When the current copy began to hold its last frame
  let moved = false; // Whether the next copy was moved during this turn
  let headStart = 0.05; // How early to start the next copy, because starting takes a moment
  let moveDelay = 0.1; // How far ahead to move it, because moving takes a moment

  // How far into the video the current copy's picture would be in the next copy
  function matchingTime() {
    return current.time - (current.video.duration - repeatedPart);
  }

  function playCurrent() {
    current.video.play().catch(function (error) {
      // An AbortError only means it was paused before it could start
      if (!removed && near && error.name !== "AbortError") {
        giveUp(error.name === "NotAllowedError");
      }
    });
  }

  function restNext() {
    next.video.pause();
    moveCopy(next, 0);
    step = "resting";
  }

  function startNext() {
    step = "starting";
    holdStart = null;
    moved = false;
    next.time = 0;
    next.newFrames = 0;
    next.video.play().then(function () {
      // It started very late, so move it at once
      if (step === "starting" && matchingTime() - next.video.currentTime > veryLate) {
        moveNext();
      }
    }).catch(function () {}); // If it can't start, checkNext ends its turn
  }

  // Moves the hidden next copy to the same point in the loop as the current one.
  // The held last frame is the same picture as the end of the repeated part.
  function moveNext() {
    const time = current.video.ended ? repeatedPart : matchingTime() + moveDelay;
    moveCopy(next, Math.min(repeatedPart, Math.max(0, time)));
    moved = true;
  }

  // Shows the next copy instead of the current one.
  // The second copy lies on top, so showing or hiding it is enough.
  function switchCopies() {
    const old = current;
    current = next;
    next = old;
    step = "fading";
    second.video.classList.toggle("started", current === second);

    // Once the short fade is over, get the old copy ready for its next turn
    fadeTimer = setTimeout(restNext, fadeWait * 1000);
  }

  // Decides whether the next copy can take over, must move or has run out of time
  function checkNext() {
    const holding = current.video.ended;
    if (holding && holdStart === null) {
      holdStart = performance.now();
    }

    // Rounded, because computers can't store most decimals exactly
    const ahead = Math.round((next.time - matchingTime()) * 1000) / 1000;
    const showing = !next.video.paused && next.newFrames >= 2;
    const matches = holding
      ? ahead >= 0 && ahead <= closeEnoughHeld
      : Math.abs(ahead) <= closeEnough;
    const almostThere = holding && ahead < 0 && ahead >= -closeEnough;
    const heldTooLong = holding && performance.now() - holdStart >= longestHold * 1000;
    // Below 3, it hasn't loaded enough to play. After a move that is normal for a moment.
    const notLoaded = holding && !moved && next.video.readyState < 3;

    if (showing && matches) {
      learnDelay(ahead, holding);
      switchCopies();
    } else if (heldTooLong || notLoaded) {
      // The next copy's turn is over. The current one goes back to the point
      // that looks like its last frame, and plays on.
      restNext();
      moveCopy(current, repeatedPart);
      playCurrent();
    } else if (showing && !almostThere) {
      learnDelay(ahead, holding);
      moveNext();
    }
  }

  // Uses how far off the next copy was to do better next time
  function learnDelay(ahead, holding) {
    if (holding || Math.abs(ahead) >= tooFarOff) {
      return; // Too unusual to learn from
    }
    if (moved) {
      moveDelay = limitDelay(moveDelay - ahead);
    } else {
      headStart = limitDelay(headStart - ahead / 2);
    }
  }

  // Runs before every screen update while the card is near
  function check() {
    nextCheck = requestAnimationFrame(check);
    noteStep(current);
    noteStep(next);

    const video = current.video;
    if (!video.classList.contains("started") && current === first) {
      return; // Still loading
    }
    if (video.paused && !video.ended) {
      playCurrent(); // Paused by the phone, for example after switching apps
    }
    if (step === "resting" && video.currentTime >= video.duration - repeatedPart - headStart) {
      startNext();
    } else if (step === "starting") {
      checkNext();
    }
  }

  // Really playing now, so show it over the still picture
  first.video.addEventListener("playing", function () {
    first.video.classList.add("started");
  });

  // Only now does the second copy load, so the two don't compete for the connection
  first.video.addEventListener("playing", function () {
    if (!removed) {
      second.video.src = frame.dataset.video;
    }
  }, { once: true });

  [first, second].forEach(function (copy) {
    copy.video.addEventListener("error", function () {
      if (!removed) {
        giveUp(false);
      }
    });

    // A copy can start late, after its turn is over or the card has gone away
    copy.video.addEventListener("play", function () {
      if (copy === current && !near) {
        copy.video.pause();
      } else if (copy === next && step !== "starting") {
        copy.video.pause();
        moveCopy(copy, 0);
      }
    });
  });

  frame.append(first.video, second.video);

  return {
    play: function () {
      near = true;
      // Playing a video that has ended would jump to its start. check() handles that.
      if (!current.video.ended) {
        playCurrent();
      }
      cancelAnimationFrame(nextCheck);
      nextCheck = requestAnimationFrame(check);
    },

    pause: function () {
      near = false;
      cancelAnimationFrame(nextCheck);
      first.video.pause();
      second.video.pause();
      // Cancel a switch that hasn't begun to fade. A fade finishes by itself.
      if (step === "starting") {
        restNext();
      }
    },

    // Takes the videos away, which leaves the still picture
    remove: function () {
      removed = true;
      near = false;
      cancelAnimationFrame(nextCheck);
      clearTimeout(fadeTimer);
      [first.video, second.video].forEach(function (video) {
        // Clearing the address also stops an unfinished download
        video.remove();
        video.pause();
        video.removeAttribute("src");
        video.load();
      });
    }
  };
}

// Decides what one card or round picture shows: the still picture, the video or the moving picture
function setUpCover(frame) {
  const picture = frame.querySelector("img");
  const stillPicture = picture.getAttribute("src");
  let near = false;
  let player = null;
  let movingPicture = null;
  let gaveUp = false; // After a refusal or a failure, don't try the video again

  function removePlayer() {
    if (player) {
      player.remove();
      player = null;
    }
  }

  // Loads the moving picture, then swaps it in for the still one.
  // Both start on the same view, so the switch can't be seen.
  // Phones get the small file, if there is one, because it loads sooner.
  function showMovingPicture() {
    const image = new Image();
    const phone = window.matchMedia("(max-width: 600px)").matches;
    movingPicture = image;
    image.src = (phone && frame.dataset.movingPictureSmall) || frame.dataset.movingPicture;
    image.decode().then(function () {
      // Reduced motion may have been turned on while it loaded
      if (movingPicture === image) {
        picture.src = image.src;
      }
    }).catch(function () {}); // If it can't load, the still picture stays
  }

  function removeMovingPicture() {
    if (movingPicture) {
      movingPicture.removeAttribute("src"); // Stops an unfinished download
      movingPicture = null;
    }
    if (picture.getAttribute("src") !== stillPicture) {
      picture.src = stillPicture;
    }
  }

  function giveUp(refused) {
    gaveUp = true;
    removePlayer();
    if (refused) {
      showMovingPicture();
    }
  }

  // Runs when the card comes near or goes away, and when the setting changes
  function update() {
    if (reducedMotion.matches) {
      removePlayer();
      removeMovingPicture();
      gaveUp = false; // Turning the setting off tries the video again
    } else if (near && !gaveUp) {
      if (!player) {
        player = makePlayer(frame, giveUp);
      }
      player.play();
    } else if (player) {
      player.pause();
    }
  }

  // Tells us when the card comes within 200px of the top or bottom of the window
  const watcher = new IntersectionObserver(function (changes) {
    near = changes[changes.length - 1].isIntersecting;
    update();
  }, { rootMargin: "200px 0px" });

  watcher.observe(frame);
  reducedMotion.addEventListener("change", update);
}

// Waits until the cards and round pictures exist. The second side of Home's circle has no
// data-video yet, so effects.js calls setUpCover for it later.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-video]").forEach(setUpCover);
});
