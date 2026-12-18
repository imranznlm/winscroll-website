/*
 * Reader controller for the WinScroll "Feel it" demo.
 *
 * With ?smooth=1 the page replaces the OS wheel behaviour with an inertial
 * glide. Without it, the page scrolls exactly as Windows ships it.
 *
 * The parent site can talk to us with:
 *   { type: "winscroll:config", decay, speed }
 *   { type: "winscroll:flick" }
 *   { type: "winscroll:reset" }
 *
 * We report back with { type: "winscroll:progress", value } where value is 0..1.
 */
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var smooth = params.get("smooth") === "1";
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (reduceMotion) smooth = false;

  var config = { decay: 0.84, speed: 1.2 };
  var position = window.scrollY || 0;
  var velocity = 0;
  var frameId = 0;

  function maxScroll() {
    return Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight,
    );
  }

  function clamp(value) {
    return Math.min(maxScroll(), Math.max(0, value));
  }

  function report() {
    var max = maxScroll();
    var value = max > 0 ? position / max : 0;
    window.parent.postMessage(
      { type: "winscroll:progress", value: value },
      "*",
    );
  }

  function tick() {
    frameId = 0;

    velocity *= config.decay;

    if (Math.abs(velocity) < 0.06) {
      velocity = 0;
      report();
      return;
    }

    var before = position;
    position = clamp(position + velocity);

    if (
      position === before &&
      (position <= 0 || position >= maxScroll())
    ) {
      velocity = 0;
    }

    window.scrollTo(0, position);
    report();
    schedule();
  }

  function schedule() {
    if (!frameId && smooth) {
      frameId = window.requestAnimationFrame(tick);
    }
  }

  function syncFromDom() {
    var live = window.scrollY || 0;
    if (Math.abs(live - position) > 2) {
      position = live;
    }
  }

  if (smooth) {
    window.addEventListener(
      "wheel",
      function (event) {
        event.preventDefault();
        syncFromDom();
        velocity += event.deltaY * config.speed * 0.42;
        velocity = Math.max(-96, Math.min(96, velocity));
        schedule();
      },
      { passive: false },
    );

    window.addEventListener(
      "scroll",
      function () {
        if (!frameId) {
          position = window.scrollY || 0;
          report();
        }
      },
      { passive: true },
    );
  } else {
    window.addEventListener(
      "scroll",
      function () {
        position = window.scrollY || 0;
        report();
      },
      { passive: true },
    );
  }

  function flick() {
    syncFromDom();

    if (!smooth) {
      var jump = Math.round(window.innerHeight * 0.82);
      window.scrollTo(0, clamp(window.scrollY + jump));
      position = window.scrollY || 0;
      report();
      return;
    }

    velocity = 118;
    schedule();
  }

  function reset() {
    velocity = 0;
    position = 0;
    window.scrollTo(0, 0);
    report();
  }

  window.addEventListener("message", function (event) {
    var data = event.data;

    if (!data || typeof data !== "object") return;

    if (data.type === "winscroll:config") {
      if (typeof data.decay === "number") {
        config.decay = Math.min(0.96, Math.max(0.4, data.decay));
      }
      if (typeof data.speed === "number") {
        config.speed = Math.min(3, Math.max(0.2, data.speed));
      }
      return;
    }

    if (data.type === "winscroll:flick") {
      flick();
      return;
    }

    if (data.type === "winscroll:reset") {
      reset();
    }
  });

  window.addEventListener("load", report);
  window.addEventListener("resize", report);
  report();
})();
