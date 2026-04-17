/* ============================================
   VIVEK PAYLA — PORTFOLIO JAVASCRIPT
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ------------------------------------------
     SMOOTH SCROLL NAVIGATION
     Nav links -> section IDs
     About    -> #about
     Projects -> #projects
     Certs    -> #certs
     Contact  -> #contact
  ------------------------------------------ */
  const navLinks = document.querySelectorAll('.nav-links a[data-target]');

  navLinks.forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = link.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);

      if (targetEl) {
        const offset = 24; // px breathing room from top
        const top = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

  /* ------------------------------------------
     ACTIVE NAV HIGHLIGHT ON SCROLL
     Highlights the current section's nav link
  ------------------------------------------ */
  const sections = ['about', 'certs', 'projects', 'contact'];

  function getActiveSection() {
    for (var i = sections.length - 1; i >= 0; i--) {
      var el = document.getElementById(sections[i]);
      if (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top <= 120) {
          return sections[i];
        }
      }
    }
    return sections[0];
  }

  function updateActiveLink() {
    var active = getActiveSection();
    navLinks.forEach(function (link) {
      if (link.getAttribute('data-target') === active) {
        link.style.color = '#fff';
        link.style.opacity = '1';
      } else {
        link.style.color = '';
        link.style.opacity = '';
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  /* ------------------------------------------
     SUBTLE CARD ENTRANCE ANIMATION
     Cards fade + slide up when they scroll into view
  ------------------------------------------ */
  var animatedEls = document.querySelectorAll(
    '.cert-card, .skill-group, .exp-card, .stats-bar, .trail-strip, .about-card'
  );

  // Set initial state
  animatedEls.forEach(function (el) {
    el.style.opacity = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  animatedEls.forEach(function (el) {
    observer.observe(el);
  });

  /* ------------------------------------------
     STAGGER ANIMATION FOR GRIDS
     Slightly delays each card for a cascade effect
  ------------------------------------------ */
  var certCards = document.querySelectorAll('.cert-card');
  certCards.forEach(function (card, i) {
    card.style.transitionDelay = (i * 0.07) + 's';
  });

  var skillGroups = document.querySelectorAll('.skill-group');
  skillGroups.forEach(function (group, i) {
    group.style.transitionDelay = (i * 0.06) + 's';
  });

});
