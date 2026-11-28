/* ============================================================
   NEW ESTATE HOUSING — MAIN JAVASCRIPT FILE
   ============================================================ */

(function () {
  'use strict';

  /* 1. PRELOADER HIDE ON PAGE LOAD */
  window.addEventListener('load', function () {
    var preloader = document.getElementById('preloader');
    if (preloader) {
      setTimeout(function () {
        preloader.classList.add('hide');
      }, 600);
    }
  });

  /* 2. AOS SCROLL ANIMATION INIT */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
  }

  /* 3. MOBILE NAVIGATION TOGGLE */
  var hamburger = document.getElementById('hamburger');
  var nav = document.getElementById('nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      nav.classList.toggle('open');
      hamburger.classList.toggle('active');
    });

    var navLinks = nav.querySelectorAll('a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        nav.classList.remove('open');
        hamburger.classList.remove('active');
      });
    }
  }

  /* 4. HEADER SCROLL SHADOW + SCROLL TOP BTN */
  var header = document.getElementById('header');
  var scrollTopBtn = document.getElementById('scrollTop');

  window.addEventListener('scroll', function () {
    var y = window.scrollY;

    if (header) {
      if (y > 50) { /* 50px scroll hone pe white ho jayega */
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    if (scrollTopBtn) {
      if (y > 500) {
        scrollTopBtn.classList.add('show');
      } else {
        scrollTopBtn.classList.remove('show');
      }
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 5. FOOTER YEAR AUTO UPDATE */
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* 6. PARTNER FORM SUBMIT */
  var partnerForm = document.getElementById('partnerForm');
  var partnerMsg = document.getElementById('partnerMsg');

  if (partnerForm && partnerMsg) {
    partnerForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(partnerForm);
      var name = formData.get('name') || 'Partner';
      partnerMsg.textContent = 'Thank you, ' + name + '! Your channel partner enquiry has been noted. We will connect with you shortly.';
      partnerMsg.style.color = '#2ecc71';
      partnerForm.reset();
      setTimeout(function () { partnerMsg.textContent = ''; }, 6000);
    });
  }

  /* 7. CONTACT FORM SUBMIT */
  var contactForm = document.getElementById('contactForm');
  var contactMsg = document.getElementById('contactMsg');

  if (contactForm && contactMsg) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var formData = new FormData(contactForm);
      var name = formData.get('name') || 'there';
      contactMsg.textContent = 'Thank you, ' + name + '! Your message has been received. Our team will contact you soon.';
      contactMsg.style.color = '#2ecc71';
      contactForm.reset();
      setTimeout(function () { contactMsg.textContent = ''; }, 6000);
    });
  }

  /* 8. SMOOTH SCROLL FOR ANCHOR LINKS */
  var anchors = document.querySelectorAll('a[href^="#"]');
  for (var j = 0; j < anchors.length; j++) {
    anchors[j].addEventListener('click', function (e) {
      var href = this.getAttribute('href');
      if (href && href !== '#') {
        var target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          var headerHeight = 80;
          var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
          window.scrollTo({ top: top, behavior: 'smooth' });
        }
      }
    });
  }

  /* 9. CONSOLE MESSAGE */
  console.log('%c✅ New Estate Housing website loaded successfully!', 'color:#2ecc71; font-size:14px; font-weight:bold;');

})();