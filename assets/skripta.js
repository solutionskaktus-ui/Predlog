/* MAGMEDIA: navigacija, otkrivanje pri skrolu, zaglavlje, traka medija, video, lupa za omote */
(function () {
  'use strict';

  var mirno = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- mobilna navigacija ---------- */
  var prekidac = document.querySelector('.nav-prekidac');
  var nav = document.getElementById('glavna-nav');
  if (prekidac && nav) {
    prekidac.addEventListener('click', function () {
      var otvorena = nav.classList.toggle('otvorena');
      prekidac.setAttribute('aria-expanded', otvorena ? 'true' : 'false');
      prekidac.setAttribute('aria-label', otvorena ? 'Zatvori meni' : 'Otvori meni');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('otvorena');
        prekidac.setAttribute('aria-expanded', 'false');
        prekidac.setAttribute('aria-label', 'Otvori meni');
      }
    });
  }

  /* ---------- otkrivanje sekcija pri skrolu ---------- */
  var zaOtkrivanje = document.querySelectorAll('.otkrij');
  if ('IntersectionObserver' in window) {
    var posmatrac = new IntersectionObserver(function (unosi) {
      unosi.forEach(function (u) {
        if (u.isIntersecting) {
          u.target.classList.add('vidljiv');
          posmatrac.unobserve(u.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    zaOtkrivanje.forEach(function (el) { posmatrac.observe(el); });
  } else {
    zaOtkrivanje.forEach(function (el) { el.classList.add('vidljiv'); });
  }

  /* ---------- zaglavlje dobija staklo pri skrolu ---------- */
  var zaglavlje = document.querySelector('.zaglavlje');
  if (zaglavlje) {
    var zakazano = false;
    var osveziZaglavlje = function () {
      zaglavlje.classList.toggle('skrolovano', window.scrollY > 12);
      zakazano = false;
    };
    window.addEventListener('scroll', function () {
      if (!zakazano) { zakazano = true; window.requestAnimationFrame(osveziZaglavlje); }
    }, { passive: true });
    osveziZaglavlje();
  }

  /* ---------- traka medija usporava kad je čitaš ---------- */
  var okvirTrake = document.querySelector('.tm-okvir');
  var pojas = document.querySelector('.tm-pojas');
  if (okvirTrake && pojas && !mirno && typeof pojas.getAnimations === 'function') {
    var brzina = function (vrednost) {
      pojas.getAnimations().forEach(function (a) {
        if (typeof a.updatePlaybackRate === 'function') { a.updatePlaybackRate(vrednost); }
        else { a.playbackRate = vrednost; }
      });
    };
    okvirTrake.addEventListener('mouseenter', function () { brzina(0.3); });
    okvirTrake.addEventListener('mouseleave', function () { brzina(1); });
    okvirTrake.addEventListener('focusin', function () { brzina(0.3); });
    okvirTrake.addEventListener('focusout', function () { brzina(1); });
  }

  /* ---------- video se pauzira van ekrana ---------- */
  var heroVideo = document.querySelector('.hero-video video');
  if (heroVideo && 'IntersectionObserver' in window) {
    var cuvarVidea = new IntersectionObserver(function (unosi) {
      unosi.forEach(function (u) {
        if (u.isIntersecting) {
          var obecanje = heroVideo.play();
          if (obecanje && obecanje.catch) { obecanje.catch(function () {}); }
        } else {
          heroVideo.pause();
        }
      });
    }, { threshold: 0.15 });
    cuvarVidea.observe(heroVideo);
  }

  /* ---------- lupa: klik na omot otvara veći prikaz ---------- */
  var omoti = document.querySelectorAll('.galerija-omoti .omot-dugme');
  if (omoti.length && typeof HTMLDialogElement === 'function') {
    var lupa = document.createElement('dialog');
    lupa.className = 'lupa';
    lupa.innerHTML = '<button type="button" class="lupa-zatvori" aria-label="Zatvori prikaz">×</button>';
    document.body.appendChild(lupa);
    var slikaLupe = null;

    omoti.forEach(function (dugme) {
      dugme.addEventListener('click', function () {
        var slika = dugme.querySelector('img');
        if (!slika) { return; }
        if (!slikaLupe) {
          slikaLupe = document.createElement('img');
          lupa.appendChild(slikaLupe);
        }
        slikaLupe.src = slika.currentSrc || slika.src;
        slikaLupe.alt = slika.alt || 'Uvećan prikaz omota';
        lupa.showModal();
      });
    });

    lupa.querySelector('.lupa-zatvori').addEventListener('click', function () { lupa.close(); });
    lupa.addEventListener('click', function (e) {
      if (e.target === lupa) { lupa.close(); }
    });
  }
})();
