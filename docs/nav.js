// Keeps the top menu on one row: links that don't fit move into a "More" dropdown.
(function () {
  var nav = document.querySelector('header .nav-links');
  if (!nav) return;

  var style = document.createElement('style');
  style.textContent =
    'header .nav-links { flex: 1; min-width: 0; flex-wrap: nowrap; white-space: nowrap; align-items: center; justify-content: flex-start; }' +
    'header .nav-links > li:first-child { margin-left: auto; }' +
    '.nav-more { position: relative; }' +
    '.nav-more[hidden] { display: none; }' +
    '.nav-more > button { font: inherit; color: inherit; background: none; border: 1px solid #555; border-radius: 4px; padding: 4px 10px; cursor: pointer; }' +
    '.nav-more > ul { position: absolute; right: 0; top: calc(100% + 8px); z-index: 1001; list-style: none; min-width: 180px; padding: 4px 0; background: #1e1e1e; border: 1px solid #555; border-radius: 4px; }' +
    '.nav-more > ul[hidden] { display: none; }' +
    '.nav-more > ul a { display: block; padding: 10px 16px; }';
  document.head.appendChild(style);

  var links = Array.prototype.slice.call(nav.children);
  var more = document.createElement('li');
  more.className = 'nav-more';
  more.innerHTML = '<button type="button" aria-expanded="false">More</button><ul hidden></ul>';
  var button = more.firstChild;
  var menu = more.lastChild;

  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }

  function fit() {
    setOpen(false);
    links.forEach(function (li) { nav.appendChild(li); });
    nav.appendChild(more);
    more.hidden = true;
    if (nav.scrollWidth <= nav.clientWidth) return;
    more.hidden = false;
    // Move links into the menu, last first, until the row fits.
    for (var i = links.length - 1; i >= 0 && nav.scrollWidth > nav.clientWidth; i--) {
      menu.insertBefore(links[i], menu.firstChild);
    }
    // The first link left in the row (or the button) sits against the right edge.
    nav.firstElementChild.style.marginLeft = 'auto';
  }

  button.addEventListener('click', function () { setOpen(menu.hidden); });
  document.addEventListener('click', function (e) { if (!more.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', fit);
  if (document.fonts) document.fonts.ready.then(fit);
  fit();
})();
