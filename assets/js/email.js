/*
 * email.js — contact-address obfuscation.
 *
 * The address never appears in the HTML source (or in this file) as a
 * plain string, so naive scrapers harvesting mailto: links or
 * user@domain patterns come up empty. It is assembled at runtime and
 * wired onto every element carrying a `data-email` attribute:
 *
 *   <a data-email>Email</a>         -> gets a mailto: href
 *   <a data-email="text">Email</a>  -> gets a mailto: href AND its text
 *                                      replaced with the address
 */
(function () {
  'use strict';

  var user = ['tca', 'tnoc'].join('').split('').reverse().join('');
  var host = ['blo', 'zanod'].join('') + String.fromCharCode(46) + 'me';
  var addr = user + String.fromCharCode(64) + host;
  var scheme = ['ma', 'il', 'to'].join('') + String.fromCharCode(58);

  function wire() {
    var nodes = document.querySelectorAll('[data-email]');
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].setAttribute('href', scheme + addr);
      if (nodes[i].getAttribute('data-email') === 'text') {
        nodes[i].textContent = addr;
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', wire);
  } else {
    wire();
  }
})();
