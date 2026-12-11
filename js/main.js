(function () {
  'use strict';

  /* ---------- Projects (from data/projects.js) ---------- */

  var projects = (window.PROJECTS || []).filter(function (p) { return !p.hidden; });

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function isExternal(url) {
    return /^https?:\/\//.test(url);
  }

  function link(item, className) {
    var a = el('a', className, item.label);
    a.href = item.url;
    if (isExternal(item.url) || /\.(pdf|pptx?)$/i.test(item.url)) {
      a.target = '_blank';
      a.rel = 'noopener';
    }
    return a;
  }

  function linksList(p) {
    var wrap = el('div', 'p-links');
    (p.links || []).forEach(function (l, i) {
      wrap.appendChild(link(l, i === 0 ? 'p-link p-link-main' : 'p-link'));
    });
    return wrap;
  }

  function cover(p, eager) {
    var c = p.cover || {};
    var first = (p.links || [])[0];
    var box = el(first ? 'a' : 'div', 'cover');
    if (first) {
      box.href = first.url;
      if (isExternal(first.url)) { box.target = '_blank'; box.rel = 'noopener'; }
      box.setAttribute('aria-label', p.title + ': ' + first.label);
    }
    box.style.setProperty('--cover-bg', c.bg || 'var(--ink)');
    box.style.setProperty('--cover-fg', c.fg || 'var(--paper)');

    if (c.image) {
      var img = el('img');
      img.src = c.image;
      img.alt = c.alt || '';
      img.loading = eager ? 'eager' : 'lazy';
      img.decoding = 'async';
      box.classList.add('cover-image');
      box.appendChild(img);
    } else {
      box.classList.add('cover-type');
      box.appendChild(el('span', 'cover-text', c.text || p.title));
      if (c.variant === 'slab') box.appendChild(slab(p));
      if (c.variant === 'browser') box.appendChild(browser());
    }
    return box;
  }

  // A graded-card slab: label on top, a zoomed-in crop of "art" below.
  function slab(p) {
    var s = el('div', 'slab');
    s.setAttribute('aria-hidden', 'true');
    var label = el('div', 'slab-label');
    var left = el('div', 'slab-name');
    left.appendChild(el('span', null, p.title));
    left.appendChild(el('span', 'slab-sub', 'Pokémon, set, illustrator'));
    var grade = el('div', 'slab-grade');
    grade.appendChild(el('span', 'slab-sub', 'Gem Mint'));
    grade.appendChild(el('b', null, '10'));
    label.appendChild(left);
    label.appendChild(grade);
    s.appendChild(label);
    s.appendChild(el('div', 'slab-window'));
    return s;
  }

  // A sketched browser window: a ghost of a business site's home page.
  function browser() {
    var w = el('div', 'ghost');
    w.setAttribute('aria-hidden', 'true');
    w.innerHTML =
      '<div class="ghost-bar"><i></i><i></i><i></i><span></span></div>' +
      '<div class="ghost-page">' +
        '<div class="ghost-nav"><b></b><span></span><span></span><span></span><span></span><em></em></div>' +
        '<div class="ghost-hero">' +
          '<div class="ghost-kick"></div>' +
          '<div class="ghost-h"></div><div class="ghost-h short"></div>' +
          '<div class="ghost-p"></div><div class="ghost-p short"></div>' +
          '<div class="ghost-btns"><em></em><span></span></div>' +
          '<div class="ghost-info"><div></div><div></div><div></div></div>' +
        '</div>' +
        '<div class="ghost-strip"></div>' +
      '</div>';
    return w;
  }

  function featuredCard(p, i) {
    var art = el('article', 'feature');
    art.appendChild(cover(p, i === 0));

    var body = el('div', 'feature-body');

    var main = el('div', 'feature-main');
    main.appendChild(el('h3', 'feature-title', p.title));
    main.appendChild(el('p', 'feature-summary', p.summary));
    if (p.highlights && p.highlights.length) {
      var ul = el('ul', 'feature-points');
      p.highlights.forEach(function (h) { ul.appendChild(el('li', null, h)); });
      main.appendChild(ul);
    }
    body.appendChild(main);

    var meta = el('dl', 'feature-meta');
    [['Year', p.year], ['Role', p.role], ['Built with', (p.stack || []).join(', ')]]
      .forEach(function (row) {
        if (!row[1]) return;
        var d = el('div');
        d.appendChild(el('dt', null, row[0]));
        d.appendChild(el('dd', null, row[1]));
        meta.appendChild(d);
      });
    body.appendChild(meta);
    body.appendChild(linksList(p));

    art.appendChild(body);
    return art;
  }

  function moreRow(p) {
    var li = el('li', 'more-row');
    li.appendChild(el('p', 'more-year', p.year));
    var main = el('div', 'more-main');
    main.appendChild(el('h4', 'more-name', p.title));
    main.appendChild(el('p', 'more-summary', p.summary));
    if (p.stack && p.stack.length) main.appendChild(el('p', 'more-stack', p.stack.join(', ')));
    li.appendChild(main);
    li.appendChild(linksList(p));
    return li;
  }

  var featuredWrap = document.getElementById('featured');
  var moreWrap = document.getElementById('more');

  // The first featured project runs full width, the rest sit two to a row.
  // If one is left over at the end, it runs full width too.
  var featured = projects.filter(function (p) { return p.featured; });
  featured.forEach(function (p, i) {
    var card = featuredCard(p, i);
    var leftover = i === featured.length - 1 && (featured.length - 1) % 2 === 1;
    if (i === 0 || leftover) card.classList.add('wide');
    featuredWrap.appendChild(card);
  });

  // Non-featured projects are listed in groups, in the order of GROUPS.
  // A project's `group` picks its list; anything else lands in "projects".
  var GROUPS = [
    { id: 'apps', title: 'Apps and sites' },
    { id: 'projects', title: 'Projects' }
  ];
  var rest = projects.filter(function (p) { return !p.featured; });
  GROUPS.forEach(function (g) {
    var items = rest.filter(function (p) {
      var id = GROUPS.some(function (x) { return x.id === p.group; }) ? p.group : 'projects';
      return id === g.id;
    });
    if (!items.length) return;
    moreWrap.appendChild(el('h3', 'more-title', g.title));
    var ul = el('ul', 'more');
    items.forEach(function (p) { ul.appendChild(moreRow(p)); });
    moreWrap.appendChild(ul);
  });

  /* ---------- Theme ---------- */

  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function currentTheme() {
    return root.getAttribute('data-theme') || (media.matches ? 'dark' : 'light');
  }

  function syncToggle() {
    var dark = currentTheme() === 'dark';
    toggle.textContent = dark ? 'Light' : 'Dark';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? '#121417' : '#f6f7f9';
  }

  toggle.addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncToggle();
  });
  if (media.addEventListener) media.addEventListener('change', syncToggle);
  syncToggle();

  /* ---------- Name glitch ---------- */

  var nameEl = document.getElementById('hero-name');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var busy = false;
  function glitch() {
    if (busy || calm.matches) return;
    busy = true;
    nameEl.classList.add('is-glitching');
    setTimeout(function () {
      nameEl.classList.remove('is-glitching');
      busy = false;
    }, 520);
  }
  setTimeout(glitch, 1100);
  nameEl.addEventListener('pointerenter', glitch);
  nameEl.addEventListener('click', glitch);

  /* ---------- Header state ---------- */

  var top = document.querySelector('.top');
  function onScroll() { top.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();
})();
