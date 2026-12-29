/* The whole website: words and pictures come from content.js and images.js,
   this file lays them out and moves them. */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO, IMAGES = window.IMAGES;
  var PERSON = DATA.person;
  var FAMILIES = [DATA.projects, DATA.experience, DATA.education, DATA.activities];
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches, EASE = 'cubic-bezier(.2,.8,.2,1)';

  function list(x) { return x == null ? [] : Array.isArray(x) ? x : [x]; }

  /* Keeps a number with its unit, so "100 W" and "5 ft 9" never split over two lines. */
  function glue(text) {
    return text.replace(/(\d) (?=(?:W|g|mm|ft|m³|hours?|minutes?|seconds?|columns|days)\b)/g, '$1\u00a0').replace(/\bft (?=\d)/g, 'ft\u00a0');
  }

  /* Gathers a record's figures, clips and photographs into one set for the viewer.
     Photographs outside the projects carry no caption and no description. */
  FAMILIES.forEach(function (family) {
    family.forEach(function (entry) {
      entry.media = list(entry.figures).concat(list(entry.clips), list(entry.photos).map(function (p) {
        return typeof p === 'string' ? { src: p } : p;
      }));
    });
  });

  /* --------------------------------------------------------------- DOM */

  function el(tag, props) {
    var node = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'style') node.style.cssText = v;
      else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      list(arguments[i]).forEach(function (child) {
        if (child == null || child === false) return;
        node.append(child);
      });
    }
    return node;
  }

  /* Short hyphenated words such as Anti-Roll stay whole in headings. */
  function heading(tag, text) {
    return el(tag, {}, text.split(/( )/).map(function (word) {
      return word.indexOf('-') > 0 && word.length < 12 ? el('span', { class: 'value', text: word }) : word;
    }));
  }

  /* content.js marks values as [[62%]]. They are kept on one line. */
  function rich(text) {
    var out = document.createDocumentFragment();
    String(text).split(/\[\[|\]\]/).forEach(function (bit, i) {
      if (!bit) return;
      out.append(i % 2 && bit.length < 22 ? el('span', { class: 'value', text: bit }) : bit);
    });
    return out;
  }

  var ICONS = {
    close: 'M4 4l12 12M16 4L4 16', prev: 'M12 4l-6 6 6 6', next: 'M8 4l6 6-6 6',
    play: 'M7 4.5v11l9-5.5z'
  };
  function icon(name) {
    var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    s.setAttribute('viewBox', '0 0 20 20'); s.setAttribute('class', 'icon icon-' + name); s.setAttribute('aria-hidden', 'true');
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', ICONS[name]); s.append(p);
    return s;
  }

  /* --------------------------------------------------------- pictures

     A page is never blank, because each picture is drawn in steps: a blurred
     miniature that came with images.js, the small file, then the file that
     suits its size on the screen. The nearest pictures go first. When nothing
     is waiting, the small files of the pages around are fetched as well, so a
     page shows all its pictures the moment it opens. */

  /* width, height, miniature, largest size, white background, full-size file type */
  function info(name) { return IMAGES[name] || [4, 3, '', 's', 0]; }
  function still(item) { return item.poster || item.src; }
  function ratio(name) { return info(name)[0] / info(name)[1]; }
  function file(name, size) {
    return 'assets/img/' + size + '/' + name + '.' + (size === 'full' ? info(name)[5] : 'webp');
  }

  /* A connection can die without telling the browser, which then waits ten
     seconds or more before it opens another. So a request with no answer is
     sent two other ways at once: without cookies, because browsers keep a
     separate connection for those, and to GitHub's own copy of the same file.
     The way that answers first is then used first for a while. */
  var COPY = 'https://raw.githubusercontent.com/muhdIbrahim24/muhdibrahim24.github.io/main/';
  var works = 0, stuck = 0, heard = 0, used = 0;
  function ask(url, options) {
    return new Promise(function (done, fail) {
      var ways = [[url, 'same-origin'], [url, 'omit'], [COPY + url, 'omit']], tries = [], lost = 0, won;
      var start = performance.now() < stuck ? works : 0, timer = setTimeout(others, 1500);
      function others() {
        clearTimeout(timer);
        ways.forEach(function (way, n) { if (!tries[n]) send(n); });
      }
      function send(n) {
        var stop = tries[n] = new AbortController();
        fetch(ways[n][0], Object.assign({ credentials: ways[n][1], signal: stop.signal }, options)).then(function (reply) {
          if (!reply.ok || won) throw reply;
          won = stop;
          heard = performance.now();
          if (n !== start) { works = n; stuck = heard + 12000; }
          clearTimeout(timer);
          tries.forEach(function (other) { if (other !== stop) other.abort(); });
          return reply.blob();
        }).then(done, function () {
          if (won === stop) return fail();
          if (won) return;
          if (++lost === ways.length) fail(); else others();
        });
      }
      send(start);
    });
  }

  /* While someone is reading, a tiny request now and then keeps the connection
     awake, and finds out early if it has died. */
  function awake() {
    var now = performance.now();
    if (document.hidden || now - heard < 8000) return;
    heard = now;
    ask('robots.txt', { method: 'HEAD', cache: 'no-store' }).catch(function () {});
  }
  setInterval(function () { if (performance.now() - used < 180000) awake(); }, 4000);
  ['pointermove', 'pointerdown', 'wheel', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () { used = performance.now(); awake(); }, { passive: true, capture: true });
  });
  document.addEventListener('visibilitychange', awake);

  /* Fetched files are kept, so going back to a page never waits for the network. */
  var SIZES = ['s', 'm', 'l', 'full'], LIMITS = [480, 1100, 2000];
  var kept = {}, best = {};
  function bring(name, size, urgent) {
    var url = file(name, size);
    if (!kept[url]) {
      kept[url] = (location.protocol === 'file:' ? Promise.resolve(url) : ask(url, { priority: urgent ? 'high' : 'low' }).then(URL.createObjectURL)).then(function (src) {
        /* The loaded picture is held on to, so the next one drawn from it is there at once. */
        var rank = SIZES.indexOf(size) + 1, held = new Image();
        return new Promise(function (done) {
          held.onload = held.onerror = function () {
            if (!best[name] || best[name].rank < rank) best[name] = { rank: rank, src: src, held: held };
            done(src);
          };
          held.src = src;
        });
      });
      kept[url].catch(function () { delete kept[url]; });
    }
    return kept[url];
  }

  var live = [], front = null, small = 0, large = 0, quiet = 0, due = 0;
  function put(p, rank, src) {
    if (rank <= p.rank) return;
    p.rank = rank;
    p.img.src = src;
  }

  /* options: root (the scroller it sits in), full (show the full-size file) */
  function picture(name, options) {
    var m = info(name);
    var img = el('img', { class: 'pic', alt: options.alt || '', decoding: 'sync', draggable: 'false', width: m[0], height: m[1] });
    var p = { img: img, name: name, root: options.root, full: options.full && !!m[5], rank: 0, bad: {} };
    img.src = 'data:image/webp;base64,' + m[2];
    if (best[name]) put(p, best[name].rank, best[name].src);
    live.push(p);
    nudge();
    return img;
  }

  /* The smallest file with enough pixels for the way the picture is drawn. */
  function enough(p) {
    var m = info(p.name), top = SIZES.indexOf(m[3]), img = p.img, r = m[0] / m[1];
    if (p.full) return 3;
    var cover = getComputedStyle(img).objectFit === 'cover';
    var wide = Math[cover ? 'max' : 'min'](img.offsetWidth, img.offsetHeight * r) * Math.min(2, devicePixelRatio);
    for (var i = 0; i < top; i++) if (m[0] * Math.min(1, LIMITS[i] / Math.max(m[0], m[1])) >= wide * 0.92) return i;
    return top;
  }

  /* Never in the middle of a movement for longer than it takes to see what is near. */
  var moved = 0;
  function nudge() { if (!due) due = setTimeout(serve, performance.now() - moved < 150 ? 120 : 20); }
  function moving() { moved = performance.now(); nudge(); }
  function serve() {
    due = 0;
    live = live.filter(function (p) { return p.img.isConnected; });
    live.forEach(function (p) {
      var box = p.img.getBoundingClientRect();
      p.far = Math.max((box.left - innerWidth) / innerWidth, -box.right / innerWidth, (box.top - innerHeight) / innerHeight, -box.bottom / innerHeight);
      p.far = p.far < 0 ? 0 : p.far + 0.01;
      if (p.root !== front) p.far += 100;
    });
    live.sort(function (a, b) { return a.far - b.far; });
    live.forEach(function (p) {
      if (p.busy) return;
      if (!p.rank && small < 12) load(p, 0);
      else if (p.rank && p.far < (p.full ? 1 : 1.5) && (large < 4 || p.full && !p.far)) {
        var size = enough(p);
        while (size >= p.rank && p.bad[size] > 1) size--;
        if (size >= p.rank) load(p, size);
      }
    });
    if (small || large) return;
    if (performance.now() - moved < 500) setTimeout(nudge, 500); else ahead();
  }

  function load(p, size) {
    /* A file that cannot be had is passed over for the next one up. */
    while (p.bad[size] > 1) size++;
    if (size > SIZES.indexOf(info(p.name)[3]) && !p.full || size > 3) return;
    var first = !p.rank;
    p.busy = true;
    if (first) small++; else large++;
    function over() { p.busy = false; if (first) small--; else large--; nudge(); }
    bring(p.name, SIZES[size], p.far < 1).then(function (src) {
      /* Drawn out of sight first, so the change never flickers. */
      var ready = new Image(), swap = function () { swap = null; put(p, size + 1, src); over(); };
      ready.src = src;
      function once() { if (swap) swap(); }
      setTimeout(once, 1500);
      ready.decode().then(once, once);
    }, function () {
      p.bad[size] = (p.bad[size] || 0) + 1;
      setTimeout(over, 700);
    });
  }

  /* Small files for the pages nearby, then for the rest of the site. */
  function ahead() {
    var link = navigator.connection || {};
    if (document.readyState !== 'complete' || link.saveData || !pages.length) return;
    var phone = innerWidth <= 720, names = [];
    pages.map(function (p, i) { return { names: p.names, far: Math.abs(i - current) }; })
      .sort(function (a, b) { return a.far - b.far; })
      .forEach(function (p) { if (p.far < 2 || !phone) names = names.concat(p.names); });
    if (!phone) names = names.concat(others);
    names.some(function (name) {
      if (best[name] || kept[file(name, 's')]) return false;
      quiet++;
      var over = function () { quiet--; nudge(); };
      bring(name, 's').then(over, function () { best[name] = best[name] || { rank: 0 }; over(); });
      return quiet >= 6;
    });
  }

  /* White-ground drawings and charts can sink into the page colour. */
  function isDrawing(name) { return info(name)[4] === 1; }

  /* A button holding a figure, photograph or clip. It opens the viewer. */
  function tile(set, index, options) {
    var item = set[index], name = still(item);
    var pic = picture(name, { alt: item.alt, root: options.root });
    return el('button', {
      type: 'button', class: 'tile' + (isDrawing(name) ? ' is-drawing' : ''), style: '--ratio:' + ratio(name).toFixed(4),
      'aria-label': item.poster ? 'Play clip' : item.alt ? 'Enlarge figure: ' + item.alt : 'Enlarge photograph',
      onclick: function () { view(set, index, pic); }
    }, pic, item.poster ? el('span', { class: 'play' }, icon('play')) : null);
  }

  /* ---------------------------------------------------- sideways moves

     Trackpads and touch already scroll sideways by themselves. This adds the
     vertical wheel, mouse dragging and the arrow keys. With page:true a wheel
     or key moves one whole page. */

  function sideways(box, options) {
    var goal = null, frame = 0;

    /* The position is kept here in full, because the browser rounds it. */
    var pos = 0, last = 0;
    function glide(now) {
      var dt = Math.min(40, now - last); last = now;
      pos += (goal - pos) * (1 - Math.exp(-dt / 92));
      if (Math.abs(goal - pos) < 0.5) { box.scrollLeft = goal; halt(); return; }
      box.scrollLeft = pos;
      frame = requestAnimationFrame(glide);
    }
    function to(x) {
      goal = Math.max(0, Math.min(box.scrollWidth - box.clientWidth, x));
      if (calm) { box.scrollLeft = goal; goal = null; return; }
      box.classList.add('is-gliding');
      if (!frame) { pos = box.scrollLeft; last = performance.now(); frame = requestAnimationFrame(glide); }
    }
    function halt() { cancelAnimationFrame(frame); frame = 0; goal = null; box.classList.remove('is-gliding'); }
    function here() { return goal == null ? box.scrollLeft : goal; }

    function stops() {
      return Array.prototype.map.call(box.querySelectorAll(options.stop || ':scope > *'), function (n) { return n.offsetLeft; });
    }
    function step(dir) {
      if (!options.page) { to(here() + dir * box.clientWidth * 0.7); return; }
      var from = here(), all = stops(), i;
      if (dir > 0) { for (i = 0; i < all.length; i++) if (all[i] > from + 8) return to(all[i]); to(box.scrollWidth); }
      else { for (i = all.length - 1; i >= 0; i--) if (all[i] < from - 8) return to(all[i]); to(0); }
    }

    /* A mouse wheel turns in clicks of 120. A trackpad sends a stream of any
       size, so a lucky 120 in the middle of a stream is still the trackpad. */
    var stream = -1000;
    function clicks(e) {
      if (e.deltaMode) return true;
      var turn = Math.abs(e.wheelDeltaY || e.wheelDeltaX || 0), size = Math.abs(e.deltaY || e.deltaX);
      if (turn && turn % 120 === 0 && turn !== 3 * size && size > 40 && e.timeStamp - stream > 200) return true;
      stream = e.timeStamp;
      return false;
    }

    /* Trackpads keep sending for a second after the fingers lift, slower and
       slower. One swipe turns one page. The next swipe is a pause, a change of
       direction, or the speed dipping and then clearly picking up again. */
    var recent = [], peak = 0, low = 0, sum = 0, heading = 0, spent = false, rest = 0;
    function page(e, size, stepped) {
      var now = e.timeStamp, sign = Math.sign(size);
      if (stepped) {
        if (now < rest) return;
        rest = now + 90;
        step(sign);
        return;
      }
      if (!recent.length || now - recent[recent.length - 1].at > 400) { recent = []; spent = false; sum = 0; }
      recent.push({ at: now, size: Math.abs(size) });
      while (now - recent[0].at > 80) recent.shift();
      var speed = recent.reduce(function (total, r) { return total + r.size; }, 0) / 80;
      if (speed > peak && low > peak * 0.6) peak = low = speed;
      low = Math.min(low, speed);
      if (spent && now > rest && (low < peak * 0.6 && speed > low * 2 + 0.25 || sign !== heading && Math.abs(size) > 3)) { spent = false; sum = 0; }
      if (spent) return;
      heading = sign;
      sum += size;
      if (now < rest || Math.abs(sum) < 12) return;
      spent = true;
      peak = low = speed;
      rest = now + 220;
      step(Math.sign(sum));
    }

    options.area.addEventListener('wheel', function (e) {
      if (e.ctrlKey) return;
      var across = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      e.preventDefault();
      var stepped = clicks(e), size = across ? e.deltaX : e.deltaY;
      if (!size) return;
      if (options.page) page(e, size, stepped);
      else if (stepped) to(here() + Math.sign(size) * Math.max(240, box.clientWidth * 0.24));
      else {
        /* Follows the fingers exactly, keeping the fractions the browser drops. */
        var from = frame || Math.abs(pos - box.scrollLeft) > 1 ? box.scrollLeft : pos;
        halt();
        pos = Math.max(0, Math.min(box.scrollWidth - box.clientWidth, from + size));
        box.scrollLeft = pos;
      }
    }, { passive: false });

    /* Mouse dragging, with the throw carried on after release. */
    var drag = null, dragged = false;
    box.addEventListener('pointerdown', function (e) {
      dragged = false;
      if (e.pointerType !== 'mouse' || e.button || e.target.closest('video,a')) return;
      drag = { x: e.clientX, left: box.scrollLeft, from: here(), v: 0, t: e.timeStamp, px: e.clientX, moved: false };
    });
    window.addEventListener('pointermove', function (e) {
      if (!drag) return;
      if (!e.buttons) { drop(); return; }
      var dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 5) return;
      if (!drag.moved) {
        halt();
        drag.moved = dragged = true;
        drag.left = box.scrollLeft + dx;
        box.classList.add('is-dragging');
        getSelection().removeAllRanges();
      }
      drag.v = 0.7 * (e.clientX - drag.px) / Math.max(1, e.timeStamp - drag.t) + 0.3 * drag.v;
      drag.px = e.clientX; drag.t = e.timeStamp;
      box.scrollLeft = drag.left - dx;
    });
    function drop() {
      if (!drag) return;
      var d = drag, dx = d.px - d.x; drag = null;
      if (!d.moved) return;
      if (options.page) {
        /* A flick or a pull of a seventh of the screen turns the page, one at a time. */
        to(d.from);
        if (Math.abs(dx) > box.clientWidth / 7 || Math.abs(d.v) > 0.35 && d.v * dx > 0) step(-Math.sign(dx));
      } else to(box.scrollLeft - d.v * 260);
      box.classList.remove('is-dragging');
    }
    window.addEventListener('pointerup', drop);
    window.addEventListener('pointercancel', drop);
    window.addEventListener('blur', drop);
    /* Letting go over a button after a drag does not press it. */
    box.addEventListener('click', function (e) {
      if (!dragged) return;
      dragged = false;
      e.preventDefault(); e.stopPropagation();
    }, true);

    return { to: to, step: step, halt: halt };
  }

  /* A small ruler along a scroller, down its side if it scrolls down. The marks
     for what is on the screen stand tall, and the first and last mark are its two
     ends. Pressing it or dragging along it moves there: jump gets a part of the
     whole, from 0 to 1. */
  function gauge(box, jump, down) {
    var node = el('div', { class: down ? 'gauge is-down' : 'gauge', 'aria-hidden': 'true' }), marks = [], waiting = false, held = false;
    function draw() {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () {
        waiting = false;
        var each = (down ? box.scrollHeight : box.scrollWidth) / marks.length;
        var half = (down ? box.clientHeight : box.clientWidth) / 2, middle = (down ? box.scrollTop : box.scrollLeft) + half;
        marks.forEach(function (mark, i) {
          var far = Math.max(0, (Math.abs((i + 0.5) * each - middle) - half) / each + 0.5);
          mark.style.setProperty('--h', (0.25 + 0.75 * Math.exp(-far * far / 1.3)).toFixed(3));
        });
      });
    }
    function press(e) {
      var first = marks[0].getBoundingClientRect(), last = marks[marks.length - 1].getBoundingClientRect();
      var part = down ? (e.clientY - first.top) / (last.bottom - first.top) : (e.clientX - first.left) / (last.right - first.left);
      jump(Math.max(0, Math.min(1, part)));
    }
    node.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      held = true;
      node.setPointerCapture(e.pointerId);
      press(e);
    });
    node.addEventListener('pointermove', function (e) { if (held) press(e); });
    ['pointerup', 'pointercancel'].forEach(function (type) { node.addEventListener(type, function () { held = false; }); });
    box.addEventListener('scroll', draw, { passive: true });
    return { node: node, set: function (count) {
      node.textContent = '';
      marks = [];
      for (var i = 0; i < count; i++) marks.push(el('i'));
      node.append.apply(node, marks);
      node.hidden = count < 2;
      draw();
    } };
  }

  /* ----------------------------------------------------- figure viewer */

  /* A clip starts when it comes into view. If it stops arriving, at the start
     or halfway, it carries on from GitHub's own copy at the same moment. */
  function clip(item) {
    var poster = best[item.poster];
    return el('video', { controls: true, playsinline: true, preload: 'none', 'data-src': item.src, poster: poster && poster.src || file(item.poster, 'm') });
  }
  function start(video) {
    var copy = performance.now() < stuck, left = 5, news = 0;
    function open() {
      var at = video.currentTime, still = at && video.paused;
      video.src = (copy ? COPY : '') + video.getAttribute('data-src');
      if (at) video.currentTime = at;
      if (!still) play();
      watch();
    }
    function play() { var p = video.play(); if (p) p.catch(function () {}); }
    function watch() { clearTimeout(video._wait); video._wait = setTimeout(check, 2000); }
    function check() {
      if (video.readyState > 2 || !video.isConnected) return;
      if (performance.now() - news < 2000) return watch();
      change();
    }
    function change() { if (left) { left--; copy = !copy; open(); } }
    video.onprogress = function () { if (video.readyState) news = performance.now(); };
    video.onwaiting = video.onseeking = watch;
    video.onerror = change;
    if (video.getAttribute('src')) { play(); watch(); } else open();
  }
  function hush(video) {
    clearTimeout(video._wait);
    video.onprogress = video.onwaiting = video.onseeking = video.onerror = null;
    video.pause();
  }
  function leave(video) {
    hush(video);
    video.removeAttribute('src');
    video.load();
  }
  function arrive(slide) {
    var video = slide && slide.querySelector('video');
    if (video) start(video);
    nudge();
  }

  var viewer;
  function buildViewer() {
    var reel = el('div', { class: 'viewer-reel', tabindex: '-1' });
    var close = el('button', { type: 'button', class: 'viewer-close', 'aria-label': 'Close' }, icon('close'));
    var prev = el('button', { type: 'button', class: 'viewer-step is-prev', 'aria-label': 'Previous' }, icon('prev'));
    var next = el('button', { type: 'button', class: 'viewer-step is-next', 'aria-label': 'Next' }, icon('next'));
    var box = el('dialog', { class: 'viewer', 'aria-label': 'Figure viewer' }, reel, prev, next, close);
    document.body.append(box);
    var move = sideways(reel, { page: true, area: box });
    var place = gauge(reel, function (part) {
      move.halt();
      reel.scrollLeft = Math.min(reel.children.length - 1, Math.floor(part * reel.children.length)) * reel.clientWidth;
    });
    box.append(place.node);
    prev.onclick = function () { move.step(-1); };
    next.onclick = function () { move.step(1); };
    close.onclick = shut;
    box.addEventListener('cancel', function (e) { e.preventDefault(); shut(); });
    box.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'VIDEO') return;
      if (e.key === 'ArrowRight') { move.step(1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { move.step(-1); e.preventDefault(); }
      e.stopPropagation();
    });
    reel.addEventListener('click', function (e) {
      if (!e.target.closest('img,video,p')) shut();
    });
    reel.addEventListener('scroll', function () {
      prev.disabled = reel.scrollLeft < 8;
      next.disabled = reel.scrollLeft > reel.scrollWidth - reel.clientWidth - 8;
      var here = Math.round(reel.scrollLeft / reel.clientWidth);
      if (here !== viewer.here) {
        viewer.here = here;
        reel.querySelectorAll('video').forEach(hush);
        arrive(reel.children[here]);
      }
    }, { passive: true });

    function shut() {
      if (viewer.leaving) return;
      reel.querySelectorAll('video').forEach(leave);
      front = topmost();
      nudge();
      var done = function () { box.close(); reel.textContent = ''; };
      if (calm) return done();
      var fade = box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, easing: 'ease-out', fill: 'forwards' });
      fade.onfinish = viewer.leaving = function () { fade.onfinish = viewer.leaving = null; done(); fade.cancel(); };
    }
    return { box: box, reel: reel, prev: prev, next: next, place: place, here: 0 };
  }

  function view(set, index, from) {
    viewer = viewer || buildViewer();
    if (viewer.leaving) viewer.leaving();
    var reel = viewer.reel;
    reel.textContent = '';
    set.forEach(function (item, i) {
      var body;
      if (item.poster) {
        body = clip(item);
      } else {
        body = picture(item.src, { alt: item.alt, root: reel, full: true });
      }
      reel.append(el('figure', { class: 'viewer-slide', style: '--ratio:' + ratio(still(item)).toFixed(4) }, el('div', { class: 'viewer-plate' }, body), item.caption ? el('p', { text: item.caption }) : null));
    });
    viewer.box.showModal();
    viewer.here = index;
    viewer.prev.hidden = viewer.next.hidden = set.length < 2;
    viewer.prev.disabled = index === 0;
    viewer.next.disabled = index === set.length - 1;
    reel.scrollLeft = index * reel.clientWidth;
    viewer.place.set(set.length);
    reel.focus({ preventScroll: true });
    var slide = reel.children[index];
    front = reel;
    arrive(slide);

    /* The picture grows out of the one that was pressed. */
    if (!from || calm) return;
    var a = from.getBoundingClientRect(), target = slide.querySelector('.viewer-plate > *'), b = target.getBoundingClientRect();
    viewer.box.animate([{ opacity: 0.2 }, { opacity: 1 }], { duration: 240, easing: 'ease-out' });
    if (a.width && b.width) {
      var s = Math.max(a.width / b.width, a.height / b.height);
      target.animate([
        { transform: 'translate(' + (a.left + a.width / 2 - b.left - b.width / 2) + 'px,' + (a.top + a.height / 2 - b.top - b.height / 2) + 'px) scale(' + s + ')' },
        { transform: 'none' }
      ], { duration: 460, easing: EASE });
    }
  }

  /* ------------------------------------------------------------ links

     A project, and the list of all projects, each have an address, so they
     can be shared and the browser's Back button closes them. The list stays
     open under a project that was opened from it. */

  function routes(open, close, listing) {
    var current = null;
    function apply() {
      var id = location.hash.slice(1);
      var entry = [].concat.apply([], FAMILIES).filter(function (e) { return e.id === id; })[0] || null;
      if (!entry) listing(id === 'projects');
      if (entry === current) return;
      current = entry;
      if (entry) open(entry); else close();
    }
    window.addEventListener('popstate', apply);
    window.addEventListener('hashchange', apply);
    return {
      go: function (id) {
        /* Going on to the next project takes the place of the one before it. */
        if (current) history.replaceState(history.state, '', '#' + id);
        else history.pushState('here', '', '#' + id);
        apply();
      },
      leave: function () {
        if (history.state === 'here') history.back();
        else { history.replaceState(null, '', location.pathname + location.search); apply(); }
      },
      start: apply,
      get current() { return current; }
    };
  }

  /* -------------------------------------------------------- one record */

  function prose(section) {
    if (section.story) return el('div', {}, section.story.map(function (t) { return el('p', { text: t }); }));
    if (section.text.length === 1) return el('p', {}, rich(section.text[0]));
    return el('ul', {}, section.text.map(function (t) { return el('li', {}, rich(t)); }));
  }

  /* What goes under a picture is the start of its caption. */
  function short(item) {
    var c = item.caption;
    return item.name || (/^[^:]{18,90}(?=: )/.exec(c) || /^(?:\([^)]*\)|[^(]){18,}?(?=, |\.?$|\. )/.exec(c) || [c])[0];
  }

  /* A record in reading order. A project tells its brief, shows pictures, tells
     what was done, shows the rest, and ends on the outcome and the documents.
     Shorter records say everything first. */
  function parts(entry, root) {
    var rest = entry.media.filter(function (m) { return still(m) !== entry.cover; });
    var shots = [entry.media.filter(function (m) { return still(m) === entry.cover; })[0] || { src: entry.cover }].concat(rest).map(function (item) {
      var at = entry.media.indexOf(item), r = ratio(still(item)), text = item.caption && short(item);
      return { ratio: r, text: text, drawing: isDrawing(still(item)), node: el('figure', { class: 'piece', style: '--ratio:' + r.toFixed(4) },
        tile(at < 0 ? [item] : entry.media, Math.max(0, at), { root: root }), text ? el('figcaption', { text: text }) : null) };
    });
    var words = list(entry.sections).map(function (s) { return { node: el('section', { class: 'words' }, el('h3', { text: s.label }), prose(s)) }; });
    shots[0].lead = true;
    var end = words.length > 3 ? words.splice(3) : [], half = end.length ? Math.ceil(shots.length / 2) : 0;
    if (entry.pdfs) end.push({ node: el('section', { class: 'words docs' }, el('h3', { text: 'Documents' }), el('div', {}, entry.pdfs.map(function (pdf) {
      return el('a', { target: '_blank', rel: 'noopener', text: pdf.label,
        href: 'doc.html?src=' + encodeURIComponent(pdf.href) + '&title=' + encodeURIComponent(pdf.label) });
    }))) });
    words.unshift({ node: el('header', { class: 'reader-head' },
      above(entry) ? el('p', { class: 'meta', text: above(entry) }) : null,
      heading('h2', entry.full || entry.title),
      entry.org ? el('p', { class: 'org', text: entry.org }) : null,
      entry.summary ? el('p', { class: 'lead', text: entry.summary }) : null) });
    return { main: half ? words.splice(0, 2).concat(shots.splice(0, half), words, shots) : words.concat(shots), end: end };
  }

  /* Arranges a record in blocks, each as tall as the screen and cut into two
     rows (up to four on a phone). A block is as wide as its rows need to fill
     the height with no picture cropped, so the line between the rows keeps
     moving. Every way of sharing the pictures out is scored, and the best
     whole wins: even sizes, pictures neither large nor tiny, few repeats.
     On a small screen the way on ("foot") is a strip under the last block. */
  function plan(items, high, wide, gap, em) {
    var most = high > wide ? 4 : 2, widest = Math.min(wide, Math.max(wide * 0.56, 340)), narrow = Math.min(20 * em, wide);
    var ideal = Math.min(high * 0.5, wide * 0.6);
    var line = 20, letter = 6.9, small = items[items.length - 1].foot;

    function rowHeight(row, w) {
      if (!row[0].ratio) return row[0].tall(w);
      var sum = 0, under = 0, h;
      row.forEach(function (p) { sum += p.ratio; });
      h = (w - gap * (row.length - 1)) / sum;
      row.forEach(function (p) { if (p.text) under = Math.max(under, 8 + line * Math.ceil(p.text.length * letter / Math.max(40, h * p.ratio - (small ? 32 : 14)))); });
      return h + under;
    }
    function height(rows, w) {
      return rows.reduce(function (sum, row) { return sum + rowHeight(row, w); }, (rows[0][0].ratio ? gap : Math.max(gap, 24)) * (rows.length - 1));
    }
    function score(rows) {
      var foot = rows[rows.length - 1][0].foot ? 1 : 0, least = foot ? rows[rows.length - 1][0].least : 120, shown = 0, w, cost = 0;
      var words = rows.filter(function (row) { return !row[0].ratio; }).length - foot;
      /* The strip needs something above it. By itself it would fill the screen. */
      if (foot && rows.length === 1) return { rows: rows, wide: Math.min(20 * em, Math.max(15 * em, wide * 0.7)), cost: 8 };
      if (words + foot === rows.length) {
        for (w = narrow; w < wide && height(rows, w) > high - 3; w += 10);
        /* Text too long for a small screen carries on in the next column. */
        if (rows.length === 1) while (w < 60 * em && height(rows, w) > high - 3) w += 22 * em;
        if (rows.length > 1 && (height(rows, w) > high - 3 || w > narrow * 1.7)) return null;
        return { rows: rows, wide: w, cost: 1.5 / rows.length + Math.max(0, high - height(rows, w)) / high * (foot ? 8 : 3) };
      }
      if (words && high < 30 * em) return null;
      /* Words over pictures stay in one column. */
      for (w = words ? Math.min(widest, 40 * em) : widest; w > least && height(rows, w) > high; w -= 6);
      if (w <= least || words && w < narrow) return null;
      cost += Math.max(0, high - height(rows, w) - 12) / high * 4;
      if (words) cost += 0.3 + Math.pow((w - 1.2 * narrow) / 500, 2);
      if (rows.length - foot === 1) cost += 1;
      rows.forEach(function (row) {
        var sum = 0;
        row.forEach(function (p) { sum += p.ratio; });
        /* No picture so narrow that its caption is taller than itself. */
        if (small && row[0].ratio) cost += Math.max(0, rowHeight(row, w) * sum / (w - gap * (row.length - 1)) - 1.7) * 3;
        if (row[0].ratio) row.forEach(function (p) {
          var h = (w - gap * (row.length - 1)) / sum, size = Math.log(h * Math.sqrt(p.ratio) / ideal);
          cost += size * size * (size > 0 ? 1 : p.lead ? 3 : p.drawing ? 2 : 1) + Math.max(0, 0.2 - h / high) * 6;
          shown += h * h * p.ratio;
        });
      });
      /* The strip stays smaller than the pictures above it. */
      if (foot) cost += Math.max(0, w * (high - height(rows, w) + rows[rows.length - 1][0].tall(w)) / shown - 0.5) * 2;
      return { rows: rows, wide: w, cost: cost };
    }

    /* The best arrangement from each item to the end, for each kind of first block. */
    var best = [];
    best[items.length] = { '': { cost: 0 } };
    for (var i = items.length - 1; i >= 0; i--) {
      best[i] = {};
      (function split(rows, at) {
        if (rows.length) {
          var found = score(rows), kind = rows.map(function (row) { return row[0].ratio ? row.length : 'w'; }).join();
          if (found) Object.keys(best[at]).forEach(function (after) {
            var cost = found.cost + best[at][after].cost + (after === kind ? 0.12 : 0);
            if (!best[i][kind] || cost < best[i][kind].cost) best[i][kind] = { cost: cost, block: found, at: at, after: after };
          });
        }
        for (var n = 1; n <= 4 && at + n <= items.length; n++) {
          var row = items.slice(at, at + n);
          if (row.some(function (p) { return !p.ratio; }) && (n > 1 || !row[0].foot && rows.some(function (r) { return r[0].ratio; }))) break;
          /* Two passages of words may still have a row of pictures under them. */
          if (row[0].foot ? most === 2 && rows.length > 1 : rows.length >= (row[0].ratio ? Math.max(most, rows.filter(function (r) { return !r[0].ratio; }).length + 1) : 4)) break;
          split(rows.concat([row]), at + n);
        }
      })([], i);
    }
    var out = [], here = 0, kind = Object.keys(best[0]).sort(function (a, b) { return best[0][a].cost - best[0][b].cost; })[0];
    out.cost = best[0][kind].cost;
    while (here < items.length) {
      var step = best[here][kind];
      out.push(step.block);
      here = step.at; kind = step.after;
    }
    return out;
  }

  /* Puts a record on the page and trims each block until it fits to the pixel. */
  function arrange(sheet, record, on) {
    var look = getComputedStyle(sheet), high = sheet.clientHeight - parseFloat(look.paddingTop) - parseFloat(look.paddingBottom);
    var wide = sheet.clientWidth - 2 * parseFloat(look.paddingLeft), gap = parseFloat(look.getPropertyValue('--gap')), em = parseFloat(look.fontSize);

    /* How tall each passage of words is, for widths 20 apart. */
    var trial = el('div', { class: 'trial' }), words = record.main.concat(record.end, on).filter(function (p) { return !p.ratio; });
    sheet.classList.remove('is-set');
    sheet.textContent = '';
    sheet.append(trial);
    words.forEach(function (p) { p.at = []; trial.append(p.node); });
    for (var w = 200; w <= 48 * em; w += 20) {
      trial.style.width = w + 'px';
      words.forEach(function (p) { p.at.push(p.node.offsetHeight); });
      /* The longest word of the next title has to fit in its panel. */
      if (w === 200) on.least = Math.max(w, on.node.lastChild.offsetLeft + on.node.lastChild.scrollWidth + 26);
    }
    words.forEach(function (p) {
      p.tall = function (w) { return p.at[Math.min(p.at.length - 1, Math.max(0, Math.floor((w - 200) / 20)))]; };
    });

    /* On a phone or an upright tablet the way on is a strip under the last
       pictures or the closing words. Up to three pictures may move past those
       words to fill the room between. */
    var main = record.main.slice(), end = record.end.slice(), last, blocks;
    on.foot = high > wide || high < 30 * em;
    if (on.foot) {
      for (var back = 0; back < 4 && (!back || end.length && main[main.length - back - 1].ratio); back++) {
        var way = plan(main.slice(0, main.length - back).concat(end, main.slice(main.length - back), on), high, wide, gap, em);
        if (!blocks || way.cost < blocks.cost) blocks = way;
      }
    }

    /* On a wide screen the last block holds the closing words, as many as fit,
       and the way on. */
    function left() { return end.reduce(function (sum, p) { return sum - p.tall(last) - 24; }, high - on.tall(last) - 8); }
    while (!on.foot) {
      last = Math.min(20 * em, wide);
      while (last < Math.min(34 * em, wide) && left() < 0) last += 20;
      if (!end.length || left() >= 0) break;
      main.push(end.shift());
    }
    if (!blocks) blocks = plan(main, high, wide, gap, em);
    sheet.textContent = '';
    blocks.forEach(function (b) {
      b.slope = 0;
      b.decks = [];
      b.node = el('div', { class: 'block' + (b.rows[0][0].ratio ? '' : ' has-words'), style: 'width:' + b.wide + 'px' }, b.rows.map(function (row) {
        if (!row[0].ratio) return row[0].node;
        b.slope += 1 / row.reduce(function (sum, p) { return sum + p.ratio; }, 0);
        b.decks.push(el('div', { class: 'deck' }, row.map(function (p) { return p.node; })));
        return b.decks[b.decks.length - 1];
      }));
      /* Under words only the pictures give way, so the words never wrap anew. */
      b.most = b.rows[0][0].ratio ? wide : b.wide;
      b.fair = b.wide * 0.6;
      sheet.append(b.node);
    });
    var tail = on.foot ? null : el('div', { class: 'block has-words' }, end.map(function (p) { return p.node; }), on.node);
    if (tail) sheet.append(tail);
    var told = blocks.filter(function (b) { return !b.slope && b.rows[0][0] !== on; });
    blocks = blocks.filter(function (b) { return b.slope; });
    for (var i = 0; i < 12; i++) {
      blocks.forEach(function (b) { b.over = b.node.offsetHeight - high; });
      blocks.forEach(function (b) {
        if (b.over > 0 || b.over < -4 && i < 6) b.wide = Math.max(b.fair, Math.min(b.most, b.wide - b.over / b.slope - (i < 6 ? 0 : 1)));
        (b.rows[0][0].ratio ? [b.node] : b.decks).forEach(function (n) { n.style.width = b.wide + 'px'; });
      });
    }

    /* A record that ends before the screen does gives the room left over to its
       words and then to the way on, up to a point. One that is a little too long
       takes it from the way on. */
    var spare = told.concat(blocks).reduce(function (sum, b) { return sum - b.wide - gap; }, on.foot ? wide + gap : wide - last);
    if (tail && spare < 0 && !end.length && last + spare >= 17 * em) last += spare;
    if (spare > 0) {
      told.forEach(function (b, i) {
        var more = Math.min(spare / (told.length - i), Math.max(0, 40 * em - b.wide));
        b.node.style.width = b.wide + more + 'px';
        spare -= more;
      });
      last += Math.min(spare, Math.max(0, 24 * em - last));
    }
    if (tail) tail.style.width = Math.floor(last) + 'px';

    /* The strip stays low, and smaller than the largest picture. What is left stays empty. */
    on.node.style.maxHeight = '';
    if (on.foot) {
      var strip = on.node.offsetWidth, largest = Math.max.apply(null, Array.prototype.map.call(sheet.querySelectorAll('.piece .tile'), function (n) { return n.offsetWidth * n.offsetHeight; }));
      on.node.style.maxHeight = Math.max(on.tall(strip), Math.floor(Math.min(high * 0.28, largest * 0.9 / strip))) + 'px';
    }
    sheet.classList.add('is-set');
  }

  /* ----------------------------------------------- one screen per part */

  var site = document.getElementById('site'), lane = document.getElementById('pages'), all = document.getElementById('all');
  var reader = document.getElementById('reader'), sheet = document.getElementById('reader-lane'), shut = document.getElementById('shut');
  var pages = [];
  var others = [];

  function page(cls, name, group) {
    var node = el('section', { class: 'page ' + cls, 'aria-label': name });
    pages.push({ node: node, name: name, group: group, names: [] });
    lane.append(node);
    return node;
  }

  /* The pictures a page leads to, so they can be fetched ahead. */
  function belongs(entry, names) {
    entry.media.forEach(function (item) { names.push(still(item)); });
  }

  /* Welcome. index.html asks for the portrait before anything else, so it is taken from there. */
  var first = document.querySelector('link[as="image"]');
  var hello = page('hello', 'Welcome', '');
  hello.id = 'welcome';
  hello.append(
    el('div', { class: 'hello-words' },
      el('h1', {}, 'Muhammad', el('br'), 'Ibrahim'),
      el('div', { class: 'hello-foot' },
        el('p', { class: 'lead', text: 'Mechanical and civil engineering, from fluid dynamics and structural analysis through to built and tested hardware. NYU Abu Dhabi graduate, based in London.' }),
        el('p', { class: 'links' },
          el('a', { class: 'go', href: PERSON.cv, target: '_blank', rel: 'noopener', text: 'View CV' }),
          el('a', { class: 'go quiet', href: 'mailto:' + PERSON.email, text: 'Email' }),
          el('a', { class: 'go quiet', href: PERSON.linkedin, target: '_blank', rel: 'noopener', text: 'LinkedIn' })))),
    el('figure', { class: 'portrait' }, el('img', { class: 'pic', alt: 'Portrait of Muhammad Ibrahim.', draggable: 'false', width: info(PERSON.portrait)[0], height: info(PERSON.portrait)[1],
      sizes: first.getAttribute('imagesizes'), srcset: first.getAttribute('imagesrcset'), src: first.getAttribute('href') })),
    el('div', { class: 'awards' }, DATA.awards.map(function (a) { return el('p', {}, el('b', { text: a.title }), a.text); })));

  /* The small line over a title: a project's field or a job's place. */
  function above(entry) { return entry.field || entry.place; }
  function open(entry, shot) { return function () { entry.shot = shot; route.go(entry.id); }; }
  function frame(entry, root) {
    return el('span', { class: 'frame' + (entry.whole ? ' is-whole' : isDrawing(entry.cover) ? ' is-drawing' : '') }, picture(entry.cover, { root: root }));
  }

  /* A page of cards. Each card opens its record. */
  function set(title, entries, words) {
    var node = page('set', title, title.toLowerCase()), names = pages[pages.length - 1].names;
    node.append(el('h2', { text: title }), el('div', { class: 'row' }, entries.map(function (entry, i) {
      var shot = frame(entry, lane);
      belongs(entry, names);
      return el('button', { type: 'button', class: 'card', style: '--i:' + (i + 1), onclick: open(entry, shot) }, shot,
        el('span', { class: 'words-under' },
          above(entry) ? el('p', { class: 'meta', text: above(entry) }) : null,
          heading('h3', entry.title), words(entry)));
    })));
    return node;
  }

  /* The lead projects as cards, and a list of every project that scrolls down. */
  var lead = DATA.lead.map(function (id) { return DATA.projects.filter(function (e) { return e.id === id; })[0]; });
  set('Projects', lead, function (e) { return el('p', { text: glue(e.line) }); }).append(
    el('button', { type: 'button', class: 'go more', text: 'View all projects', onclick: function () { route.go('projects'); } }));
  DATA.projects.forEach(function (entry) {
    var shot = frame(entry, all);
    if (lead.indexOf(entry) < 0) { pages[1].names.push(entry.cover); belongs(entry, others); }
    document.getElementById('list').append(el('li', {}, el('button', { type: 'button', class: 'item', onclick: open(entry, shot) }, shot,
      el('span', { class: 'item-words' }, heading('h3', entry.title), el('span', { class: 'line', text: glue(entry.line) })),
      el('span', { class: 'item-field', text: entry.field }))));
  });

  set('Experience', DATA.experience, function (e) { return [el('p', { class: 'org', text: e.org }), el('p', { text: e.summary })]; });
  set('Education', DATA.education, function (e) { return [el('p', { text: e.org }), el('p', { text: e.sections[e.sections.length - 1].text[0] })]; });
  set('Activities', DATA.activities, function (e) { return el('p', { text: e.summary }); });

  var end = page('end', 'Contact', 'contact');
  end.append(
    el('h2', { text: 'Open to engineering, design and simulation opportunities.' }),
    el('div', { class: 'end-foot' },
      el('div', {},
        el('a', { class: 'mail', href: 'mailto:' + PERSON.email, text: PERSON.email }),
        el('p', { class: 'ways' },
          el('a', { href: 'tel:' + PERSON.tel, text: PERSON.phone }),
          el('a', { href: PERSON.linkedin, target: '_blank', rel: 'noopener', text: PERSON.linkedinLabel }),
          el('span', { text: PERSON.base }))),
      el('a', { class: 'go', href: PERSON.cv, target: '_blank', rel: 'noopener', text: 'View CV' })));

  var move = sideways(lane, { page: true, stop: '.page', area: site });

  /* Bar: a ruler with one mark per page, taller near where you are. */
  var ruler = document.getElementById('ruler');
  var tip = el('span', { class: 'tip' });
  var links = document.querySelectorAll('#nav a');
  pages.forEach(function (p) {
    p.mark = el('button', { type: 'button', class: 'mark', 'aria-label': p.name, onclick: function () { move.to(p.node.offsetLeft); } }, el('i'));
    p.mark.addEventListener('pointerenter', function () {
      tip.textContent = p.name;
      tip.style.left = p.mark.offsetLeft + p.mark.offsetWidth / 2 + 'px';
      tip.classList.add('is-on');
    });
    ruler.append(p.mark);
  });
  ruler.append(tip);
  var pointer = null;
  ruler.addEventListener('pointermove', function (e) {
    pointer = (e.clientX - pages[0].mark.getBoundingClientRect().left) / pages[0].mark.offsetWidth - 0.5; draw();
  });
  ruler.addEventListener('pointerleave', function () { pointer = null; tip.classList.remove('is-on'); draw(); });

  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      nav.classList.remove('is-open'); menu.setAttribute('aria-expanded', 'false');
      move.to(pages.filter(function (p) { return p.group === a.dataset.group; })[0].node.offsetLeft);
    });
  });
  var nav = document.getElementById('nav'), menu = document.getElementById('menu');
  menu.addEventListener('click', function () { menu.setAttribute('aria-expanded', nav.classList.toggle('is-open')); });
  document.getElementById('home').addEventListener('click', function (e) { e.preventDefault(); move.to(0); });

  /* Where each page sits, measured once and again when the window changes. */
  var queued = false, across = 0, current = 0;
  function measure() {
    across = lane.clientWidth;
    pages.forEach(function (p) { p.left = p.node.offsetLeft; p.wide = p.node.offsetWidth; });
    draw();
  }
  function draw() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      var x = lane.scrollLeft, at = 0, i;
      for (i = 0; i < pages.length; i++) {
        var p = pages[i], o = (p.left - x) / across;
        if (x >= p.left - 1) at = i + Math.min(1, (x - p.left) / p.wide);
        if (o > -1.3 && o < 1.3 && !calm) { o = o.toFixed(4); if (o !== p.o) p.node.style.setProperty('--o', p.o = o); }
      }
      if (x > lane.scrollWidth - across - 4) at = pages.length - 1;
      current = Math.round(at);
      pages.forEach(function (p, n) {
        var near = Math.exp(-Math.pow(n - at, 2) / 1.3), hover = pointer == null ? 0 : 0.72 * Math.exp(-Math.pow(n - pointer, 2) / 3);
        var h = (0.2 + 0.8 * Math.max(near, hover)).toFixed(3);
        if (h !== p.h) p.mark.firstChild.style.setProperty('--h', p.h = h);
      });
      var group = pages[current].group;
      links.forEach(function (a) { a.classList.toggle('is-here', a.dataset.group === group); });
    });
  }
  lane.addEventListener('scroll', function () { draw(); moving(); }, { passive: true });
  /* A new window width keeps you on the same page. Phones change height as their bars hide, which moves nothing. */
  window.addEventListener('resize', function () {
    var stay = current;
    nudge();
    if (lane.clientWidth === across) return;
    move.halt();
    measure();
    lane.scrollLeft = pages[stay].left;
  });

  /* Two layers open over the pages: the list of all projects, and over that the
     project being read. What is on top gets the keyboard and its pictures first. */
  function topmost() { return !reader.hidden && !reader.leaving ? sheet : !all.hidden && !all.leaving ? all : lane; }
  function settle() {
    front = topmost();
    site.inert = front !== lane;
    all.inert = front === sheet;
    document.title = (front === lane ? '' : (front === all ? 'All projects' : route.current.title) + ', ') + 'Muhammad Ibrahim' + (front === lane ? ': Engineering Portfolio' : '');
    nudge();
  }
  function raise(layer) {
    if (layer.leaving) layer.leaving();
    if (layer.hidden) layer.origin = document.activeElement;
    layer.hidden = false;
  }
  function drop(layer, after) {
    layer.leaving = function () {
      layer.leaving = exit.onfinish = null;
      layer.hidden = true;
      exit.cancel();
      if (after) after();
    };
    var exit = layer.animate([{ transform: 'none', opacity: 1 }, { transform: layer === all ? 'translateY(5vh)' : 'translateX(5vw)', opacity: 0 }], { duration: calm ? 0 : 240, easing: 'ease-in', fill: 'forwards' });
    exit.onfinish = layer.leaving;
    settle();
    if (layer.origin) layer.origin.focus({ preventScroll: true });
  }

  /* The list of all projects */
  all.addEventListener('scroll', moving, { passive: true });
  var depth = gauge(all, function (part) { all.scrollTop = part * all.scrollHeight - all.clientHeight / 2; }, true);
  depth.node.addEventListener('wheel', function (e) { all.scrollTop += e.deltaY; }, { passive: true });
  all.after(depth.node);
  depth.set(0);
  function listing(on) {
    if (on === (!all.hidden && !all.leaving)) return;
    depth.set(on ? 2 * DATA.projects.length : 0);
    if (!on) return drop(all);
    raise(all);
    settle();
    all.scrollTop = 0;
    all.focus({ preventScroll: true });
    if (calm) return;
    all.animate([{ backgroundColor: 'transparent' }, { backgroundColor: '#EFF3FF' }], { duration: 320, easing: 'ease-out' });
    [all.querySelector('h2')].concat(Array.prototype.slice.call(all.querySelectorAll('li'), 0, 7)).forEach(function (n, i) {
      n.animate([{ opacity: 0, transform: 'translateY(' + (60 + i * 30) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: i * 40, easing: EASE, fill: 'backwards' });
    });
  }

  /* Reading one project */
  var glide = sideways(sheet, { area: reader });
  var place = gauge(sheet, function (part) { glide.to(part * sheet.scrollWidth - sheet.clientWidth / 2); });
  reader.append(place.node);
  sheet.addEventListener('scroll', moving, { passive: true });

  function read(entry) {
    var fresh = reader.hidden || reader.leaving, from = fresh && entry.shot ? entry.shot.getBoundingClientRect() : null;
    if (from && (!from.width || from.right < 0 || from.left > innerWidth)) from = null;
    raise(reader);
    var family = FAMILIES.filter(function (f) { return f.indexOf(entry) > -1; })[0];
    var next = family[(family.indexOf(entry) + 1) % family.length];
    var record = parts(entry, sheet);
    var on = { node: el('button', { type: 'button', class: 'onward', onclick: open(next) }, el('span', { text: 'Next' }), heading('h3', next.title)) };
    sheet.classList.toggle('is-told', entry.media.some(function (m) { return m.caption; }));
    lay = function () {
      arrange(sheet, record, on);
      /* Six marks for each screenful, so a longer record has a longer ruler. */
      var screens = sheet.scrollWidth / sheet.clientWidth;
      place.set(screens > 1.01 ? Math.min(Math.round(screens * 6), Math.floor(sheet.clientWidth * 0.08)) : 0);
    };
    lay();
    settle();
    sheet.scrollLeft = 0;
    shut.focus({ preventScroll: true });
    if (calm) return;

    /* The picture that was pressed travels into place. The rest slides in after it, the lower row behind the upper. */
    var cover = sheet.querySelector('.piece .tile');
    if (fresh) reader.animate([{ backgroundColor: 'transparent' }, { backgroundColor: '#EFF3FF' }], { duration: 320, easing: 'ease-out' });
    Array.prototype.slice.call(sheet.children, 0, 5).forEach(function (block, i) {
      Array.prototype.forEach.call(block.children, function (row, n) {
        if (from && row.contains(cover)) return;
        row.animate([{ opacity: 0, transform: 'translateX(' + (60 + i * 40 + n * 70) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: 620, delay: i * 45 + n * 60, easing: EASE, fill: 'backwards' });
      });
    });
    if (from) {
      var to = cover.getBoundingClientRect();
      var s = Math.max(from.width / to.width, from.height / to.height);
      cover.animate([{ transform: 'translate(' + (from.left + from.width / 2 - to.left - to.width / 2) + 'px,' + (from.top + from.height / 2 - to.top - to.height / 2) + 'px) scale(' + s + ')' }, { transform: 'none' }], { duration: 640, easing: EASE });
    }
  }
  function close() { lay = null; drop(reader, function () { sheet.textContent = ''; }); }

  /* A new window size gets a new arrangement, at the same point in the record. */
  var lay = null, later = 0;
  window.addEventListener('resize', function () {
    clearTimeout(later);
    later = setTimeout(function () {
      if (!lay) return;
      var part = sheet.scrollLeft / sheet.scrollWidth, held = document.activeElement;
      glide.halt();
      lay();
      sheet.scrollLeft = part * sheet.scrollWidth;
      if (sheet.contains(held)) held.focus({ preventScroll: true });
      nudge();
    }, 150);
  });

  var route = routes(read, close, listing);
  shut.addEventListener('click', route.leave);
  document.getElementById('away').addEventListener('click', route.leave);

  document.addEventListener('keydown', function (e) {
    if (e.target.closest('dialog, video') || e.metaKey || e.ctrlKey || e.altKey) return;
    var mover = front === sheet ? glide : move, key = e.key, press = e.target.closest('a, button');
    if (key === 'Escape') { if (front !== lane) route.leave(); return; }
    /* The list scrolls down by itself. */
    if (front === all) return;
    if (key === ' ') { if (press) return; key = e.shiftKey ? 'PageUp' : 'PageDown'; }
    if (/^(ArrowRight|ArrowDown|PageDown)$/.test(key)) mover.step(1);
    else if (/^(ArrowLeft|ArrowUp|PageUp)$/.test(key)) mover.step(-1);
    else if (key === 'Home') mover.to(0);
    else if (key === 'End') mover.to(1e7);
    else return;
    e.preventDefault();
  });

  settle();
  measure();
  window.addEventListener('load', nudge);
  if (document.fonts) document.fonts.ready.then(measure);
  route.start();
})();
