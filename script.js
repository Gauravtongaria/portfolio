// Scale the fixed 1440px canvas down to fit narrower viewports
(function () {
  var page = document.getElementById('page');
  function fitPage() {
    var scale = Math.min(1, document.documentElement.clientWidth / 1440);
    page.style.zoom = scale < 1 ? scale : '';
  }
  fitPage();
  window.addEventListener('resize', fitPage);
})();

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
