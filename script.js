/* Ivory Heart — invitation behaviour. All content comes from config.js */
(function () {
  "use strict";
  var C = window.INVITE || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, C); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

  /* ---------- guest name from the link ---------- */
  var params = new URLSearchParams(location.search);
  var guest = (params.get("to") || params.get("name") || params.get("guest") || C.defaultGuest || "").trim().slice(0, 80);
  var plural = /&|\band\b|family|families/i.test(guest);

  /* ---------- simple text bindings ---------- */
  $$("[data-text]").forEach(function (el) {
    var v = get(el.getAttribute("data-text"));
    if (v != null) el.textContent = v;
  });

  /* ---------- dates ---------- */
  var tz = C.timezone || "+05:30";
  var start = new Date(C.date + "T" + (C.time || "00:00") + ":00" + tz);
  var end = new Date(C.date + "T" + (C.endTime || C.time || "23:59") + ":00" + tz);
  var dateOnly = new Date(C.date + "T12:00:00Z");
  var fmt = function (o) { return dateOnly.toLocaleDateString("en-GB", Object.assign({ timeZone: "UTC" }, o)); };
  var weekday = fmt({ weekday: "long" });
  var longDate = fmt({ day: "numeric", month: "long", year: "numeric" });
  var parts = C.date.split("-");
  var clock = function (t) {
    if (!t) return "";
    var hm = t.split(":"), h = +hm[0], m = hm[1];
    return ((h % 12) || 12) + ":" + m + (h < 12 ? " AM" : " PM");
  };
  // shown in the scratch heart: "8:30 AM – 4:00 PM" when an end time is set
  var timeLabel = clock(C.time) + (C.endTime && C.showEndTime !== false ? " – " + clock(C.endTime) : "");

  var brideName = (C.bride && C.bride.name) || "";
  var groomName = (C.groom && C.groom.name) || "";
  document.title = brideName + " & " + groomName + " · Wedding Invitation";

  $("#eventsDate").textContent = weekday + ", " + longDate;
  $("#footDate").textContent = parts[2] + " . " + parts[1] + " . " + parts[0];
  $("#monoA").textContent = brideName.charAt(0).toUpperCase();
  $("#monoB").textContent = groomName.charAt(0).toUpperCase();
  $("#footNames").innerHTML = "<span>" + esc(brideName) + "</span> <span>&amp; " + esc(groomName) + "</span>";
  $("#navMono").innerHTML = esc(brideName.charAt(0).toUpperCase()) + "<em>&amp;</em>" + esc(groomName.charAt(0).toUpperCase());
  $(".book-initials").innerHTML = esc(brideName.charAt(0).toUpperCase()) + "<em>&amp;</em>" + esc(groomName.charAt(0).toUpperCase());

  var tel = function (p) { return "tel:" + String(p || "").replace(/[^\d+]/g, ""); };
  /* call buttons open a small box with the number, a Call button, WhatsApp and Copy */
  var callBox = document.createElement("div");
  callBox.className = "call-box"; callBox.hidden = true;
  callBox.innerHTML =
    '<div class="call-card" role="dialog" aria-modal="true" aria-labelledby="callWho">' +
      '<button type="button" class="call-x" aria-label="Close">&times;</button>' +
      '<p class="call-role"></p><h3 id="callWho" class="call-who"></h3>' +
      '<a class="call-num"></a>' +
      '<div class="call-acts">' +
        '<a class="call-act call-dial">Call</a>' +
        '<a class="call-act call-wa" target="_blank" rel="noopener">WhatsApp</a>' +
        '<button type="button" class="call-act call-copy">Copy</button>' +
      "</div></div>";
  document.body.appendChild(callBox);
  var closeCall = function () { callBox.classList.remove("show"); setTimeout(function () { callBox.hidden = true; }, 250); };
  callBox.addEventListener("click", function (e) { if (e.target === callBox || e.target.closest(".call-x")) closeCall(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !callBox.hidden) closeCall(); });
  $(".call-copy", callBox).addEventListener("click", function () {
    var b = this, num = $(".call-num", callBox).textContent;
    var ok = function () { b.textContent = "Copied ✓"; setTimeout(function () { b.textContent = "Copy"; }, 1600); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(num).then(ok, function () {});
    else { var t = document.createElement("textarea"); t.value = num; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); ok(); } catch (e) {} t.remove(); }
  });
  [["#callBride", C.bride, "Bride"], ["#callGroom", C.groom, "Groom"]].forEach(function (c) {
    var btn = $(c[0]), who = c[1];
    if (!who || !who.phone) { btn.hidden = true; return; }
    btn.href = tel(who.phone);                       // still works if scripts are blocked
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var digits = String(who.phone).replace(/\D/g, "");
      $(".call-role", callBox).textContent = "Call the " + c[2];
      $(".call-who", callBox).textContent = who.name || c[2];
      $(".call-num", callBox).textContent = who.phone;
      $(".call-num", callBox).href = $(".call-dial", callBox).href = tel(who.phone);
      $(".call-wa", callBox).href = "https://wa.me/" + digits;
      callBox.hidden = false;
      requestAnimationFrame(function () { callBox.classList.add("show"); $(".call-x", callBox).focus(); });
    });
  });

  /* ---------- greeting ---------- */
  $("#gateHint").textContent = C.openHint || "Tap the seal to open";
  $(".env-hint").textContent = (C.openHint || "Tap the seal to open").replace(/^Tap/i, "Click");
  $(".env-mono").innerHTML = esc(brideName.charAt(0).toUpperCase()) + "<em>&amp;</em>" + esc(groomName.charAt(0).toUpperCase());
  $(".env-names").innerHTML = esc(brideName) + "<em>&amp;</em>" + esc(groomName);
  $(".env-date").textContent = weekday + " · " + longDate;
  if (guest) {
    $(".env-guest").textContent = "Dear " + guest;
    $("#gateGuest").textContent = "Dear " + guest;
    $(".dear-name").textContent = "Dear " + guest + ",";
    $(".dear-invite").textContent = plural ? (C.inviteLinePlural || C.inviteLine) : C.inviteLine;
    $("#rsvpName").value = guest;
  } else {
    $(".dear-name").hidden = true;
    $(".dear-invite").textContent = C.inviteLine || "";
  }

  /* ---------- music ---------- */
  var audio = $("#music"), musicBtn = $("#musicBtn");
  if (C.music) {
    audio.src = C.music;
    musicBtn.hidden = false;
    musicBtn.addEventListener("click", function () {
      if (audio.paused) audio.play().catch(function () {}); else audio.pause();
    });
    audio.addEventListener("play", function () { musicBtn.classList.add("playing"); musicBtn.setAttribute("aria-label", "Pause music"); });
    audio.addEventListener("pause", function () { musicBtn.classList.remove("playing"); musicBtn.setAttribute("aria-label", "Play music"); });
  }

  /* ---------- opening gate ---------- */
  var gate = $("#gate"), film = $("#gateFilm"), hero = $("#hero"), heroFilm = $("#heroFilm");
  var gateState = "closed", timers = [];
  var envelopeView = window.matchMedia("(min-width: 900px) and (min-aspect-ratio: 1 / 1)");
  if (envelopeView.matches) film.preload = "none";
  document.body.classList.add("locked");

  function startHero() {
    hero.classList.add("in");
    var p = heroFilm.play(); if (p && p.catch) p.catch(function () {});
  }
  function leave(delay) {
    if (gateState === "leaving") return;
    var go = function () {
      if (gateState === "leaving") return;
      gateState = "leaving";
      gate.classList.add("is-leaving");
      document.body.classList.remove("locked");
      startHero();
      heartShower();
      autoScrollSoon();
      setTimeout(function () { gate.classList.add("is-gone"); }, reduceMotion ? 450 : 700);
    };
    delay ? timers.push(setTimeout(go, delay)) : go();
  }
  function openGate() {
    if (gateState !== "closed") return;
    gateState = "opening";
    gate.classList.remove("is-closed");
    if (C.music) {                      // music starts silent and fades in to 75% as the seal breaks
      audio.volume = 0;
      audio.play().then(function () {
        var v = 0, fade = setInterval(function () { v = Math.min(v + .05, .75); audio.volume = v; if (v >= .75) clearInterval(fade); }, 120);
      }).catch(function () {});
    }
    if (reduceMotion) return leave();
    if (envelopeView.matches) {           // desktop: CSS envelope instead of the video
      gate.classList.add("is-opening");
      timers.push(setTimeout(leave, 3400));
      return;
    }
    try { film.currentTime = 0; } catch (e) {}
    var p = film.play();
    if (p && p.catch) p.catch(function () { leave(); });
    timers.push(setTimeout(leave, 8000));
  }
  film.addEventListener("ended", function () { leave(); });
  film.addEventListener("timeupdate", function () { if (film.duration && film.currentTime >= film.duration - 0.3) leave(); });
  film.addEventListener("error", function () { if (gateState === "opening") leave(); });
  gate.addEventListener("click", openGate);
  gate.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGate(); } });
  if (params.has("skip")) { gateState = "opening"; leave(); }

  /* ---------- gentle auto-scroll after the invitation opens ----------
     Starts once the page has fully loaded, pauses while the guest touches or scrolls,
     carries on a few seconds after they stop, and ends at the bottom. */
  var asOn = false, asActive = false, asRaf = null, asResume = null, asDone = false;
  function asMax() { return document.documentElement.scrollHeight - ((window.visualViewport && window.visualViewport.height) || window.innerHeight); }
  function asBusy() { var cb = document.querySelector(".call-box"); return cb && !cb.hidden; }   // number popup open
  function startAutoScroll() {
    if (asActive || asDone || reduceMotion) return;
    clearTimeout(asResume);
    asActive = true;
    var t0 = null, last = null, acc = 0;
    asRaf = requestAnimationFrame(function step(now) {
      if (!asActive) return;
      if (asBusy()) { asActive = false; scheduleResume(2500); return; }
      var top = window.pageYOffset;
      if (top >= asMax() - 2) { asActive = false; asDone = true; return; }
      if (t0 === null) t0 = last = now;
      // measured in real time, so it is the same speed on 60 Hz and 120 Hz phones:
      // eases in over ~1.5 s, then about 42 px a second
      var dt = Math.min(now - last, 100) / 1000, ease = Math.min((now - t0) / 1500, 1);
      last = now;
      acc += 42 * ease * dt;
      if (acc >= 1) { var px = Math.floor(acc); window.scrollTo({ top: top + px, behavior: "instant" }); acc -= px; }
      asRaf = requestAnimationFrame(step);
    });
  }
  function pauseAutoScroll() { asActive = false; cancelAnimationFrame(asRaf); clearTimeout(asResume); }
  function scheduleResume(ms) {
    clearTimeout(asResume);
    if (asDone) return;
    asResume = setTimeout(function () { if (window.pageYOffset < asMax() - 2) startAutoScroll(); else asDone = true; }, ms);
  }
  function autoScrollSoon() {
    if (reduceMotion || params.has("skip")) return;
    var go = function () { if (asOn) return; asOn = true; scheduleResume(2600); };   // let the hero animate in first
    if (document.readyState === "complete") go();
    else { window.addEventListener("load", go, { once: true }); setTimeout(go, 6000); }  // don't wait forever on a slow connection
  }
  ["wheel", "mousedown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () { if (asOn && !asDone) { pauseAutoScroll(); scheduleResume(3000); } }, { passive: true });
  });
  window.addEventListener("touchstart", function () { if (asOn && !asDone) pauseAutoScroll(); }, { passive: true });
  window.addEventListener("touchend", function () { if (asOn && !asDone) scheduleResume(2000); }, { passive: true });

  /* ---------- hearts ---------- */
  var HEART = '<svg viewBox="0 0 100 90" aria-hidden="true"><path d="M50 88C22 70 2 52 2 30C2 14 14 3 29 3C39 3 46 9 50 17C54 9 61 3 71 3C86 3 98 14 98 30C98 52 78 70 50 88Z"/></svg>';
  var HEART_COLORS = ["#C8414F", "#D9606C", "#E48A93", "#B8323F", "#C9A45C", "#EBB3B9"];
  // a one-time shower of hearts the moment the invitation opens
  function heartShower() {
    if (reduceMotion || params.has("skip")) return;   // ?skip is the editing shortcut: no shower
    var box = document.createElement("div");
    box.className = "heart-shower"; box.setAttribute("aria-hidden", "true");
    var n = window.innerWidth >= 900 ? 46 : 30, html = "";
    for (var i = 0; i < n; i++) {
      var size = 12 + Math.random() * 20, dur = 4.2 + Math.random() * 3.2, delay = Math.random() * 1.6;
      var sway = 2.4 + Math.random() * 2, col = HEART_COLORS[i % HEART_COLORS.length];
      html += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-duration:' + dur.toFixed(2) + 's;animation-delay:' + delay.toFixed(2) + 's">' +
        '<span style="width:' + size.toFixed(0) + 'px;height:' + size.toFixed(0) + 'px;color:' + col + ';animation-duration:' + sway.toFixed(2) + 's;animation-delay:' + delay.toFixed(2) + 's">' + HEART + "</span></span>";
    }
    box.innerHTML = html;
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 9500);
  }

  /* ---------- falling hearts (gentle, continuous) ---------- */
  if (!reduceMotion) {
    var petals = [
      ["4%", 13, 15, 4.5, 0, .5, "#F6F1E6"], ["12%", 9, 19, 5.5, 4, .4, "#F2EBDF"], ["22%", 16, 13, 4, 7, .45, "#FBF4EA"],
      ["31%", 8, 21, 6, 2, .35, "#EFE7DA"], ["40%", 12, 16, 5, 9, .5, "#F6F1E6"], ["49%", 10, 18, 4.5, 5, .4, "#F2EBDF"],
      ["58%", 15, 14, 4, 11, .45, "#FBF4EA"], ["66%", 9, 20, 6, 1, .35, "#EFE7DA"], ["74%", 13, 16, 5, 8, .5, "#F6F1E6"],
      ["82%", 8, 22, 5.5, 3, .35, "#F2EBDF"], ["90%", 14, 15, 4, 6, .45, "#FBF4EA"], ["96%", 10, 18, 5, 10, .4, "#EFE7DA"]
    ];
    $("#petals").innerHTML = petals.map(function (p) {
      return '<span style="left:' + p[0] + ';animation:petalFall ' + p[2] + 's linear ' + p[4] + 's infinite">' +
        '<span style="width:' + p[1] + 'px;height:' + p[1] + 'px;opacity:' + p[5] + ';color:' + HEART_COLORS[petals.indexOf(p) % HEART_COLORS.length] +
        ';animation:petalSway ' + p[3] + 's ease-in-out ' + p[4] + 's infinite alternate">' + HEART + '</span></span>';
    }).join("");
  }

  /* ---------- countdown ---------- */
  var cdEls = {}; $$("[data-cd]").forEach(function (el) { cdEls[el.getAttribute("data-cd")] = el; });
  function tick() {
    var diff = start - Date.now();
    if (diff <= 0) {
      $("#countdown").parentNode.hidden = true;
      $("#countdownWrap").classList.add("past");
      return false;
    }
    var s = Math.floor(diff / 1000);
    var v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
    for (var k in v) cdEls[k].textContent = String(v[k]).padStart(2, "0");
    return true;
  }
  if (tick()) { var cdTimer = setInterval(function () { if (!tick()) clearInterval(cdTimer); }, 1000); }

  /* ---------- scratch-to-reveal heart ---------- */
  (function heartScratch() {
    var heart = $("#heart"), box = $(".heart-scratch", heart), canvas = $(".heart-foil", heart);
    var HEART = "M50 88C22 70 2 52 2 30C2 14 14 3 29 3C39 3 46 9 50 17C54 9 61 3 71 3C86 3 98 14 98 30C98 52 78 70 50 88Z";
    $(".hd-weekday", heart).textContent = weekday;
    $(".hd-date", heart).textContent = longDate;
    $(".hd-time", heart).textContent = timeLabel;
    var key = "ivory-heart-date-" + C.date + "-" + brideName + groomName;
    var done = false, drawing = false, touched = false, last = null, tile = null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var ctx = canvas.getContext && canvas.getContext("2d", { willReadFrequently: true });

    function reveal() {
      if (done) return;
      done = true;
      heart.classList.add("done");
      try { localStorage.setItem(key, "1"); } catch (e) {}
    }
    try { if (localStorage.getItem(key) === "1") return reveal(); } catch (e) {}
    $("#revealBtn").addEventListener("click", reveal);
    if (!ctx) return reveal();

    function paint(w, h) {
      var n = w / 300;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1; ctx.fillStyle = "#EFE6D3"; ctx.fillRect(0, 0, w, h);
      if (tile) {
        var pat = ctx.createPattern(tile, "repeat");
        if (pat && pat.setTransform) { var sc = 950 * dpr / tile.naturalWidth; pat.setTransform(new DOMMatrix().scale(sc, sc)); }
        if (pat) { ctx.fillStyle = pat; ctx.fillRect(0, 0, w, h); }
      }
      ctx.globalAlpha = tile ? .82 : 1;
      var g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, "#D9C59A"); g.addColorStop(.45, "#F1E6CC"); g.addColorStop(.7, "#E2D0A6"); g.addColorStop(1, "#CDB585");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1;
      var sh = ctx.createLinearGradient(.1 * w, 0, .8 * w, h);
      sh.addColorStop(.3, "rgba(255,255,255,0)"); sh.addColorStop(.5, "rgba(255,255,255,.55)"); sh.addColorStop(.68, "rgba(255,255,255,0)");
      ctx.fillStyle = sh; ctx.fillRect(0, 0, w, h);
      var seed = 0x1354c2b, rnd = function () { return (seed = (1664525 * seed + 0x3c6ef35f) >>> 0) / 0x100000000; };
      var count = Math.round(w * h / (380 * n * n));
      for (var i = 0; i < count; i++) {
        ctx.globalAlpha = .18 + .5 * rnd(); ctx.fillStyle = rnd() > .5 ? "#ffffff" : "#FFF6DE";
        ctx.beginPath(); ctx.arc(rnd() * w, rnd() * h, (.3 + .8 * rnd()) * n, 0, 2 * Math.PI); ctx.fill();
      }
      ctx.globalAlpha = 1;
      var font = getComputedStyle(box).fontFamily || "Georgia, serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "#5A4630";
      ctx.font = "italic 500 " + Math.round(25 * n) + "px " + font;
      ctx.fillText(C.scratchTitle || "Scratch here", w / 2, .36 * h);
      var words = String(C.scratchLine || "").trim().toUpperCase().split(/\s+/).filter(Boolean);
      var half = Math.ceil(words.length / 2);
      var spaced = function (a) { return a.map(function (x) { return x.split("").join(" "); }).join("   "); };
      ctx.font = "600 " + Math.round(10 * n) + "px " + font;
      if (words.length) ctx.fillText(spaced(words.slice(0, half)), w / 2, .52 * h);
      if (words.length > half) ctx.fillText(spaced(words.slice(half)), w / 2, .61 * h);
    }
    function size(force) {
      var r = box.getBoundingClientRect(), w = Math.round(r.width * dpr), h = Math.round(r.height * dpr);
      if (w && h && (force || w !== canvas.width || h !== canvas.height)) {
        canvas.width = w; canvas.height = h; paint(w, h); heart.classList.add("ready");
      }
    }
    size(true);
    var img = new Image();
    img.onload = function () { tile = img; if (!touched && !done) size(true); };
    img.src = "assets/paper-linen-tile.webp";
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!touched && !done) size(true); });
    window.addEventListener("resize", function () { if (!done) size(false); });

    function scratch(x, y) {
      var r = canvas.getBoundingClientRect(), k = canvas.width / r.width;
      var px = (x - r.left) * k, py = (y - r.top) * (canvas.height / r.height);
      var from = last || { x: px, y: py };
      ctx.globalCompositeOperation = "destination-out";
      ctx.strokeStyle = "#000"; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 48 * k;
      ctx.beginPath(); ctx.moveTo(from.x, from.y); ctx.lineTo(px + .01, py); ctx.stroke();
      last = { x: px, y: py };
    }
    function cleared() {
      var w = canvas.width, h = canvas.height, data = ctx.getImageData(0, 0, w, h).data, path = null;
      try { path = new Path2D(); path.addPath(new Path2D(HEART), new DOMMatrix().scale(w / 100, h / 90)); } catch (e) { path = null; }
      var gone = 0, total = 0, step = Math.max(4, Math.round(w / 90));
      for (var y = step / 2; y < h; y += step) for (var x = step / 2; x < w; x += step) {
        if (!path || ctx.isPointInPath(path, x, y)) { total++; if (data[((y | 0) * w + (x | 0)) * 4 + 3] < 40) gone++; }
      }
      return total ? gone / total : 0;
    }
    function up() {
      if (!drawing) return;
      drawing = false; last = null;
      if (cleared() >= .55) reveal();
    }
    canvas.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drawing = true; touched = true; last = null;
      canvas.setPointerCapture(e.pointerId);
      scratch(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", function (e) { if (drawing) scratch(e.clientX, e.clientY); });
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
  })();

  /* ---------- story book ---------- */
  (function storyBook() {
    var items = (C.story && C.story.items) || [];
    var pages = items.length ? items.map(function (it) {
      return (it.year ? '<span class="book-year">' + esc(it.year) + "</span>" : "") +
        '<span class="diamond-rule"><i></i><b></b><i></i></span>' +
        (it.title ? '<h4 class="book-ptitle">' + esc(it.title) + "</h4>" : "") +
        (it.text ? '<p class="book-ptext">' + esc(it.text) + "</p>" : "");
    }) : ['<p style="font-style:italic;color:#837769">Our story is still being written.</p>'];

    var book = $("#book"), boxEl = $("#bookBox"), cover = $("#bookCover"), nav = $("#bookNav");
    var opened = false, ready = false, idx = 0, turning = false, downX = null, last = pages.length - 1;
    var hintHTML = nav.innerHTML;          // "Tap the book to open", shown again when the book is closed

    function pageEl(i, cls) {
      var d = document.createElement("div");
      d.className = "book-page" + (cls ? " " + cls : "");
      d.innerHTML = '<div class="book-in">' + pages[i] + '</div><span class="book-no">' + (i + 1) + " / " + pages.length + "</span>";
      return d;
    }
    var list = $("#storyList");
    list.innerHTML = items.map(function (it, i) {
      return '<li><button type="button" data-page="' + i + '"><span class="sl-year">' + esc(it.year || "") + '</span><span class="sl-body"><b>' +
        esc(it.title || "") + "</b><small>" + esc(it.text || "") + "</small></span></button></li>";
    }).join("");
    list.addEventListener("click", function (e) {
      var b = e.target.closest("[data-page]"); if (!b) return;
      var i = +b.getAttribute("data-page");
      if (!opened) { idx = i; openBook(); return; }
      if (!ready || turning || i === idx) return;
      if (Math.abs(i - idx) === 1) return turn(i > idx ? "next" : "prev");
      idx = i; showStatic(); renderNav();
    });
    function syncList() { $$("button", list).forEach(function (b, i) { b.classList.toggle("on", opened && i === idx); }); }
    function renderNav() {
      syncList();
      nav.innerHTML = '<button type="button" class="round-btn" data-dir="prev" aria-label="' + (idx <= 0 ? "Back to the cover" : "Previous page") + '"' +
        '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>' +
        '<span class="dots">' + pages.map(function (_, i) { return '<span class="' + (i === idx ? "on" : "") + '"></span>'; }).join("") + "</span>" +
        '<button type="button" class="round-btn" data-dir="next" aria-label="Next page"' + (idx >= last ? " disabled" : "") +
        '><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>';
    }
    function showStatic() {
      $$(".book-page", boxEl).forEach(function (p) { p.remove(); });
      var p = pageEl(idx); p.setAttribute("aria-live", "polite");
      boxEl.insertBefore(p, boxEl.firstChild);
    }
    function turn(dir) {
      if (!ready || turning) return;
      if (dir === "next" && idx >= last) return;
      if (dir === "prev" && idx <= 0) return closeBook();   // back from the first page closes the book
      var target = dir === "next" ? idx + 1 : idx - 1;
      if (reduceMotion) { idx = target; showStatic(); renderNav(); return; }
      turning = true;
      $$(".book-page", boxEl).forEach(function (p) { p.remove(); });
      // underneath: the page being revealed (next) or the current page (prev)
      boxEl.insertBefore(pageEl(dir === "next" ? target : idx), boxEl.firstChild);
      var flip = pageEl(dir === "next" ? idx : target, dir === "next" ? "turn-next" : "turn-prev");
      boxEl.appendChild(flip);
      $$("button", nav).forEach(function (b) { b.disabled = true; });
      var finish = function () {
        if (!turning) return;
        turning = false; idx = target; showStatic(); renderNav();
      };
      flip.addEventListener("animationend", finish);
      setTimeout(finish, 950);
    }
    function openBook() {
      if (opened) return;
      opened = true;
      book.classList.add("open");
      showStatic(); syncList();
      setTimeout(function () { ready = true; cover.style.visibility = "hidden"; renderNav(); }, reduceMotion ? 0 : 1250);
    }
    function closeBook() {
      if (!opened || !ready) return;
      ready = false;
      cover.style.visibility = "";
      book.classList.remove("open");
      book.classList.add("closing");
      nav.innerHTML = hintHTML;
      setTimeout(function () {
        book.classList.remove("closing");
        $$(".book-page", boxEl).forEach(function (p) { p.remove(); });
        opened = false; idx = 0; syncList();
      }, reduceMotion ? 0 : 1150);
    }
    cover.addEventListener("click", openBook);
    cover.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBook(); } });
    nav.addEventListener("click", function (e) { var b = e.target.closest("button[data-dir]"); if (b) turn(b.getAttribute("data-dir")); });
    boxEl.addEventListener("pointerdown", function (e) { downX = e.clientX; });
    boxEl.addEventListener("pointerup", function (e) {
      if (!ready) return;
      var dx = downX === null ? 0 : e.clientX - downX; downX = null;
      if (Math.abs(dx) > 40) return turn(dx < 0 ? "next" : "prev");
      var r = boxEl.getBoundingClientRect();
      turn(e.clientX - r.left > r.width / 2 ? "next" : "prev");
    });
  })();

  /* ---------- events ---------- */
  var ICONS = {
    church: '<path d="M12 1.8v3.4M10.4 3.3h3.2"/><path d="M12 5.2l-3.2 3.3V12h6.4V8.5L12 5.2z"/><path d="M4 22V14.6L8.8 12M20 22V14.6L15.2 12"/><path d="M2.8 22h18.4"/><path d="M10.3 22v-3.4a1.7 1.7 0 0 1 3.4 0V22"/><path d="M6.6 17.2v1.6M17.4 17.2v1.6"/>',
    rings: '<circle cx="9" cy="13" r="6.2"/><circle cx="15" cy="13" r="6.2"/>',
    dinner: '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
    poruwa: '<path d="M3 21h18M5 21v-6h14v6"/><path d="M4 15h16M7 15V9M17 15V9"/><path d="M5 9l7-6 7 6z"/>',
    music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    pen: '<path d="M15.5 4.5l4 4L9 19l-5 1 1-5z"/><path d="M13.5 6.5l4 4"/><path d="M4 22h16"/>',
    car: '<path d="M3 16.5V13l2.2-4.6A2 2 0 0 1 7 7.3h10a2 2 0 0 1 1.8 1.1L21 13v3.5a1 1 0 0 1-1 1h-1"/><path d="M5 17.5H4a1 1 0 0 1-1-1"/><path d="M3.5 13h17"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="16.5" cy="17.5" r="1.8"/><path d="M9.3 17.5h5.4"/><path d="M12 2.6c-.6-.9-2.2-.6-2.2.7 0 1.1 2.2 2.3 2.2 2.3s2.2-1.2 2.2-2.3c0-1.3-1.6-1.6-2.2-.7z"/>'
  };
  $("#eventList").innerHTML = (C.events || []).map(function (ev, i) {
    var icon = '<span class="ev-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[ev.icon] || ICONS.rings) + "</svg></span>";
    var text = function (side) {
      return '<div class="ev-text ' + side + '"><h3>' + esc(ev.title) + '</h3><span class="rule"></span>' +
        (ev.place ? '<p class="ev-place">' + esc(ev.place) + "</p>" : "") + (ev.note ? '<p class="ev-note">' + esc(ev.note) + "</p>" : "") + "</div>";
    };
    var time = function (side) { return '<div class="' + side + '"><span class="ev-time">' + esc(ev.time) + "</span></div>"; };
    return i % 2 === 0
      ? '<li class="ev l">' + text("ev-side-r") + icon + time("") + "</li>"
      : '<li class="ev rr">' + time("ev-side-r") + icon + text("") + "</li>";
  }).join("");

  /* ---------- add to calendar ---------- */
  (function calendar() {
    var title = brideName + " & " + groomName + " · Wedding";
    var place = (C.venue && (C.venue.name + ", " + C.venue.address)) || "";
    var details = (C.events || []).map(function (e) { return e.time + "  " + e.title + (e.place ? " — " + e.place : ""); }).join("\n");
    var z = function (d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); };
    $("#calGoogle").href = "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(title) +
      "&dates=" + z(start) + "/" + z(end) + "&details=" + encodeURIComponent(details) + "&location=" + encodeURIComponent(place);
    $("#calIcs").addEventListener("click", function (e) {
      e.preventDefault();
      var icsEsc = function (s) { return String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n"); };
      var ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ivory Heart//Invitation//EN", "BEGIN:VEVENT",
        "UID:" + z(start) + "-" + encodeURIComponent(brideName + groomName) + "@invitation",
        "DTSTAMP:" + z(new Date()), "DTSTART:" + z(start), "DTEND:" + z(end),
        "SUMMARY:" + icsEsc(title), "LOCATION:" + icsEsc(place), "DESCRIPTION:" + icsEsc(details),
        "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
      a.download = "wedding.ics"; document.body.appendChild(a); a.click(); a.remove();
    });
    var btn = $("#calBtn"), menu = $("#calMenu");
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open)); menu.hidden = open;
    });
  })();

  /* ---------- dress code ---------- */
  if (!C.dresscode || !String(C.dresscode.value || "").trim()) $("#dresscode").hidden = true;
  else $("#swatches").innerHTML = (C.dresscode.colors || []).map(function (c) {
    return '<li><span role="img" aria-label="' + esc(c) + '" style="background:' + esc(c) + '"></span></li>';
  }).join("");

  /* ---------- gallery ---------- */
  (function gallery() {
    var imgs = C.gallery || [];
    if (!imgs.length) { $("#gallery").hidden = true; $$('[data-needs="gallery"]').forEach(function (a) { a.hidden = true; }); return; }
    var track = $("#galTrack"), dots = $("#galDots"), now = $("#galNow"), cur = 0;
    var pad = function (n) { return String(n).padStart(2, "0"); };
    $("#galAll").textContent = pad(imgs.length);
    track.innerHTML = imgs.map(function (src, i) {
      return '<div class="gal-slide' + (i === 0 ? " on" : "") + '" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " of " + imgs.length +
        '"><div class="gal-mat"><div class="gal-photo"><img src="' + esc(src) + '" alt="" loading="' + (i < 2 ? "eager" : "lazy") + '" decoding="async" draggable="false"></div></div></div>';
    }).join("");
    dots.innerHTML = imgs.map(function (_, i) { return '<span class="' + (i === 0 ? "on" : "") + '"></span>'; }).join("");
    var slides = $$(".gal-slide", track), dotEls = $$("span", dots);
    function setActive(i) {
      if (i === cur) return;
      cur = i;
      slides.forEach(function (s, k) { s.classList.toggle("on", k === i); });
      dotEls.forEach(function (d, k) { d.classList.toggle("on", k === i); });
      now.textContent = pad(i + 1);
    }
    function go(i) {
      var s = slides[i];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
      setActive(i);
    }
    var raf = 0;
    track.addEventListener("scroll", function () {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(function () {
        var mid = track.scrollLeft + track.clientWidth / 2, best = 0, bd = Infinity;
        slides.forEach(function (s, k) { var d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid); if (d < bd) { bd = d; best = k; } });
        setActive(best);
      });
    }, { passive: true });
    slides.forEach(function (s, k) { s.addEventListener("click", function () { if (k !== cur) go(k); }); });
    $("#galPrev").addEventListener("click", function () { go((cur - 1 + imgs.length) % imgs.length); });
    $("#galNext").addEventListener("click", function () { go((cur + 1) % imgs.length); });
    // on wide screens start on the 2nd photo so both sides of the row are filled
    if (window.innerWidth >= 768 && imgs.length >= 3) requestAnimationFrame(function () {
      var s = slides[1]; track.scrollLeft = s.offsetLeft - (track.clientWidth - s.offsetWidth) / 2; setActive(1);
    });
  })();

  /* ---------- venue ---------- */
  var q = encodeURIComponent((C.venue && (C.venue.mapQuery || C.venue.name)) || "");
  $("#mapFrame").src = "https://maps.google.com/maps?q=" + q + "&z=15&output=embed";
  $("#mapLink").href = (C.venue && C.venue.mapUrl) || ("https://www.google.com/maps/search/?api=1&query=" + q);

  /* ---------- RSVP: email (formsubmit.co) or WhatsApp ---------- */
  (function rsvp() {
    if (C.rsvp && C.rsvp.show === false) {
      $("#rsvp").hidden = true;
      $$('a[href="#rsvp"]').forEach(function (a) { a.hidden = true; });
      return;
    }
    var R = C.rsvp || {}, max = R.maxGuests || 6, count = 1, attend = null;
    var form = $("#rsvpForm"), err = $("#rsvpError"), gField = $("#guestField");
    var minus = $("#gMinus"), plus = $("#gPlus"), out = $("#gCount");
    function upd() { out.textContent = count; minus.disabled = count <= 1; plus.disabled = count >= max; }
    minus.addEventListener("click", function () { if (count > 1) { count--; upd(); } });
    plus.addEventListener("click", function () { if (count < max) { count++; upd(); } });
    upd();
    $$("[data-attend]").forEach(function (b) {
      b.addEventListener("click", function () {
        attend = b.getAttribute("data-attend");
        $$("[data-attend]").forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        gField.hidden = attend === "no"; err.textContent = "";
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = $("#rsvpName").value.trim(), note = $("#rsvpNote").value.trim();
      if (!name) { err.textContent = "Please enter your name."; $("#rsvpName").focus(); return; }
      if (!attend) { err.textContent = "Please let us know if you can attend."; return; }
      err.textContent = "";
      var email = String(R.email || "").trim(), wa = String(R.whatsapp || "").replace(/\D/g, "");
      var thanks = attend === "yes" ? "We can't wait to celebrate with you." : "You will be missed, and we thank you for letting us know.";
      function done(text) { $("#rsvpDoneText").textContent = text; form.hidden = true; $("#rsvpDone").hidden = false; }

      if (email) {
        // ---- send by email (formsubmit.co) ----
        var btn = form.querySelector("button[type=submit]"), label = btn.innerHTML;
        btn.disabled = true; btn.textContent = "Sending…";
        var data = {
          _subject: "RSVP: " + name + (attend === "yes" ? " — attending (" + count + ")" : " — declined"),
          _template: "table",
          _captcha: "false",
          "Name": name,
          "Attending": attend === "yes" ? "Yes, joyfully accepts" : "No, regretfully declines",
          "Guests": attend === "yes" ? String(count) : "0",
          "Message": note || "-",
          "Invitation link name": guest || "-"
        };
        fetch("https://formsubmit.co/ajax/" + encodeURIComponent(email), {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(data)
        }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
          .then(function (res) {
            if (!res.ok || String(res.j.success) === "false") throw new Error(res.j.message || "failed");
            done(thanks + " Your reply has been sent.");
          })
          .catch(function () {
            err.textContent = "Sorry, your reply could not be sent. Please check your internet connection and try again.";
          })
          .then(function () { btn.disabled = false; btn.innerHTML = label; });
        return;
      }

      if (wa) {
        // ---- fallback: WhatsApp ----
        var lines = ["RSVP — " + brideName + " & " + groomName + "'s wedding", "", "Name: " + name,
          attend === "yes" ? "Attending: Yes, joyfully accepts" : "Attending: Regretfully declines"];
        if (attend === "yes") lines.push("Guests: " + count);
        if (note) lines.push("Message: " + note);
        var url = "https://wa.me/" + wa + "?text=" + encodeURIComponent(lines.join("\n"));
        var win = window.open(url, "_blank");
        if (win) { try { win.opener = null; } catch (x) {} } else { location.href = url; }
        return done(thanks + " Please press send in WhatsApp to deliver your reply.");
      }

      err.textContent = "RSVP is not set up yet. Please contact the couple directly.";
    });
    $("#rsvpAgain").addEventListener("click", function () { form.hidden = false; $("#rsvpDone").hidden = true; });
  })();

  /* ---------- reveal on scroll ---------- */
  var targets = $$(".reveal, .ev");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); } });
    }, { threshold: 0.25 });
    targets.forEach(function (t) { io.observe(t); });
  } else targets.forEach(function (t) { t.classList.add("seen"); });

  /* ---------- active nav link ---------- */
  var links = $$(".topnav nav a");
  if ("IntersectionObserver" in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id === "dresscode" ? "events" : en.target.id;
        links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    ["hero", "story", "events", "dresscode", "rsvp", "gallery", "venue"].forEach(function (id) { var el = document.getElementById(id); if (el) navIo.observe(el); });
  }
})();
