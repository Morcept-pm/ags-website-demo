/* AGS demo — shared interactions */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ARROW = '<svg class="arrow" viewBox="0 0 18 10" fill="none" aria-hidden="true"><path d="M0 5h16M12 1l4 4-4 4" stroke="currentColor" stroke-width="1.4"/></svg>';
  window.AGS_ARROW = ARROW;

  /* ---------- Header: transparent over hero, solid after scroll ---------- */
  var header = document.querySelector('.site-header');
  if (header && !header.classList.contains('is-solid')) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', onScroll);
    window.addEventListener('hashchange', onScroll);
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  if (toggle) {
    var setMenu = function (open) {
      document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    toggle.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
    document.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) setMenu(false);
    });
  }

  /* ---------- Reveal on scroll (content stays visible if this never runs) ---------- */
  function initReveal() {
    if (reduceMotion) return;
    var pending = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!pending.length) return;
    // Plain scroll check (no observer dependency): anything at or above the
    // lower edge of the viewport is shown, including everything scrolled past.
    var check = function () {
      var limit = window.innerHeight * 0.94;
      pending = pending.filter(function (el) {
        if (el.getBoundingClientRect().top < limit) { el.classList.add('is-in'); return false; }
        return true;
      });
      if (!pending.length) {
        clearInterval(timer);
        window.removeEventListener('scroll', check);
        window.removeEventListener('resize', check);
      }
    };
    check();
    root.classList.add('reveal-ready');
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    window.addEventListener('load', check);
    // Fallback for throttled/background tabs where scroll events lag.
    var timer = setInterval(check, 400);
  }
  window.AGS_initReveal = initReveal;

  /* ---------- Horizontal rail (Selected Works) ---------- */
  document.querySelectorAll('[data-rail]').forEach(function (wrap) {
    var rail = wrap.querySelector('.rail');
    var prev = wrap.querySelector('[data-prev]');
    var next = wrap.querySelector('[data-next]');
    var bar = wrap.querySelector('.rail-progress span');
    if (!rail) return;

    var step = function () {
      var item = rail.querySelector('.rail__item');
      return item ? item.getBoundingClientRect().width + 24 : 400;
    };
    var update = function () {
      var max = rail.scrollWidth - rail.clientWidth;
      var p = max > 0 ? rail.scrollLeft / max : 0;
      if (bar) {
        var w = Math.max(rail.clientWidth / rail.scrollWidth, 0.12);
        bar.style.width = (w * 100) + '%';
        bar.style.transform = 'translateX(' + (p * (1 / w - 1) * 100) + '%)';
      }
      if (prev) prev.disabled = rail.scrollLeft <= 4;
      if (next) next.disabled = rail.scrollLeft >= max - 4;
    };
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -step(), behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: step(), behavior: 'smooth' }); });
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    // Mouse drag to scroll (touch uses native scrolling)
    var down = false, startX = 0, startLeft = 0, moved = 0;
    rail.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse') return;
      down = true; moved = 0; startX = e.clientX; startLeft = rail.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) rail.classList.add('is-dragging');
      rail.scrollLeft = startLeft - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      setTimeout(function () { rail.classList.remove('is-dragging'); }, 0);
    });
    rail.addEventListener('click', function (e) { if (moved > 6) e.preventDefault(); }, true);
    rail.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });

  /* ---------- Carousel ([data-carousel]) ----------
     Markup: .carousel__viewport > .carousel__track > .carousel__slide
     Optional inside the same root: [data-c-prev] [data-c-next] [data-goto="i"]
     [data-c-count] [data-c-caption] (reads slide data-caption) .carousel__bar span
     Attributes: data-loop, data-autoplay="ms" */
  function initCarousel(root) {
    var viewport = root.querySelector('.carousel__viewport');
    var track = root.querySelector('.carousel__track');
    if (!viewport || !track) return;
    var slides = Array.prototype.slice.call(track.children);
    var n = slides.length;
    if (!n) return;
    var q = function (sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };
    var prevs = q('[data-c-prev]'), nexts = q('[data-c-next]'), gotos = q('[data-goto]');
    var counts = q('[data-c-count]'), caps = q('[data-c-caption]');
    var bar = root.querySelector('.carousel__bar span');
    var loop = root.hasAttribute('data-loop');
    var delay = parseInt(root.getAttribute('data-autoplay'), 10) || 0;
    var i = 0, timer = null, hold = false;
    var pad = function (k) { return (k < 10 ? '0' : '') + k; };

    var perView = function () {
      var w = slides[0].getBoundingClientRect().width;
      return w ? Math.max(1, Math.round(viewport.clientWidth / w)) : 1;
    };
    var maxIndex = function () { return Math.max(0, n - perView()); };
    var render = function (dx) {
      track.style.transform = 'translate3d(' + (-slides[i].offsetLeft + (dx || 0)) + 'px,0,0)';
    };
    var go = function (k, byUser) {
      var m = maxIndex();
      if (loop) k = k > m ? 0 : (k < 0 ? m : k);
      else k = Math.min(Math.max(k, 0), m);
      i = k;
      render();
      var pv = perView();
      slides.forEach(function (s, j) {
        var vis = j >= i && j < i + pv;
        s.classList.toggle('is-active', j === i);
        s.setAttribute('aria-hidden', String(!vis));
      });
      gotos.forEach(function (g) {
        var on = parseInt(g.getAttribute('data-goto'), 10) === i;
        g.classList.toggle('is-active', on);
        g.setAttribute('aria-current', on ? 'true' : 'false');
      });
      counts.forEach(function (c) { c.textContent = pad(i + 1) + ' / ' + pad(m + 1); });
      caps.forEach(function (c) { c.textContent = slides[i].getAttribute('data-caption') || ''; });
      if (bar) bar.style.transform = 'scaleX(' + ((i + 1) / (m + 1)) + ')';
      if (!loop) {
        prevs.forEach(function (b) { b.disabled = i === 0; });
        nexts.forEach(function (b) { b.disabled = i === m; });
      }
      if (byUser) restart();
    };

    prevs.forEach(function (b) { b.addEventListener('click', function () { go(i - 1, true); }); });
    nexts.forEach(function (b) { b.addEventListener('click', function () { go(i + 1, true); }); });
    gotos.forEach(function (g) { g.addEventListener('click', function () { go(parseInt(g.getAttribute('data-goto'), 10), true); }); });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { go(i - 1, true); e.preventDefault(); }
      if (e.key === 'ArrowRight') { go(i + 1, true); e.preventDefault(); }
    });

    // Swipe / drag (touch keeps vertical page scroll via touch-action: pan-y)
    var startX = 0, startY = 0, dx = 0, dragging = false;
    viewport.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true; dx = 0; startX = e.clientX; startY = e.clientY;
      viewport.classList.add('is-dragging');
      hold = true;
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      dx = e.clientX - startX;
      if (Math.abs(e.clientY - startY) > Math.abs(dx) && e.pointerType !== 'mouse') return;
      var atEdge = !loop && ((i === 0 && dx > 0) || (i === maxIndex() && dx < 0));
      render(atEdge ? dx * 0.3 : dx);
    });
    var end = function () {
      if (!dragging) return;
      dragging = false; hold = false;
      viewport.classList.remove('is-dragging');
      var limit = Math.min(80, viewport.clientWidth * 0.12);
      if (dx < -limit) go(i + 1, true);
      else if (dx > limit) go(i - 1, true);
      else render();
    };
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
    viewport.addEventListener('dragstart', function (e) { e.preventDefault(); });

    // Autoplay: restarts after each user action, pauses while dragging, during
    // keyboard focus and in hidden tabs; off for reduced motion.
    function restart() {
      if (!delay || reduceMotion) return;
      clearInterval(timer);
      timer = setInterval(function () { if (!hold && !document.hidden) go(i + 1); }, delay);
    }
    root.addEventListener('focusin', function (e) {
      try { hold = e.target.matches(':focus-visible'); } catch (err) { hold = false; }
    });
    root.addEventListener('focusout', function () { hold = false; });

    window.addEventListener('resize', function () { go(i); });
    go(0);
    restart();
  }
  document.querySelectorAll('[data-carousel]').forEach(initCarousel);

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { if (!document.body.hasAttribute('data-defer-reveal')) initReveal(); });
  } else if (!document.body.hasAttribute('data-defer-reveal')) {
    initReveal();
  }
})();
