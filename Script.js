(function () {
  "use strict";

  var layer = document.getElementById("floatLayer");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  
  function itemCount() {
    var w = window.innerWidth;
    if (w < 560) return { seed: 6, green: 3, bun: 2 };
    if (w < 980) return { seed: 9, green: 4, bun: 3 };
    return { seed: 14, green: 6, bun: 4 };
  }

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  function makeItem(type, symbolId) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    el.classList.add("float-item", type);
    el.setAttribute("viewBox", "0 0 140 100");

    var use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    use.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#" + symbolId);
    el.appendChild(use);

    var top = rand(4, 92);
    var left = rand(2, 94);
    var scale = rand(0.6, 1.3);
    var duration = rand(9, 19);
    var delay = rand(-10, 0);

    el.style.top = top + "%";
    el.style.left = left + "%";
    el.style.transform = "scale(" + scale.toFixed(2) + ")";
    el.style.setProperty("--dx", rand(-30, 30).toFixed(0) + "px");
    el.style.setProperty("--dy", rand(-40, -10).toFixed(0) + "px");
    el.style.setProperty("--r0", rand(-20, 20).toFixed(0) + "deg");
    el.style.setProperty("--r1", rand(160, 200).toFixed(0) + "deg");
    el.style.setProperty("--r2", rand(340, 380).toFixed(0) + "deg");
    el.style.animationDuration = duration.toFixed(1) + "s";
    el.style.animationDelay = delay.toFixed(1) + "s";

    return el;
  }

  function populate() {
    layer.innerHTML = "";
    if (reduceMotion) return; 

    var counts = itemCount();
    var frag = document.createDocumentFragment();

    for (var i = 0; i < counts.seed; i++) frag.appendChild(makeItem("seed", "shape-seed"));
    for (var j = 0; j < counts.green; j++) frag.appendChild(makeItem("green", "shape-green"));
    for (var k = 0; k < counts.bun; k++) frag.appendChild(makeItem("bun", "shape-bun"));

    layer.appendChild(frag);
  }

  populate();

  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(populate, 250);
  });

  
  var toggle = document.getElementById("navToggle");
  var nav = document.querySelector(".navbar nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();