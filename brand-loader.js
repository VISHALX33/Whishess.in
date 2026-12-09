/* Whishess branded loading screen
 * A gold gift box draws itself, the ribbon ties into a bow, then the
 * "whishess" wordmark appears and the curtain lifts.
 * - Include synchronously right after <body> (not defer/async) so it covers the page before first paint.
 * - Plays once per browser session; skipped for prefers-reduced-motion.
 * - Never blocks longer than MAX_MS, even if the page is slow to load.
 */
(function () {
  var KEY = 'wf_loader_seen';
  var MIN_MS = 2300;  // let the animation finish
  var MAX_MS = 4500;  // hard cap

  try {
    if (sessionStorage.getItem(KEY)) return;
    sessionStorage.setItem(KEY, '1');
  } catch (e) { /* storage blocked: still show once */ }
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var css = '' +
    '#wf-loader{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;' +
      'background:radial-gradient(ellipse at 50% 42%,#21152b 0%,#120c18 62%);transition:opacity .7s cubic-bezier(.22,.61,.36,1),transform .9s cubic-bezier(.16,1,.3,1),visibility 0s linear .9s}' +
    '#wf-loader.wf-out{opacity:0;transform:translateY(-3%) scale(1.04);visibility:hidden}' +
    '#wf-loader svg{width:min(200px,48vw);height:auto;overflow:visible;filter:drop-shadow(0 10px 30px rgba(201,169,110,.25))}' +
    '#wf-loader .s{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1}' +
    '#wf-loader .box{stroke:#C9A96E;stroke-width:1.6;animation:wfDraw .7s cubic-bezier(.65,0,.35,1) forwards}' +
    '#wf-loader .lid{animation-delay:.15s}' +
    '#wf-loader .rib{stroke:#e7cf9f;stroke-width:2.6;animation:wfDraw .45s cubic-bezier(.65,0,.35,1) forwards}' +
    '#wf-loader .rv{animation-delay:.7s}#wf-loader .rh{animation-delay:.85s}' +
    '#wf-loader .bow{stroke:#F2D9D0;stroke-width:2.4;animation:wfDraw .55s cubic-bezier(.65,0,.35,1) forwards}' +
    '#wf-loader .bl{animation-delay:1.1s}#wf-loader .br{animation-delay:1.2s}' +
    '#wf-loader .tail{stroke:#F2D9D0;stroke-width:2.2;animation:wfDraw .35s ease-out forwards}' +
    '#wf-loader .tl{animation-delay:1.45s}#wf-loader .tr{animation-delay:1.5s}' +
    '#wf-loader .knot{fill:#C9A96E;transform-origin:60px 40px;transform:scale(0);animation:wfPop .45s cubic-bezier(.34,1.56,.64,1) 1.55s forwards}' +
    '#wf-loader .spark{fill:#f3e2bf;opacity:0;transform-origin:center;transform-box:fill-box;animation:wfSpark .9s ease-out forwards}' +
    '#wf-loader .sp1{animation-delay:1.7s}#wf-loader .sp2{animation-delay:1.8s}#wf-loader .sp3{animation-delay:1.9s}' +
    '#wf-loader .wf-l-word{font-family:"Cormorant Garamond",Georgia,serif;font-weight:300;font-size:clamp(26px,6vw,38px);letter-spacing:.5em;color:#C9A96E;' +
      'opacity:0;transform:translateY(10px);padding-left:.5em;animation:wfWord .9s cubic-bezier(.16,1,.3,1) 1.6s forwards}' +
    '#wf-loader .wf-l-word span{font-style:italic;color:#F2D9D0}' +
    '#wf-loader .wf-l-line{width:0;height:1px;background:linear-gradient(90deg,transparent,#C9A96E,transparent);animation:wfLine .8s ease-out 1.8s forwards}' +
    '@keyframes wfDraw{to{stroke-dashoffset:0}}' +
    '@keyframes wfPop{to{transform:scale(1)}}' +
    '@keyframes wfSpark{0%{opacity:0;transform:scale(.2)}40%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.4) rotate(45deg)}}' +
    '@keyframes wfWord{to{opacity:1;transform:none;letter-spacing:.14em;padding-left:.14em}}' +
    '@keyframes wfLine{to{width:min(160px,40vw)}}' +
    'html.wf-loading,html.wf-loading body{overflow:hidden}';

  var style = document.createElement('style');
  style.id = 'wf-loader-css';
  style.textContent = css;
  document.head.appendChild(style);

  var el = document.createElement('div');
  el.id = 'wf-loader';
  el.setAttribute('role', 'status');
  el.setAttribute('aria-label', 'Loading Whishess');
  el.innerHTML =
    '<svg viewBox="0 0 120 120" aria-hidden="true">' +
      // box body + lid
      '<rect class="s box" pathLength="1" x="28" y="60" width="64" height="44" rx="2"/>' +
      '<rect class="s box lid" pathLength="1" x="22" y="46" width="76" height="14" rx="2"/>' +
      // ribbon: vertical over lid+body, horizontal band round the body
      '<path class="s rib rv" pathLength="1" d="M60 46 V104"/>' +
      '<path class="s rib rh" pathLength="1" d="M28 80 H92"/>' +
      // bow loops
      '<path class="s bow bl" pathLength="1" d="M60 41 C50 28 33 29 36 38 C38 45 50 45 60 41"/>' +
      '<path class="s bow br" pathLength="1" d="M60 41 C70 28 87 29 84 38 C82 45 70 45 60 41"/>' +
      // tails
      '<path class="s tail tl" pathLength="1" d="M59 42 C55 47 51 50 46 54"/>' +
      '<path class="s tail tr" pathLength="1" d="M61 42 C65 47 69 50 74 54"/>' +
      // knot
      '<circle class="knot" cx="60" cy="41" r="4"/>' +
      // sparkles
      '<path class="spark sp1" d="M22 28 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z"/>' +
      '<path class="spark sp2" d="M98 22 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2z"/>' +
      '<path class="spark sp3" d="M102 70 l1 2.6 2.6 1 -2.6 1 -1 2.6 -1 -2.6 -2.6 -1 2.6 -1z"/>' +
    '</svg>' +
    '<div class="wf-l-word">whish<span>ess</span></div>' +
    '<div class="wf-l-line"></div>';

  document.documentElement.classList.add('wf-loading');
  (document.body || document.documentElement).appendChild(el);

  var start = Date.now(), done = false;
  function hide() {
    if (done) return;
    done = true;
    el.classList.add('wf-out');
    document.documentElement.classList.remove('wf-loading');
    setTimeout(function () {
      if (el.parentNode) el.parentNode.removeChild(el);
      if (style.parentNode) style.parentNode.removeChild(style);
    }, 1000);
  }
  function whenReady() {
    setTimeout(hide, Math.max(0, MIN_MS - (Date.now() - start)));
  }
  if (document.readyState === 'complete') whenReady();
  else window.addEventListener('load', whenReady);
  setTimeout(hide, MAX_MS);
  // Tap/click or Esc skips it
  el.addEventListener('click', hide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
})();
