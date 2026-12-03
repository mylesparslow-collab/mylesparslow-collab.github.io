/* Off the Shelf: the three cats, drawn as SVG. Simba is black and fluffy, Skippy an orange tabby, Newton orange and white. */
(function () {
  'use strict';
  var FUR = {
    simba: { fur: '#231f22', dark: '#151214', belly: '', eye: '#ffd23f', pupil: '#17120f', ink: '#0b0909', fluffy: true },
    skippy: { fur: '#f08a24', dark: '#c4611a', belly: '', eye: '#17120f', stripes: true, ink: '#17120f' },
    newton: { fur: '#f6a04a', dark: '#d9772a', belly: '#fffaf0', eye: '#17120f', socks: true, ink: '#17120f' }
  };
  function catSVG(k) {
    var f = FUR[k], I = f.ink, s = 'stroke="' + I + '" stroke-width="3" stroke-linejoin="round"';
    var leg = function (x, cls, fill) {
      return '<g class="leg ' + cls + '"><rect x="' + x + '" y="60" width="12" height="29" rx="6" fill="' + fill + '" ' + s + '/>' +
        (f.socks ? '<rect x="' + (x + 1.5) + '" y="78" width="9" height="9.5" rx="4.5" fill="#fffaf0"/>' : '') + '</g>';
    };
    var tailW = f.fluffy ? 15 : 10;
    var eye = function (x) {
      return '<ellipse cx="' + x + '" cy="35" rx="' + (f.fluffy ? 4.6 : 3.6) + '" ry="4.8" fill="' + f.eye + '"' + (f.fluffy ? ' stroke="' + I + '" stroke-width="1.5"' : '') + '/>' +
        (f.fluffy ? '<ellipse cx="' + x + '" cy="35" rx="1.5" ry="4" fill="' + f.pupil + '"/>' : '<circle cx="' + (x + 1.2) + '" cy="33.4" r="1.2" fill="#fff"/>') +
        '<rect class="lid" x="' + (x - 5.5) + '" y="29" width="11" height="11" rx="3" fill="' + f.fur + '"/>';
    };
    return '<svg viewBox="0 0 118 92"><g class="flip"><g class="bob">' +
      '<g class="tail"><path d="M26 58C6 58 0 36 13 20" fill="none" stroke="' + I + '" stroke-width="' + (tailW + 6) + '" stroke-linecap="round"/>' +
      '<path d="M26 58C6 58 0 36 13 20" fill="none" stroke="' + f.fur + '" stroke-width="' + tailW + '" stroke-linecap="round"/>' +
      (f.socks ? '<path d="M8.5 27C9.5 24 11 22 13 20" fill="none" stroke="#fffaf0" stroke-width="' + tailW + '" stroke-linecap="round"/>' : '') + '</g>' +
      leg(31, 'b', f.dark) + leg(74, 'a', f.dark) +
      '<ellipse cx="56" cy="56" rx="35" ry="' + (f.fluffy ? 22 : 19.5) + '" fill="' + f.fur + '" ' + s + '/>' +
      (f.fluffy ? '<path d="M30 70q5 9 10 0q5 9 10 0q5 9 10 0q5 9 10 0q5 9 10 0" fill="' + f.fur + '" ' + s + '/><circle cx="78" cy="56" r="13" fill="' + f.fur + '" ' + s + '/><path d="M67 62q11 6 22-2" fill="none" stroke="#4a4247" stroke-width="2" stroke-linecap="round"/>' : '') +
      (f.belly ? '<path d="M38 70q18 9 40 0q-18 -7 -40 0z" fill="' + f.belly + '"/><circle cx="80" cy="60" r="9" fill="' + f.belly + '"/>' : '') +
      (f.stripes ? '<path d="M40 39v11M50 37v12M60 37v12M70 39v10" fill="none" stroke="' + f.dark + '" stroke-width="4" stroke-linecap="round"/>' : '') +
      leg(42, 'a', f.fur) + leg(83, 'b paw', f.fur) +
      '<path d="M76 24L77 3L92 15z M96 15L109 2L110 24z" fill="' + f.fur + '" ' + s + '/>' +
      '<path d="M80 19L80.500 9L87 15z M100 15L106 9L107 19z" fill="#ff9db0"/>' +
      '<circle cx="93" cy="36" r="20" fill="' + f.fur + '" ' + s + '/>' +
      (f.belly ? '<ellipse cx="93" cy="45" rx="10.5" ry="8.5" fill="' + f.belly + '"/>' : '') +
      (f.stripes ? '<path d="M88 18v6M93 17v7M98 18v6" fill="none" stroke="' + f.dark + '" stroke-width="3" stroke-linecap="round"/>' : '') +
      eye(86) + eye(100) +
      '<path d="M90.500 41.500h5l-2.500 3z" fill="#ff7d96" stroke="' + I + '" stroke-width="1"/>' +
      '<path d="M93 44.500v2.500q-3 3.500 -6 1M93 47q3 3.500 6 1" fill="none" stroke="' + (f.fluffy ? '#8a7f86' : I) + '" stroke-width="1.6" stroke-linecap="round"/>' +
      '<path d="M78 42l-9-2M78 45.500l-9 2M108 42l9-2M108 45.500l9 2" fill="none" stroke="' + (f.fluffy ? '#cfc6cc' : I) + '" stroke-width="1.3" stroke-linecap="round"/>' +
      '</g></g></svg>';
  }
  window.qCat = catSVG;
})();
