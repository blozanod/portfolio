/*
 * popups.js — opens a project's popup when the address ends in its name.
 *
 * Every project link is a plain link such as #burst, so a popup can be shared
 * (blozanod.me/#burst) and the Back button closes it.
 */
(function () {
  'use strict';

  var openedHere = false;

  function popupFor(hash) {
    var el = hash.length > 1 && document.getElementById(decodeURIComponent(hash.slice(1)));
    return el && el.matches('dialog.popup') ? el : null;
  }

  function follow() {
    var wanted = popupFor(location.hash);
    document.querySelectorAll('dialog.popup[open]').forEach(function (d) {
      if (d !== wanted) d.close();
    });
    if (wanted && !wanted.open) {
      wanted.showModal();
      wanted.scrollTop = 0;
    }
  }

  // Closing takes the name out of the address again.
  document.querySelectorAll('dialog.popup').forEach(function (d) {
    d.addEventListener('close', function () {
      if (popupFor(location.hash) !== d) return;
      if (openedHere) history.back();
      else history.replaceState(null, '', location.pathname + location.search);
      openedHere = false;
    });
    d.addEventListener('click', function (e) {
      if (e.target === d) d.close();
    });
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#"]');
    if (link && popupFor(link.hash)) openedHere = true;
  });

  // Start loading a popup's picture as soon as someone points at its link.
  document.addEventListener('pointerover', function (e) {
    var link = e.target.closest('a[href^="#"]');
    var popup = link && popupFor(link.hash);
    if (popup) popup.querySelectorAll('img[loading]').forEach(function (i) { i.loading = 'eager'; });
  });

  window.addEventListener('hashchange', follow);
  follow();
})();
