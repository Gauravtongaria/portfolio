// Typewriter effect on the hero highlight
(function () {
  var words = ['business impact', 'measurable outcomes', 'seamless workflows'];
  var el = document.getElementById('typed');
  var wordIdx = 0, charIdx = words[0].length, deleting = false;

  function tick() {
    var word = words[wordIdx];
    if (deleting) {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        wordIdx = (wordIdx + 1) % words.length;
        setTimeout(tick, 400);
      } else {
        setTimeout(tick, 45);
      }
    } else {
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, 2200);
      } else {
        setTimeout(tick, 90);
      }
    }
  }
  setTimeout(function () { deleting = true; tick(); }, 2200);
})();

// Copy-to-clipboard for phone / email
document.querySelectorAll('.copy').forEach(function (el) {
  function doCopy() {
    navigator.clipboard.writeText(el.dataset.copy).then(function () {
      var field = el.closest('.ccard-field') || el.parentElement;
      var old = field.querySelector('.copied-chip');
      if (old) old.remove();
      var chip = document.createElement('span');
      chip.className = 'copied-chip';
      chip.textContent = 'Copied!';
      field.appendChild(chip);
      chip.addEventListener('animationend', function () { chip.remove(); });
    });
  }
  el.addEventListener('click', doCopy);
  el.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); doCopy(); }
  });
});

// Back to top
document.getElementById('backToTop').addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Active nav link on scroll
var navLinks = document.querySelectorAll('.header-nav a');
var sections = ['home', 'about', 'work'].map(function (id) {
  return document.getElementById(id);
});
function updateActive() {
  var current = 'home';
  sections.forEach(function (sec) {
    if (sec && sec.getBoundingClientRect().top <= 120) current = sec.id;
  });
  navLinks.forEach(function (a) {
    a.classList.toggle('active', a.dataset.section === current);
  });
}
window.addEventListener('scroll', updateActive, { passive: true });
updateActive();

// Contact panel
(function () {
  var modal = document.getElementById('contactModal');
  if (!modal || typeof modal.showModal !== 'function') return;  // old browsers: link falls back to #connect
  var opener = null;
  document.querySelectorAll('[data-open-contact]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault(); opener = btn; modal.showModal();
    });
  });
  modal.querySelectorAll('[data-close-contact]').forEach(function (b) {
    b.addEventListener('click', function () { modal.close(); });
  });
  modal.addEventListener('click', function (e) {  // close only on clicks outside the panel
    if (e.target !== modal) return;
    var r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener('close', function () { if (opener) opener.focus(); });
})();

// Certificate viewer
(function () {
  var modal = document.getElementById('certModal');
  if (!modal || typeof modal.showModal !== 'function') return;
  var img = document.getElementById('certImg'), title = document.getElementById('certTitle');
  var dl = document.getElementById('certDownload'), verify = document.getElementById('certVerify');
  var opener = null;
  document.querySelectorAll('[data-cert-src]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      opener = btn;
      img.src = btn.dataset.certSrc;
      img.alt = btn.dataset.certTitle + ' certificate';
      title.textContent = btn.dataset.certTitle;
      dl.href = btn.dataset.certSrc;
      dl.setAttribute('download', 'Gaurav-Tongaria-' + btn.dataset.certSrc.split('/').pop());
      verify.href = btn.dataset.certVerify;
      modal.showModal();
    });
  });
  modal.querySelector('[data-close-cert]').addEventListener('click', function () { modal.close(); });
  modal.addEventListener('click', function (e) {
    if (e.target !== modal) return;
    var r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener('close', function () { if (opener) opener.focus(); });
})();
