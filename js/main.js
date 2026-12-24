/* ============================================
   OPTIKA VISAGE, main.js
   Meni, prvi ekran početne, reveal, godina
   ============================================ */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', 'G-D939MT9X6K');
  }
  var KOL = 'visage-kolacici';
  var kolGet = function () { try { return localStorage.getItem(KOL); } catch (e) { return null; } };
  var kolSet = function (v) { try { localStorage.setItem(KOL, v); } catch (e) { /* privatni prozor */ } };
  var gaUcitan = false;
  var ucitajGA = function () {
    return; // proba: bez Google Analytics-a
    gaUcitan = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=G-D939MT9X6K';
    document.head.appendChild(s);
  };
  var kolTraka = document.getElementById('kolacici');
  if (kolGet() === 'da') ucitajGA();
  else if (!kolGet() && kolTraka) kolTraka.hidden = false;
  document.querySelectorAll('[data-kolacici]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-kolacici');
      kolSet(v);
      if (kolTraka) kolTraka.hidden = true;
      if (v === 'da') ucitajGA();
    });
  });
  document.querySelectorAll('.kolacici-promena').forEach(function (b) {
    b.addEventListener('click', function () { if (kolTraka) kolTraka.hidden = false; });
  });
  function track(method) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'contact_click', { method: method });
    }
  }
  document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
    a.addEventListener('click', function () { track('phone'); });
  });
  document.querySelectorAll('a[href^="viber://"]').forEach(function (a) {
    a.addEventListener('click', function () { track('viber'); });
  });
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
    a.addEventListener('click', function () { track('email'); });
  });
  var nav = document.getElementById('nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('is-scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.querySelector('.nav-menu');
  function closeMenu() {
    menu.classList.remove('is-open');
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Meni';
  }
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var open = menu.classList.toggle('is-open');
      toggle.classList.toggle('is-active', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Zatvori' : 'Meni';
    });
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('is-open') && !menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
    });
  }
  var nh = document.getElementById('pocetna');
  if (nh) {
    try {
      var danNh = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short' }).format(new Date());
      var rdNh = document.getElementById('pocetna-rd'), sbNh = document.getElementById('pocetna-sb');
      if (rdNh && ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(danNh) > -1) rdNh.className = 'nh-danas';
      if (sbNh && danNh === 'Sat') sbNh.className = 'nh-danas';
    } catch (e) {}

    var nhCover = document.querySelector('.nh ~ .cover');
    var nhDalje = document.getElementById('pocetna-dalje');
    if (nhDalje) nhDalje.addEventListener('click', function () {
      if (!nhCover) return;
      window.scrollTo({ top: nhCover.offsetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
  var ka = document.getElementById('klip-anim');
  if (ka && !reduceMotion) {
    var kaKlip = ka.querySelector('.ka-klip'), kaSa = ka.querySelector('.ka-sa'), kaOkvir = ka.querySelector('.ka-okvir');
    var kaOKlip = ka.querySelector('.ka-o-klip'), kaOSa = ka.querySelector('.ka-o-sa'), kaOOkvir = ka.querySelector('.ka-o-okvir'), kaOdraz = ka.querySelector('.ka-odraz');
    var kaCl = function (x) { return Math.max(0, Math.min(1, x)); };
    var kaTik = false;
    var kaCrtaj = function () {
      kaTik = false;
      var r = ka.getBoundingClientRect(), p = kaCl(-r.top / Math.max(1, r.height - window.innerHeight));
      var pad = kaCl(p / .62), e = pad * pad * pad;
      kaKlip.style.transform = 'translateY(' + ((1 - e) * -70).toFixed(2) + 'vh) rotate(' + ((1 - e) * -16).toFixed(2) + 'deg)';
      kaKlip.style.opacity = (kaCl(p * 6) * (1 - kaCl((p - .66) / .1))).toFixed(3);
      var sa = kaCl((p - .64) / .1);
      kaSa.style.opacity = sa.toFixed(3);
      kaOkvir.style.opacity = (1 - kaCl((p - .66) / .1)).toFixed(3);
      if (kaOKlip) {
        kaOKlip.style.transform = kaKlip.style.transform; kaOKlip.style.opacity = kaKlip.style.opacity;
        kaOSa.style.opacity = kaSa.style.opacity; kaOOkvir.style.opacity = kaOkvir.style.opacity;
        kaOdraz.style.transformOrigin = '50% ' + (93.4 + 1.9 * sa).toFixed(2) + '%';
      }
      var t = kaCl((p - .5) / .35), tg = t * t * (3 - 2 * t);
      ka.style.setProperty('--ka', t.toFixed(3));
      ka.style.setProperty('--ka-gur', tg.toFixed(4));
      ka.classList.toggle('tamno', t > .55);
    };
    window.addEventListener('scroll', function () { if (!kaTik) { kaTik = true; requestAnimationFrame(kaCrtaj); } }, { passive: true });
    window.addEventListener('resize', kaCrtaj);
    kaCrtaj();
  }
  var clipPhoto = document.getElementById('clip-photo');
  if (clipPhoto) {
    var segBtns = document.querySelectorAll('.seg-btn');
    segBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var on = btn.getAttribute('data-clip');
        clipPhoto.setAttribute('data-on', on);
        segBtns.forEach(function (b) {
          var active = b === btn;
          b.classList.toggle('is-on', active);
          b.setAttribute('aria-pressed', String(active));
        });
      });
    });
  }
  var katalog = document.getElementById('katalog');
  if (katalog) {
    var fBtns = document.querySelectorAll('[data-filter]');
    var applyFilter = function (f) {
      katalog.querySelectorAll('.wall-item, .gal-model').forEach(function (it) {
        var tags = (it.getAttribute('data-filteri') || '').split(' ');
        it.classList.toggle('is-hidden', f !== 'svi' && tags.indexOf(f) === -1);
      });
      fBtns.forEach(function (b) {
        var on = b.getAttribute('data-filter') === f;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
    };
    fBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var f = b.getAttribute('data-filter');
        applyFilter(f);
        if (history.replaceState) history.replaceState(null, '', f === 'svi' ? location.pathname : '#' + f);
      });
    });
    var h = location.hash.slice(1);
    if (h && document.querySelector('[data-filter="' + h + '"]')) applyFilter(h);
  }
  var lb = document.getElementById('lb');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = lb.querySelector('.lb-img');
    var lbCap = lb.querySelector('.lb-cap');
    var lbCount = lb.querySelector('.lb-count');
    var lbPrev = lb.querySelector('.lb-prev');
    var lbNext = lb.querySelector('.lb-next');
    var group = [], idx = 0, opener = null;
    var preload = function (a) { if (a) { var im = new Image(); im.src = a.getAttribute('href'); } };
    var show = function (i) {
      idx = (i + group.length) % group.length;
      var a = group[idx];
      var cap = a.getAttribute('data-cap') || '';
      lbImg.src = a.getAttribute('href');
      lbImg.alt = cap;
      lbCap.textContent = cap;
      var multi = group.length > 1;
      lbCount.textContent = multi ? (idx + 1) + ' / ' + group.length : '';
      lbPrev.hidden = !multi;
      lbNext.hidden = !multi;
      if (multi) { preload(group[(idx + 1) % group.length]); preload(group[(idx - 1 + group.length) % group.length]); }
    };
    document.querySelectorAll('[data-lb]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        group = Array.prototype.slice.call(document.querySelectorAll('[data-lb="' + a.getAttribute('data-lb') + '"]'));
        opener = a;
        show(group.indexOf(a));
        document.documentElement.classList.add('lb-open');
        lb.showModal();
      });
    });
    document.querySelectorAll('[data-lb-otvori]').forEach(function (b) {
      b.addEventListener('click', function () {
        group = Array.prototype.slice.call(document.querySelectorAll('[data-lb="' + b.getAttribute('data-lb-otvori') + '"]'));
        opener = b;
        show(0);
        document.documentElement.classList.add('lb-open');
        lb.showModal();
      });
    });
    lbPrev.addEventListener('click', function () { show(idx - 1); });
    lbNext.addEventListener('click', function () { show(idx + 1); });
    var cleanup = function () {
      if (!document.documentElement.classList.contains('lb-open')) return;
      document.documentElement.classList.remove('lb-open');
      lbImg.removeAttribute('src');
      if (opener) opener.focus({ preventScroll: true });
    };
    var closeLb = function () { if (lb.open) lb.close(); cleanup(); };
    lb.querySelector('.lb-close').addEventListener('click', closeLb);
    lb.addEventListener('close', cleanup); // Esc zatvara sam dijalog
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
    });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-fig')) closeLb(); });
    var x0 = null, y0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (group.length > 1 && Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(idx + (dx < 0 ? 1 : -1));
    });
  }
  var rokPoziva = function (d) {
    var u = {};
    try {
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Belgrade', weekday: 'short', hour: '2-digit', hourCycle: 'h23' })
        .formatToParts(d || new Date()).forEach(function (x) { u[x.type] = x.value; });
    } catch (e) { /* stari pregledač: ostaje rok od 24 h */ }
    return u.weekday === 'Sun' || (u.weekday === 'Sat' && +u.hour >= 14) ? 'u ponedeljak' : 'u roku od 24 h';
  };
  document.querySelectorAll('.rok-poziva').forEach(function (e) { e.textContent = rokPoziva(); });
  var fd = document.getElementById('fd');
  var futEl = document.getElementById('fut-data');
  if (fd && futEl && typeof fd.showModal === 'function') {
    var FUT = JSON.parse(futEl.textContent);
    var fdImg = fd.querySelector('.fd-img'), fdThumbs = fd.querySelector('.fd-thumbs'), fdColors = fd.querySelector('.fd-colors');
    var fdPrev = fd.querySelector('.fd-prev'), fdNext = fd.querySelector('.fd-next');
    var fdCur = null, fdIdx = 0, fdOpener = null, fdPushed = false, fdDodato = false;
    var fdJos = fd.querySelector('.fd-jos'), fdAdd = fd.querySelector('.fd-add'), fdDone = fd.querySelector('.fd-done');
    var fdCenaTxt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' RSD'; };
    var srcset = function (b) { return b + '-800.webp 800w, ' + b + '-1600.webp 1600w'; };
    var esc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    document.querySelectorAll('[data-fut]').forEach(function (card) {
      card.addEventListener('click', function (e) { e.preventDefault(); fdOpener = card; openFd(card.getAttribute('data-fut'), 'push'); });
    });

    var showFd = function (i) {
      var f = FUT.futrole[fdCur], n = f.slike.length;
      fdIdx = (i + n) % n;
      var b = f.slike[fdIdx];
      fdImg.srcset = srcset(b); fdImg.sizes = '(min-width: 900px) 56vw, 100vw'; fdImg.src = b + '-1600.webp';
      fdImg.alt = f.ime + ', ' + f.pogledi[fdIdx];
      fdThumbs.querySelectorAll('button').forEach(function (t, j) { t.setAttribute('aria-current', j === fdIdx ? 'true' : 'false'); });
      fdPrev.hidden = fdNext.hidden = n < 2;
      fd.querySelector('.fd-tacke').innerHTML = n < 2 ? '' : f.slike.map(function (x, j) { return '<i' + (j === fdIdx ? ' class="on"' : '') + '></i>'; }).join('');
      if (n > 1) { [fdIdx + 1, fdIdx - 1].forEach(function (k) { var im = new Image(); im.src = f.slike[(k + n) % n] + '-1600.webp'; }); }
    };

    var openFd = function (id, hist) {
      var f = FUT.futrole[id];
      if (!f) return;
      var drugaFut = fdCur !== id;  // potvrda "Dodato u korpu" važi samo za futrolu koja je dodata
      fdCur = id;
      fd.querySelector('.op-naslov').textContent = 'Futrola ' + f.naziv;
      fd.querySelector('.fd-opis-n').textContent = f.opis;
      fd.querySelector('.fd-boja').textContent = f.boja;
      fdThumbs.innerHTML = f.slike.length < 2 ? '' : f.slike.map(function (b, j) {
        return '<button type="button" aria-label="' + esc(f.pogledi[j]) + '"><img src="' + b + '-240.webp" alt="" width="240" height="180"></button>';
      }).join('');
      fdThumbs.querySelectorAll('button').forEach(function (t, j) { t.addEventListener('click', function () { showFd(j); }); });
      fdColors.innerHTML = FUT.modeli[f.model].map(function (cid) {
        var c = FUT.futrole[cid];
        var lab = ' title="' + esc(c.boja) + '" aria-label="' + esc(c.boja) + (c.rasprodato ? ', trenutno nema" class="fd-c--nema"' : '"');
        return '<button type="button" data-id="' + cid + '" aria-current="' + (cid === id) + '"' + lab + '><img src="' + c.slike[0] + '-240.webp" alt="" width="240" height="180"></button>';
      }).join('');
      fdColors.querySelectorAll('button').forEach(function (t) { t.addEventListener('click', function () { openFd(t.getAttribute('data-id'), 'replace'); }); });
      var mod = Object.keys(FUT.modeli), od = mod.indexOf(f.model), jos = [];
      for (var q = 1; q < mod.length; q++) {
        var ima = FUT.modeli[mod[(od + q) % mod.length]].filter(function (x) { return !FUT.futrole[x].rasprodato; })[0];
        if (ima) jos.push(ima);
      }
      fdJos.innerHTML = jos.map(function (x) {
        var c = FUT.futrole[x];
        return '<button type="button" data-id="' + x + '"><i><img src="' + c.slike[0] + '-400.webp" alt="" width="400" height="300" loading="lazy" decoding="async"></i><span>' + esc(c.naziv) + '</span></button>';
      }).join('');
      if (drugaFut) fdJos.scrollLeft = 0;
      fd.querySelector('.fd-cena-n strong').innerHTML = fdCenaTxt(f.cena).replace(' RSD', ' <small>RSD</small>');
      fd.querySelector('.fd-nema').hidden = !f.rasprodato;
      var novo = hist !== 'none' || drugaFut;
      if (novo) { clearTimeout(fdAdd._t); fdAdd.classList.remove('is-dodato'); fdDone.hidden = true; }
      if (f.rasprodato) { clearTimeout(fdAdd._t); fdAdd.classList.remove('is-dodato'); fdDone.hidden = true; fdAdd.textContent = 'Trenutno nema'; }
      else if (fdAdd.disabled || novo) fdAdd.textContent = 'Dodaj u korpu';
      fdAdd.disabled = !!f.rasprodato;
      showFd(0);
      if (!fd.open) { document.documentElement.classList.add('fd-open'); fd.showModal(); }
      fd.scrollTop = 0;
      if (hist === 'push') {
        var n0 = history.length;
        history.pushState({ fd: id }, '', '#' + id);
        fdPushed = history.length > n0;
      } else if (hist === 'replace') history.replaceState(fdPushed ? { fd: id } : null, '', '#' + id);
    };
    fdJos.addEventListener('click', function (e) {
      var t = e.target.closest('button');
      if (!t) return;
      openFd(t.getAttribute('data-id'), 'replace');
      fd.querySelector('.op-naslov').focus({ preventScroll: true });
    });
    var hideFd = function () {
      if (fd.open) fd.close();
      document.documentElement.classList.remove('fd-open');
      if (FUT.futrole[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search);
      fdCur = null; fdPushed = false;
      if (fdOpener) fdOpener.focus({ preventScroll: true });
      if (fdDodato) { fdDodato = false; skokKorpe(); }
    };
    var closeFd = function () { if (fdPushed && history.state && history.state.fd) history.back(); else hideFd(); };
    window.addEventListener('popstate', function () {
      var id = location.hash.slice(1);
      fdPushed = !!(history.state && history.state.fd);
      if (FUT.futrole[id]) openFd(id, 'none'); else if (fd.open) hideFd();
    });
    fd.querySelector('.fd-close').addEventListener('click', closeFd);
    fd.addEventListener('cancel', function (e) { e.preventDefault(); closeFd(); });
    fd.addEventListener('click', function (e) { if (e.target === fd) closeFd(); });
    fdPrev.addEventListener('click', function () { showFd(fdIdx - 1); });
    fdNext.addEventListener('click', function () { showFd(fdIdx + 1); });
    fd.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); showFd(fdIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showFd(fdIdx + 1); }
    });
    var fx = null, fy = null, fdMain = fd.querySelector('.fd-main');
    fdMain.addEventListener('touchstart', function (e) { fx = e.touches[0].clientX; fy = e.touches[0].clientY; }, { passive: true });
    fdMain.addEventListener('touchend', function (e) {
      if (fx === null) return;
      var dx = e.changedTouches[0].clientX - fx, dy = e.changedTouches[0].clientY - fy;
      fx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showFd(fdIdx + (dx < 0 ? 1 : -1));
    });
    fdAdd.addEventListener('click', function () {
      var f = FUT.futrole[fdCur];
      if (!f) return;
      var dodato = dodajUKorpu({ rasprodato: !!f.rasprodato }, {
        vrsta: 'futrola', fid: fdCur, ime: f.ime, sifra: f.sifra || '', cena: f.cena || 0,
        slika: f.slike[0] + '-800.webp', url: '/Predlog/futrole/#' + fdCur
      });
      if (!dodato) return;
      fdDodato = true;
      fdDone.hidden = false;
      potvrdiDodavanje(fdAdd);
      if (typeof window.gtag === 'function') window.gtag('event', 'add_to_cart', { item_name: 'Futrola ' + f.ime });
    });
    if (FUT.futrole[location.hash.slice(1)]) openFd(location.hash.slice(1), 'replace');
  }
  var kn = document.getElementById('katalog-novi');
  if (kn) {
    var naStaro = function () {
      var stari = location.hash.slice(1);
      if (stari && kn.querySelector('a[href="/Predlog/okviri/' + stari + '/"]')) { location.replace('/Predlog/okviri/' + stari + '/'); return true; }
      return false;
    };
    window.addEventListener('hashchange', naStaro);
    if (naStaro()) return;
    var filt = document.getElementById('filteri');
    var kartice = Array.prototype.slice.call(kn.querySelectorAll('.mk'));
    kartice.forEach(function (li, i) { li.setAttribute('data-red', String(i)); });
    var boxes = Array.prototype.slice.call(filt.querySelectorAll('input[type="checkbox"]'));
    var sortS = document.querySelector('.kat-sort-s');
    var aktivni = document.querySelector('.kat-aktivni');
    var katN = document.querySelector('.kat-n strong');
    var filtN = document.querySelector('.kat-filt-n');
    var filtBtn = document.querySelector('.kat-filt');
    var prikazi = filt.querySelector('.filt-prikazi');
    var prazno = document.querySelector('.mk-prazno');
    var GRUPE = [];
    boxes.forEach(function (b) { if (GRUPE.indexOf(b.name) < 0) GRUPE.push(b.name); });
    var CENE = { c1: [0, 5000], c2: [5000, 7000], c3: [7000, 1e9] };
    var jeFut = kn.getAttribute('data-rec') === 'futrola';
    var rec = function (n) {
      var d = n % 10, s = n % 100;
      if (jeFut) return d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? 'futrole' : 'futrola';
      return d === 1 && s !== 11 ? 'okvir' : 'okvira';
    };
    var stanje = function () {
      var st = {};
      GRUPE.forEach(function (g) { st[g] = boxes.filter(function (b) { return b.name === g && b.checked; }).map(function (b) { return b.value; }); });
      return st;
    };
    var odgovara = function (li, g, vals) {
      if (!vals.length) return true;
      if (g === 'cena') {
        var c = parseInt(li.getAttribute('data-cena'), 10) || 0;
        return c > 0 && vals.some(function (v) { return c >= CENE[v][0] && c < CENE[v][1]; });
      }
      var attr = g === 'prov' ? 'data-providni' : 'data-' + g;
      return (li.getAttribute(attr) || '').split(' ').some(function (x) { return vals.indexOf(x) > -1; });
    };
    var prolazi = function (li, st, osim) {
      return GRUPE.every(function (g) { return g === osim || odgovara(li, g, st[g]); });
    };
    var tekst = function (li, k) { return li.querySelector(k).textContent; };
    var sortiraj = function () {
      var v = sortS.value;
      var red = kartice.slice().sort(function (a, b) {
        if (v === 'pre') return a.getAttribute('data-red') - b.getAttribute('data-red');
        if (v === 'ime') return tekst(a, '.kp-ime').localeCompare(tekst(b, '.kp-ime'), 'sr-Latn') || tekst(a, '.kp-dod').localeCompare(tekst(b, '.kp-dod'), 'sr-Latn');
        var ca = parseInt(a.getAttribute('data-cena'), 10) || 0, cb = parseInt(b.getAttribute('data-cena'), 10) || 0;
        if (!ca !== !cb) return ca ? -1 : 1; // okviri bez cene idu na kraj
        return (v === 'jef' ? ca - cb : cb - ca) || (a.getAttribute('data-red') - b.getAttribute('data-red'));
      });
      red.forEach(function (li) { kn.appendChild(li); });
    };
    var X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
    var primeni = function (bezAdrese) {
      var st = stanje(), vis = 0, n = 0;
      kartice.forEach(function (li) { var ok = prolazi(li, st); li.hidden = !ok; if (ok) vis++; });
      boxes.forEach(function (b) {
        var probno = {}; GRUPE.forEach(function (g) { probno[g] = st[g]; });
        probno[b.name] = [b.value];
        var c = kartice.filter(function (li) { return prolazi(li, probno); }).length;
        var lab = b.closest('.filt-o');
        lab.querySelector('.filt-c').textContent = String(c);
        lab.classList.toggle('is-nula', c === 0 && !b.checked);
      });
      katN.textContent = String(vis);
      katN.nextSibling.textContent = ' ' + rec(vis);
      prikazi.textContent = 'Prikaži ' + vis + ' ' + rec(vis);
      prazno.hidden = vis > 0;
      var izabrane = boxes.filter(function (b) { return b.checked; });
      n = izabrane.length;
      filtN.hidden = n === 0; filtN.textContent = String(n);
      filt.querySelectorAll('.filt-reset--strana').forEach(function (r) { r.hidden = n === 0; });
      aktivni.hidden = n === 0;
      aktivni.innerHTML = izabrane.map(function (b) {
        var ime = b.closest('.filt-o').querySelector('.filt-ime').textContent;
        return '<button type="button" class="kat-tag" data-name="' + b.name + '" data-value="' + b.value + '" aria-label="Ukloni filter ' + ime + '">' + ime + X + '</button>';
      }).join('') + (n > 1 ? '<button type="button" class="text-link filt-reset">Poništi sve</button>' : '');
      aktivni.querySelectorAll('.kat-tag').forEach(function (t) {
        t.addEventListener('click', function () {
          boxes.forEach(function (b) { if (b.name === t.getAttribute('data-name') && b.value === t.getAttribute('data-value')) b.checked = false; });
          primeni();
        });
      });
      aktivni.querySelectorAll('.filt-reset').forEach(function (r) { r.addEventListener('click', ponisti); });
      sortiraj();
      if (!bezAdrese) {
        var q = [];
        GRUPE.forEach(function (g) { if (st[g].length) q.push(g + '=' + st[g].join(',')); });
        if (sortS.value !== 'pre') q.push('sort=' + sortS.value);
        history.replaceState(history.state, '', location.pathname + (q.length ? '?' + q.join('&') : ''));
      }
    };
    var ponisti = function () { boxes.forEach(function (b) { b.checked = false; }); primeni(); };
    location.search.slice(1).split('&').forEach(function (par) {
      var kv = par.split('='); if (!kv[1]) return;
      var vals = decodeURIComponent(kv[1]).split(',');
      if (kv[0] === 'sort') { if (sortS.querySelector('option[value="' + vals[0].replace(/[^a-z]/g, '') + '"]')) sortS.value = vals[0]; return; }
      boxes.forEach(function (b) { if (b.name === kv[0] && vals.indexOf(b.value) > -1) b.checked = true; });
    });
    var modelIzAdrese = function () {
      var h = location.hash.slice(1);
      if (!h || !boxes.some(function (b) { return b.name === 'model' && b.value === h; })) return false;
      boxes.forEach(function (b) { b.checked = b.name === 'model' && b.value === h; });
      primeni();
      return true;
    };
    window.addEventListener('hashchange', modelIzAdrese);
    boxes.forEach(function (b) { b.addEventListener('change', function () { primeni(); }); });
    sortS.addEventListener('change', function () { primeni(); });
    document.querySelectorAll('.filt-reset').forEach(function (r) { r.addEventListener('click', ponisti); });
    var otvori = function () { filt.classList.add('is-open'); document.documentElement.classList.add('fd-open'); filtBtn.setAttribute('aria-expanded', 'true'); filt.querySelector('.filt-zatvori').focus(); };
    var zatvori = function () {
      var bio = filt.classList.contains('is-open');
      filt.classList.remove('is-open'); document.documentElement.classList.remove('fd-open'); filtBtn.setAttribute('aria-expanded', 'false');
      if (bio && filt.contains(document.activeElement)) filtBtn.focus({ preventScroll: true });
    };
    filtBtn.addEventListener('click', otvori);
    filt.querySelector('.filt-zatvori').addEventListener('click', zatvori);
    prikazi.addEventListener('click', function () {
      zatvori();
      var y = kn.getBoundingClientRect().top + window.pageYOffset - 140;
      if (window.pageYOffset > y) window.scrollTo(0, y);
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && filt.classList.contains('is-open')) zatvori(); });
    if (!modelIzAdrese()) primeni(true);
  }
  var op = document.getElementById('okvir');
  var opEl = document.getElementById('okvir-data');
  if (op && opEl) {
    var OK = JSON.parse(opEl.textContent);
    var opImg = op.querySelector('.op-img'), opThumbs = op.querySelector('.op-th');
    var opBroj = op.querySelector('.op-broj'), opTacke = op.querySelector('.op-tacke');
    var opPrev = op.querySelector('.op-prev'), opNext = op.querySelector('.op-next');
    var opAdd = op.querySelector('.op-add'), opDone = op.querySelector('.op-done'), opFut = op.querySelector('.op-futrola');
    var opPocetna = OK.pocetna || 0, opBoja = opPocetna, opIdx = 0;
    var tacke = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
    var opEsc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    var opShow = function (i) {
      var b = OK.boje[opBoja], n = b.slike.length;
      opIdx = (i + n) % n;
      var s = b.slike[opIdx];
      opImg.srcset = s + '-800.webp 800w, ' + s + '-1200.webp 1200w';
      opImg.src = s + '-1200.webp';
      opImg.alt = OK.ime + ', ' + b.boja.toLowerCase() + ', ' + b.pogledi[opIdx];
      opThumbs.querySelectorAll('button').forEach(function (t, j) { t.setAttribute('aria-current', j === opIdx ? 'true' : 'false'); });
      var opT = opThumbs.children[opIdx];
      if (opT && opThumbs.scrollHeight > opThumbs.clientHeight) opThumbs.scrollTop = opT.offsetTop - opThumbs.offsetTop - (opThumbs.clientHeight - opT.offsetHeight) / 2;
      if (opBroj) opBroj.textContent = (opIdx + 1) + ' / ' + n;
      if (opTacke) opTacke.querySelectorAll('i').forEach(function (t, j) { t.className = j === opIdx ? 'on' : ''; });
      if (n > 1) { [opIdx + 1, opIdx - 1].forEach(function (k) { var im = new Image(); im.src = b.slike[(k + n) % n] + '-1200.webp'; }); }
    };
    var opMere = function (mr) {
      var w = document.querySelector('#op-t-mere .op-mere');
      if (!w || !mr) return;
      w.outerHTML = '<div class="op-mere"><div><strong>' + mr[0] + '</strong><span>mm</span><em>širina stakla</em></div><div><strong>' + mr[1] +
        '</strong><span>mm</span><em>most</em></div><div><strong>' + mr[2] + '</strong><span>mm</span><em>dužina drške</em></div></div>';
    };
    var opNema = function () { return !imaNaStanju(OK, OK.boje[opBoja].boja); };
    var opDostupno = function () {
      var nema = opNema(), por = op.querySelector('.op-nema');
      if (nema) { clearTimeout(opAdd._t); opAdd.classList.remove('is-dodato'); opAdd.textContent = 'Trenutno nema'; opDone.hidden = true; }
      else if (opAdd.disabled) opAdd.textContent = 'Dodaj u korpu';
      opAdd.disabled = nema;
      if (por) { por.hidden = !nema; op.querySelector('.op-cena-n').hidden = nema; }
    };
    var opSetBoja = function (j, adresa) {
      opBoja = j;
      var b = OK.boje[j];
      op.querySelector('.op-boja').textContent = b.boja;
      op.querySelectorAll('.op-boje button').forEach(function (t, k) { t.setAttribute('aria-current', k === j ? 'true' : 'false'); });
      opThumbs.innerHTML = b.slike.length < 2 ? '' : b.slike.map(function (s, k) {
        return '<button type="button" aria-label="' + opEsc(b.pogledi[k]) + '" aria-current="false"><img src="' + s + '-240.webp" alt="" width="240" height="180"></button>';
      }).join('');
      opThumbs.querySelectorAll('button').forEach(function (t, k) { t.addEventListener('click', function () { opShow(k); }); });
      opPrev.hidden = opNext.hidden = b.slike.length < 2;
      if (opBroj) opBroj.hidden = b.slike.length < 2;
      if (opTacke) opTacke.innerHTML = b.slike.length < 2 ? '' : b.slike.map(function () { return '<i></i>'; }).join('');
      var c = b.cena || OK.cena;
      op.querySelector('.op-cena strong').innerHTML = c ? tacke(c) + ' <small>RSD</small>' : 'Cena na upit';
      var sr = document.querySelector('.op-sifra-red');
      if (sr) { sr.hidden = !b.sifra; sr.querySelector('.op-sifra').textContent = b.sifra; }
      opMere(b.mere);
      opDostupno();
      if (typeof opUkupno === 'function') opUkupno();
      opShow(0);
      if (adresa) history.replaceState(history.state, '', location.pathname + (j !== opPocetna ? '?boja=' + b.slug : ''));
    };
    var tabs = op.querySelectorAll('.op-tab');
    var otvoriTab = function (k) {
      tabs.forEach(function (t) { t.setAttribute('aria-selected', t.getAttribute('data-t') === k ? 'true' : 'false'); });
      op.querySelectorAll('.op-tab-p').forEach(function (pn) { pn.hidden = pn.id !== 'op-t-' + k; });
    };
    tabs.forEach(function (t) { t.addEventListener('click', function () { otvoriTab(t.getAttribute('data-t')); }); });
    if (tabs.length) otvoriTab(tabs[0].getAttribute('data-t'));
    op.querySelectorAll('.op-boje button').forEach(function (t) {
      t.addEventListener('click', function () { opSetBoja(parseInt(t.getAttribute('data-j'), 10), true); });
    });
    opThumbs.querySelectorAll('button').forEach(function (t, k) { t.addEventListener('click', function () { opShow(k); }); });
    opPrev.addEventListener('click', function () { opShow(opIdx - 1); });
    opNext.addEventListener('click', function () { opShow(opIdx + 1); });
    op.querySelector('.op-gal').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); opShow(opIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); opShow(opIdx + 1); }
    });
    var ox = null, oy = null, opMain = op.querySelector('.op-main');
    opMain.addEventListener('touchstart', function (e) { ox = e.touches[0].clientX; oy = e.touches[0].clientY; }, { passive: true });
    opMain.addEventListener('touchend', function (e) {
      if (ox === null) return;
      var dx = e.changedTouches[0].clientX - ox, dy = e.changedTouches[0].clientY - oy;
      ox = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) opShow(opIdx + (dx < 0 ? 1 : -1));
    });
    var opUkupno = function () {
      var el = op.querySelector('.op-ukupno'), inp = op.querySelector('.op-staklo');
      if (!el || !OK.stakla || !inp) return;
      var b = OK.boje[opBoja], c = b.cena || OK.cena, st = null;
      OK.stakla.forEach(function (x) { if (x.naziv === inp.value) st = x; });
      if (!c || !st) { el.innerHTML = ''; return; }
      if (st.savet) { el.innerHTML = 'Okvir <b>' + tacke(c) + ' RSD</b>, stakla biramo telefonom.'; return; }
      if (st.bez) { el.innerHTML = 'Ukupno: <b>' + tacke(c) + ' RSD</b>, samo okvir.'; return; }
      var sc = st.cena || st.cena_od;
      el.innerHTML = 'Ukupno' + (st.cena_od ? ' od' : '') + ': <b>' + tacke(c + sc) + ' RSD</b> <span>(okvir ' + tacke(c) + ' + stakla ' + (st.cena_od ? 'od ' : '') + tacke(sc) + ')</span>';
    };
    var opStBoja = function () { var b = op.querySelector('.sk-tk [aria-pressed="true"]'); return b ? b.getAttribute('data-boja') : ''; };
    op.querySelectorAll('.sk-tk button').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.preventDefault();
        var k = b.closest('.sk'), im = k.querySelector('.sk-slika img'), sl = b.getAttribute('data-slika'), r = k.querySelector('input');
        k.querySelectorAll('.sk-tk button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        k.querySelector('.sk-boja-ime').textContent = b.getAttribute('data-boja');
        im.srcset = sl + '-400.webp 400w, ' + sl + '-800.webp 800w'; im.src = sl + '-800.webp';
        r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true }));
      });
    });
    op.querySelectorAll('.op-st input').forEach(function (r) {
      r.addEventListener('change', function () {
        var x = OK.stakla[parseInt(r.value, 10)];
        op.querySelector('.op-staklo').value = x.naziv;
        op.querySelector('.op-st-izabrano').textContent = x.naziv + (x.boje ? ', ' + opStBoja() : '');
        opUkupno();
      });
    });
    var skT = op.querySelector('.sk-traka');
    if (skT) {
      var skP = op.querySelector('.sk-prev'), skN = op.querySelector('.sk-next');
      var skStr = function () { skP.hidden = skT.scrollLeft < 8; skN.hidden = skT.scrollLeft + skT.clientWidth > skT.scrollWidth - 8; };
      var skPomeri = function (s) { skT.scrollBy({ left: s * 284, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
      skP.addEventListener('click', function () { skPomeri(-1); });
      skN.addEventListener('click', function () { skPomeri(1); });
      var skTab = [].slice.call(op.querySelectorAll('.sk-tab button')), skObj = op.querySelector('.sk-objasni');
      var skKar = [].slice.call(skT.querySelectorAll('.sk')), skJedno = skTab[0], skSam = 0;
      var skOznaci = function (b) {
        if (b.getAttribute('data-g') === 'jedno') skJedno = b;
        if (b.getAttribute('aria-pressed') === 'true') return;
        skTab.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        skObj.textContent = b.getAttribute('data-t');
      };
      var skPrati = function () {
        skStr();
        if (Date.now() < skSam) return;  // niz se pomera sam posle klika na dugme
        var sr = skT.getBoundingClientRect(), c = sr.left + sr.width / 2, naj = null, raz = 1e9;
        skKar.forEach(function (k) { var r = k.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - c); if (d < raz) { raz = d; naj = k; } });
        skOznaci(naj.getAttribute('data-g') === 'dve' ? skTab[2] : skJedno);
      };
      skT.addEventListener('scroll', skPrati, { passive: true });
      ['touchstart', 'wheel', 'pointerdown'].forEach(function (e) { skT.addEventListener(e, function () { skSam = 0; }, { passive: true }); });
      window.addEventListener('resize', skStr);
      skTab.forEach(function (b) {
        b.addEventListener('click', function () {
          var prva = skKar.filter(function (k) { return k.getAttribute('data-g') === b.getAttribute('data-g'); })[0];
          skSam = Date.now() + 900;
          skOznaci(b);
          skT.scrollBy({ left: prva.getBoundingClientRect().left - skT.getBoundingClientRect().left - parseFloat(getComputedStyle(skT).paddingLeft),
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        });
      });
      skStr();
    }
    opUkupno();
    var fuEl = document.getElementById('fut-uz-data');
    if (fuEl && opFut) {
      var FU = JSON.parse(fuEl.textContent), fuPr = op.querySelector('.op-fu-pregled');
      var fuImg = fuPr.querySelector('img'), fuPog = fuPr.querySelector('.op-fu-pog');
      var fuSlika = function (f, k) {
        fuImg.src = f.slike[k] + '-800.webp';
        fuImg.alt = 'Futrola ' + f.ime.toLowerCase();
        fuPog.querySelectorAll('button').forEach(function (t, q) { t.setAttribute('aria-current', q === k ? 'true' : 'false'); });
      };
      var fuIzaberi = function (i) {
        op.querySelectorAll('.op-fu').forEach(function (t) { t.setAttribute('aria-checked', t.getAttribute('data-i') === String(i) ? 'true' : 'false'); });
        var f = FU[i];
        opFut.value = f ? f.ime : '';
        if (f) op.querySelector('.op-fut-ime').textContent = f.ime;
        fuPr.hidden = !f;
        opUkupno();
        if (!f) return;
        fuPog.innerHTML = f.slike.map(function (s, k) {
          return '<button type="button" aria-label="Fotografija ' + (k + 1) + '"><img src="' + s + '-240.webp" alt="" width="240" height="180"></button>';
        }).join('');
        fuPog.querySelectorAll('button').forEach(function (t, k) { t.addEventListener('click', function () { fuSlika(f, k); }); });
        fuSlika(f, 0);
      };
      op.querySelectorAll('.op-fu').forEach(function (t) {
        t.addEventListener('click', function () { fuIzaberi(parseInt(t.getAttribute('data-i'), 10)); });
      });
      op.querySelector('.op-fu-list').addEventListener('keydown', function (e) {
        var sve = [].slice.call(op.querySelectorAll('.op-fu')), k = sve.indexOf(document.activeElement);
        if (k < 0 || ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key) < 0) return;
        e.preventDefault();
        var n = sve[(k + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + sve.length) % sve.length];
        n.focus(); n.click();
      });
    }
    var trazena = (location.search.match(/[?&]boja=([^&]+)/) || [])[1];
    var tj = trazena ? OK.boje.map(function (b) { return b.slug; }).indexOf(decodeURIComponent(trazena)) : -1;
    if (tj > -1 && tj !== opBoja) opSetBoja(tj, false);
    opDostupno();
    window.addEventListener('pageshow', opDostupno);
    opAdd.addEventListener('click', function () {
      var b = OK.boje[opBoja];
      var dodato = dodajUKorpu(OK, {
        slug: OK.slug, ime: OK.ime, boja: b.boja, sifra: b.sifra, cena: b.cena || OK.cena || 0,
        slika: b.slike[0] + '-800.webp', url: '/Predlog/okviri/' + OK.slug + '/' + (OK.boje.length > 1 ? '?boja=' + b.slug : ''),
        staklo: op.querySelector('.op-staklo').value, stBoja: op.querySelector('.sk-tk') && op.querySelector('.sk-tk').closest('.sk').querySelector('input').checked ? opStBoja() : '', futrola: opFut ? opFut.value : '', fut: true, tm: !OK.futrola
      });
      if (!dodato) { opDostupno(); return; }
      opDone.hidden = false;
      potvrdiDodavanje(opAdd);
      if (typeof window.gtag === 'function') window.gtag('event', 'add_to_cart', { item_name: OK.ime + ', ' + b.boja });
    });
  }
  var md = document.getElementById('md');
  var mdEl = document.getElementById('mod-data');
  if (md && mdEl && typeof md.showModal === 'function') {
    var MOD = JSON.parse(mdEl.textContent);
    var mdImg = md.querySelector('.fd-img'), mdThumbs = md.querySelector('.fd-thumbs'), mdColors = md.querySelector('.fd-colors');
    var mdPrev = md.querySelector('.fd-prev'), mdNext = md.querySelector('.fd-next');
    var mdFut = md.querySelector('.md-futrola'), mdAdd = md.querySelector('.md-add'), mdDone = md.querySelector('.md-done');
    var mdCur = null, mdBoja = 0, mdIdx = 0, mdOpener = null, mdPushed = false;
    var mEsc = function (t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };
    mdFut.innerHTML = MOD.futrole.map(function (f) { return '<option>' + mEsc(f) + '</option>'; }).join('');

    document.querySelectorAll('[data-model]').forEach(function (card) {
      card.addEventListener('click', function (e) { e.preventDefault(); mdOpener = card; openMd(card.getAttribute('data-model'), 0, 'push'); });
    });

    var showMd = function (i) {
      var b = MOD.modeli[mdCur].boje[mdBoja], n = b.slike.length;
      mdIdx = (i + n) % n;
      var s = b.slike[mdIdx];
      mdImg.srcset = s + '-800.webp 800w, ' + s + '-1200.webp 1200w';
      mdImg.sizes = '(min-width: 900px) 56vw, 100vw';
      mdImg.src = s + '-1200.webp';
      mdImg.alt = MOD.modeli[mdCur].ime + ', ' + b.boja.toLowerCase() + ', ' + b.pogledi[mdIdx];
      mdThumbs.querySelectorAll('button').forEach(function (t, j) { t.setAttribute('aria-current', j === mdIdx ? 'true' : 'false'); });
      mdPrev.hidden = mdNext.hidden = n < 2;
      if (n > 1) { [mdIdx + 1, mdIdx - 1].forEach(function (k) { var im = new Image(); im.src = b.slike[(k + n) % n] + '-1200.webp'; }); }
    };

    var openMd = function (slug, boja, hist) {
      var m = MOD.modeli[slug];
      if (!m) return;
      mdCur = slug; mdBoja = boja || 0;
      var b = m.boje[mdBoja];
      md.querySelector('.fd-title').textContent = m.ime;
      md.querySelector('.fd-opis').textContent = m.tip;
      var nap = md.querySelector('.md-napomena'); nap.textContent = m.napomena; nap.hidden = !m.napomena;
      md.querySelector('.md-boja').textContent = b.boja;
      mdColors.hidden = m.boje.length < 2;
      mdColors.innerHTML = m.boje.length < 2 ? '' : m.boje.map(function (c, j) {
        return '<button type="button" data-j="' + j + '" aria-current="' + (j === mdBoja) + '"><img src="' + c.slike[0] + '-240.webp" alt="" width="240" height="180"><span>' + mEsc(c.boja) + '</span></button>';
      }).join('');
      mdColors.querySelectorAll('button').forEach(function (t) { t.addEventListener('click', function () { openMd(slug, parseInt(t.getAttribute('data-j'), 10), 'none'); }); });
      mdThumbs.innerHTML = b.slike.length < 2 ? '' : b.slike.map(function (s, j) {
        return '<button type="button" aria-label="' + mEsc(b.pogledi[j]) + '"><img src="' + s + '-240.webp" alt="" width="240" height="180"></button>';
      }).join('');
      mdThumbs.querySelectorAll('button').forEach(function (t, j) { t.addEventListener('click', function () { showMd(j); }); });
      md.querySelector('.md-futrola-wrap').hidden = !m.futrola;
      md.querySelector('.md-tm').hidden = m.futrola;
      var cena = b.cena || m.cena;
      md.querySelector('.md-cena strong').textContent = cena ? String(cena).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' RSD' : 'Cena na upit';
      md.querySelector('.md-cena span').textContent = cena
        ? (m.futrola ? 'Cena okvira. Stakla birate ispod, a cena se sabira u korpi.' : 'Okvir sa klipom za sunce i futrolom. Stakla birate ispod, a cena se sabira u korpi.')
        : 'Cenu okvira i stakala javljamo kad potvrdimo porudžbinu.';
      if (hist !== 'none') { mdDone.hidden = true; mdAdd.textContent = 'Dodaj u korpu'; mdFut.value = ''; }
      var mdNema = !imaNaStanju(m, b.boja);
      if (mdNema) { clearTimeout(mdAdd._t); mdAdd.classList.remove('is-dodato'); mdAdd.textContent = 'Trenutno nema'; mdDone.hidden = true; }
      else if (mdAdd.disabled) mdAdd.textContent = 'Dodaj u korpu';
      mdAdd.disabled = mdNema;
      showMd(0);
      if (!md.open) { document.documentElement.classList.add('fd-open'); md.showModal(); md.scrollTop = 0; }
      if (hist === 'push') {
        var n0 = history.length;
        history.pushState({ md: slug }, '', '#' + slug);
        mdPushed = history.length > n0;
      } else if (hist === 'replace') history.replaceState(mdPushed ? { md: slug } : null, '', '#' + slug);
    };
    var hideMd = function () {
      if (md.open) md.close();
      document.documentElement.classList.remove('fd-open');
      if (MOD.modeli[location.hash.slice(1)]) history.replaceState(null, '', location.pathname + location.search);
      mdCur = null; mdPushed = false;
      if (mdOpener) mdOpener.focus({ preventScroll: true });
      if (mdDodato) { mdDodato = false; skokKorpe(); }
    };
    var closeMd = function () { if (mdPushed && history.state && history.state.md) history.back(); else hideMd(); };
    window.addEventListener('popstate', function () {
      var id = location.hash.slice(1);
      mdPushed = !!(history.state && history.state.md);
      if (MOD.modeli[id]) openMd(id, 0, 'none'); else if (md.open) hideMd();
    });
    md.querySelector('.fd-close').addEventListener('click', closeMd);
    md.addEventListener('cancel', function (e) { e.preventDefault(); closeMd(); });
    md.addEventListener('click', function (e) { if (e.target === md) closeMd(); });
    mdPrev.addEventListener('click', function () { showMd(mdIdx - 1); });
    mdNext.addEventListener('click', function () { showMd(mdIdx + 1); });
    md.addEventListener('keydown', function (e) {
      if (e.target.tagName === 'SELECT') return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); showMd(mdIdx - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); showMd(mdIdx + 1); }
    });
    var mx = null, my = null, mdMain = md.querySelector('.fd-main');
    mdMain.addEventListener('touchstart', function (e) { mx = e.touches[0].clientX; my = e.touches[0].clientY; }, { passive: true });
    mdMain.addEventListener('touchend', function (e) {
      if (mx === null) return;
      var dx = e.changedTouches[0].clientX - mx, dy = e.changedTouches[0].clientY - my;
      mx = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) showMd(mdIdx + (dx < 0 ? 1 : -1));
    });
    var mdDodato = false;
    mdAdd.addEventListener('click', function () {
      var m = MOD.modeli[mdCur], b = m.boje[mdBoja];
      var dodato = dodajUKorpu(m, {
        slug: mdCur, ime: m.ime, boja: b.boja, sifra: b.sifra, cena: b.cena || m.cena || 0,
        slika: b.slike[0] + '-800.webp', url: '/Predlog/okviri/#' + mdCur,
        staklo: md.querySelector('.md-staklo').value, futrola: m.futrola ? mdFut.value : ''
      });
      if (!dodato) return;
      mdDodato = true;
      mdDone.hidden = false;
      potvrdiDodavanje(mdAdd);
      if (typeof window.gtag === 'function') window.gtag('event', 'add_to_cart', { item_name: m.ime + ', ' + b.boja });
    });
    if (MOD.modeli[location.hash.slice(1)]) openMd(location.hash.slice(1), 0, 'replace');
  }
  var gImg = document.querySelector('.gallery-img');
  if (gImg) {
    var thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(function (t) {
      t.addEventListener('click', function () {
        var base = t.getAttribute('data-src');
        gImg.src = base + '-800.webp';
        gImg.srcset = base + '-800.webp 800w, ' + base + '-1600.webp 1600w';
        gImg.alt = t.getAttribute('data-alt');
        thumbs.forEach(function (x) {
          x.classList.toggle('is-on', x === t);
          x.setAttribute('aria-pressed', String(x === t));
        });
      });
    });
  }
  var KEY = 'visage-korpa';
  var readCart = function () {
    try { var v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  };
  var writeCart = function (items) {
    try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { samoMem = true; /* privatni prozor: korpa radi do zatvaranja stranice */ }
    memCart = items;
    updateBadge();
  };
  var samoMem = false, memCart = readCart();
  var cartItems = function () {
    if (samoMem) return memCart;
    try { return localStorage.getItem(KEY) === null ? memCart : readCart(); } catch (e) { return memCart; }
  };
  var rsd = function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' RSD'; };
  var updateBadge = function () {
    var n = cartItems().length;
    document.querySelectorAll('.nav-cart').forEach(function (el) {
      el.hidden = n === 0;
      var c = el.querySelector('.nav-cart-n'); if (c) c.textContent = String(n);
      var m10 = n % 10, m100 = n % 100;
      el.setAttribute('aria-label', 'Korpa, ' + n + (m10 === 1 && m100 !== 11 ? ' stavka' : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? ' stavke' : ' stavki'));
    });
  };
  updateBadge();
  window.addEventListener('pageshow', updateBadge);
  function imaNaStanju(okvir, boja) {
    if (!okvir || okvir.rasprodato) return false;
    if (!okvir.boje) return true;
    return okvir.boje.some(function (b) { return b.boja === boja && !b.rasprodato; });
  }
  var POTVRDA_MS = 1500, zadnjaStavka = '', zadnjeVreme = 0;
  function dodajUKorpu(okvir, stavka) {
    if (!imaNaStanju(okvir, stavka.boja)) return false;
    var ista = JSON.stringify(stavka), sada = Date.now();
    if (ista === zadnjaStavka && Math.abs(sada - zadnjeVreme) < POTVRDA_MS) return false;
    zadnjaStavka = ista; zadnjeVreme = sada;
    stavka.id = Date.now() + '-' + Math.random().toString(36).slice(2, 7);
    writeCart(cartItems().concat([stavka]));
    return true;
  }
  var potvrdiDodavanje = function (btn) {
    btn.classList.add('is-dodato');
    btn.textContent = 'Dodato u korpu';
    clearTimeout(btn._t);
    btn._t = setTimeout(function () { btn.classList.remove('is-dodato'); btn.textContent = 'Dodaj još jedan'; }, POTVRDA_MS);
    skokKorpe();
  };
  var skokKorpe = function () {
    document.querySelectorAll('.nav-cart').forEach(function (el) {
      el.classList.remove('is-skok'); void el.offsetWidth; el.classList.add('is-skok');
    });
  };
  document.querySelectorAll('.nav-cart').forEach(function (el) {
    el.addEventListener('animationend', function () { el.classList.remove('is-skok'); });
  });
  document.querySelectorAll('.kp-main').forEach(function (box) {
    var im = box.querySelector('img');
    var gotovo = function () { box.classList.add('is-ucitano'); };
    if (!im || (im.complete && im.naturalWidth)) gotovo();
    else { im.addEventListener('load', gotovo); im.addEventListener('error', gotovo); }
  });

  document.querySelectorAll('.buy').forEach(function (box) {
    var btn = box.querySelector('.buy-add');
    var done = box.querySelector('.buy-done');
    btn.addEventListener('click', function () {
      var dodato = dodajUKorpu({ rasprodato: box.hasAttribute('data-rasprodato') }, {
        slug: box.getAttribute('data-slug'), ime: box.getAttribute('data-ime'),
        cena: parseInt(box.getAttribute('data-cena'), 10) || 0, slika: box.getAttribute('data-slika'),
        url: location.pathname, staklo: box.querySelector('.buy-staklo').value
      });
      if (!dodato) return;
      done.hidden = false;
      potvrdiDodavanje(btn);
      if (typeof window.gtag === 'function') window.gtag('event', 'add_to_cart', { item_name: box.getAttribute('data-ime') });
    });
  });

  var order = document.getElementById('order');
  if (order) {
    var list = document.getElementById('cart-list');
    var tpl = document.getElementById('cart-item');
    var cartCena = function (li, t) { li.querySelector('.cart-price').innerHTML = t.replace(' RSD', ' <small>RSD</small>'); };
    var empty = document.getElementById('cart-empty');
    var done = document.getElementById('order-done');
    var err = document.getElementById('order-error');
    var rxLista = document.getElementById('rx-lista'), rxTpl = document.getElementById('rx-par');
    var KD = { stakla: [] };
    try { KD = JSON.parse(document.getElementById('korpa-data').textContent); } catch (e) { /* bez cena stakala */ }
    var SAVET = 'Posavetujte me telefonom', NACIN_RADNJA = ['Doneću recept u radnju', 'Želim proveru dioptrije u radnji'];
    var nadjiSt = function (naziv) { var r = null; KD.stakla.forEach(function (x) { if (x.naziv === naziv) r = x; }); return r; };
    var jeFut = function (it) { return it.vrsta === 'futrola'; };
    var KF = KD.futrole || {};
    var nemaFut = function (it) { return !(it.fid in KF) || (KD.futrole_nema || []).indexOf(it.fid) > -1; };
    var futCena = function (it) { return it.fid in KF ? KF[it.fid] : (it.cena || 0); };
    var nemaOkvira = function (it) {
      if (jeFut(it)) return nemaFut(it);
      var n = (KD.nema || {})[it.slug]; return n === true || (Array.isArray(n) && n.indexOf(it.boja) > -1);
    };
    var nemaTekst = function (it) { return (jeFut(it) ? 'Ove futrole' : KD.nema[it.slug] === true ? 'Ovog okvira' : 'Ove boje') + ' trenutno nema.'; };
    var okviriU = function (items) { return items.filter(function (it) { return !jeFut(it); }); };
    var cartH = document.getElementById('cart-h'), cartNote = document.getElementById('cart-note'), rxSve = document.getElementById('rx-sve');
    var SF = KD.samo_futrole || {};
    var sfEl = [['.page-lead', 'uvod', 'textContent'], ['#ship-nacin', 'nacin', 'textContent'], ['#ship-dostava', 'dostava', 'innerHTML'], ['#ship-radnja', 'radnja', 'innerHTML']]
      .map(function (x) { var el = document.querySelector(x[0]); return el && SF[x[1]] ? { el: el, k: x[1], prop: x[2], staro: el[x[2]] } : null; })
      .filter(Boolean);
    var sagRx = document.querySelector('.sag-rx');
    var samoFut = false;
    var stCena = function (st) { return st ? (st.cena || st.cena_od || 0) : 0; };
    var rxStanje = {};
    var rxKljucevi = ['od_sph', 'od_cyl', 'od_ax', 'os_sph', 'os_cyl', 'os_ax', 'pd', 'add', 'datum'];
    var starRecept = function (t) {
      var m = /^(\d{4})-(\d{2})$/.exec(String(t || ''));
      if (!m) return false;
      var d = new Date(), meseci = (d.getFullYear() - +m[1]) * 12 + (d.getMonth() + 1 - +m[2]);
      return meseci > 24;
    };
    var renderRx = function (items) {
      rxLista.innerHTML = '';
      items.forEach(function (it, i) {
        var st = rxStanje[it.id] || (rxStanje[it.id] = { nacin: i ? 'Ista kao za par 1' : 'Upisaću dioptriju', v: {} });
        if (!i && st.nacin === 'Ista kao za par 1') st.nacin = 'Upisaću dioptriju';
        var el = rxTpl.content.firstElementChild.cloneNode(true);
        var h = el.querySelector('.rx-par-h');
        h.textContent = 'Par ' + (i + 1) + ': ' + it.ime + (it.boja && it.ime.toLowerCase().indexOf(it.boja.toLowerCase()) < 0 ? ', ' + it.boja.toLowerCase() : '');
        h.hidden = items.length < 2;
        el.querySelector('.rx-ista').hidden = i === 0;
        var polja = el.querySelector('.rx');
        var sx = nadjiSt(it.staklo), info = el.querySelector('.rx-info');
        if (nemaOkvira(it) || (sx && (sx.bez || sx.savet))) {
          info.textContent = nemaOkvira(it) ? nemaTekst(it) + ' Uklonite okvir iz korpe.' : sx.bez ? 'Bez stakala, dioptrija nije potrebna.' : 'Stakla i dioptriju dogovaramo telefonom, zovemo Vas ' + rokPoziva() + '.';
          info.hidden = false;
          el.querySelector('.choice').hidden = true;
          polja.hidden = true;
          rxLista.appendChild(el);
          return;
        }
        el.querySelectorAll('input[type="radio"]').forEach(function (r) {
          r.name = 'dn_' + i;
          r.checked = r.value === st.nacin;
          r.addEventListener('change', function () { if (r.checked) { st.nacin = r.value; polja.hidden = r.value !== 'Upisaću dioptriju'; syncNacin(); } });
        });
        polja.hidden = st.nacin !== 'Upisaću dioptriju';
        el.querySelectorAll('input[data-k]').forEach(function (inp) {
          var k = inp.getAttribute('data-k');
          inp.name = 'r' + i + '_' + k;
          inp.value = st.v[k] || '';
          inp.addEventListener('input', function () { st.v[k] = inp.value; syncNacin(); if (k === 'datum') el.querySelector('.rx-star').hidden = !starRecept(inp.value); });
        });
        var sr = el.querySelector('.rx-star'); if (sr) sr.hidden = !starRecept(st.v.datum);
        rxLista.appendChild(el);
      });
    };
    var errNema = false;
    var porukaNema = function () {
      var n = cartItems().filter(nemaOkvira);
      errNema = n.length > 0;
      err.hidden = !errNema;
      err.textContent = errNema ? 'Trenutno nema: ' + n.map(function (it) { return it.ime + (it.boja ? ', ' + it.boja.toLowerCase() : ''); }).join('; ') + '. Uklonite iz korpe, pa pošaljite porudžbinu.' : '';
      return errNema;
    };
    var render = function () {
      if (errNema) porukaNema();
      var items = cartItems(), okv = okviriU(items);
      list.innerHTML = '';
      order.hidden = items.length === 0;
      empty.hidden = items.length !== 0;
      samoFut = items.length > 0 && okv.length === 0;
      if (cartH) cartH.textContent = samoFut ? (items.length > 1 ? 'Izabrane futrole' : 'Izabrana futrola') : okv.length === items.length ? 'Izabrani okviri' : 'Izabrani okviri i futrole';
      if (cartNote) cartNote.hidden = okv.length === 0;
      if (rxSve) rxSve.hidden = okv.every(function (it) { var s = nadjiSt(it.staklo); return !nemaOkvira(it) && (!s || s.savet); });  // savet telefonom: dioptrija ide u pozivu
      sfEl.forEach(function (x) {
        var t = SF[x.k];
        if (Array.isArray(t)) t = t[items.length > 1 ? 1 : 0];
        x.el[x.prop] = samoFut ? t : x.staro;
      });
      if (sagRx) sagRx.hidden = okv.length === 0;
      var total = 0, od = false, savetSt = false, ispravka = false;
      items.forEach(function (it) {
        if (jeFut(it)) {
          var fn = nemaFut(it), fc = futCena(it);
          if (!fn) total += fc;
          var fl = tpl.content.firstElementChild.cloneNode(true);
          fl.classList.add('cart-item--fut');
          fl.querySelector('.cart-img').src = it.slika;
          var fa = fl.querySelector('.cart-name'); fa.textContent = it.ime; fa.href = it.url;
          fl.querySelector('.cart-meta').textContent = 'Futrola';
          cartCena(fl, fn ? 'Trenutno nema' : rsd(fc));
          fl.querySelector('.cart-polja').hidden = true;
          fl.querySelectorAll('.field, .cart-fut-tm').forEach(function (x) { x.hidden = true; });
          fl.querySelector('.cart-remove').addEventListener('click', function () {
            writeCart(cartItems().filter(function (x) { return x.id !== it.id; })); render();
          });
          if (fn) {
            fl.classList.add('is-nema');
            var fp = document.createElement('p');
            fp.className = 'cart-nema';
            fp.textContent = 'Ove futrole trenutno nema. Uklonite je iz korpe ili izaberite drugu boju na strani Futrole.';
            fl.querySelector('.cart-body').appendChild(fp);
          }
          list.appendChild(fl);
          return;
        }
        var st = nadjiSt(it.staklo);
        if (!st) { it.staklo = SAVET; st = nadjiSt(SAVET); ispravka = true; }
        var sbo = st && st.boje || [], sb = sbo.indexOf(it.stBoja) > -1 ? it.stBoja : sbo[0] || '';
        if ((it.stBoja || '') !== sb) { it.stBoja = sb; ispravka = true; }
        var tmOkvir = it.tm || /^tony-morgan/.test(it.slug || '');
        if (tmOkvir && it.futrola) { it.futrola = ''; ispravka = true; }
        var nema = nemaOkvira(it);
        if (!nema) {
          total += (it.cena || 0) + stCena(st);
          if (st && st.cena_od) od = true;
          if (st && st.savet) savetSt = true;
        }
        var li = tpl.content.firstElementChild.cloneNode(true);
        li.querySelector('.cart-img').src = it.slika;
        var a = li.querySelector('.cart-name'); a.textContent = it.ime; a.href = it.url;
        li.querySelector('.cart-meta').textContent = it.boja || '';
        var stk = !st || st.savet ? null : stCena(st), odSt = st && st.cena_od ? 'od ' : '', br = function (n) { return rsd(n).replace(' RSD', ''); };
        cartCena(li, it.cena ? odSt + rsd(it.cena + (stk || 0)) : 'Na upit');
        li.querySelector('.cart-od').textContent = stk === null ? 'okvir, a stakla biramo telefonom'
          : st.bez ? 'okvir, bez stakala'
          : 'okvir ' + (it.cena ? br(it.cena) : 'na upit') + ', stakla ' + odSt + br(stk);
        var promeni = function (k, v) { var all = cartItems(); all.forEach(function (x) { if (x.id === it.id) x[k] = v; }); writeCart(all); render(); };
        var sel = li.querySelector('.cart-staklo'); sel.value = it.staklo;
        sel.addEventListener('change', function () { promeni('staklo', sel.value); });
        if (sbo.length) {
          var sbs = li.querySelector('.cart-stboja');
          sbo.forEach(function (n) { sbs.appendChild(new Option(n, n)); });
          sbs.value = sb; li.querySelector('.cart-stboja-wrap').hidden = false;
          sbs.addEventListener('change', function () { promeni('stBoja', sbs.value); });
        }
        var fw = li.querySelector('.cart-fut-wrap'), fs = li.querySelector('.cart-fut'), ftm = li.querySelector('.cart-fut-tm');
        if (ftm) ftm.hidden = !tmOkvir;
        if (fw) {
          fw.hidden = tmOkvir;
          if (!tmOkvir && !it.futrola && fs.options.length) { it.futrola = fs.options[0].value; ispravka = true; }
          if (it.futrola && ![].some.call(fs.options, function (o) { return o.value === it.futrola; })) fs.insertAdjacentHTML('beforeend', '<option></option>'), fs.lastChild.textContent = it.futrola;
          fs.value = it.futrola || '';
          fs.addEventListener('change', function () { promeni('futrola', fs.value); });
        }
        li.querySelector('.cart-remove').addEventListener('click', function () {
          writeCart(cartItems().filter(function (x) { return x.id !== it.id; })); render();
        });
        if (nema) {
          li.classList.add('is-nema');
          cartCena(li, 'Trenutno nema');
          li.querySelector('.cart-od').textContent = '';
          li.querySelector('.cart-polja').hidden = true;
          var np = document.createElement('p');
          np.className = 'cart-nema';
          np.textContent = nemaTekst(it) + (KD.nema[it.slug] === true ? ' Uklonite ga iz korpe ili nas pozovite za sličan okvir.' : ' Uklonite okvir iz korpe, pa na njegovoj strani izaberite drugu boju.');
          li.querySelector('.cart-body').appendChild(np);
          li.querySelectorAll('.field').forEach(function (x) { x.hidden = true; });
        }
        list.appendChild(li);
      });
      if (ispravka) writeCart(items);
      renderRx(okv);
      document.getElementById('cart-total').textContent = (od ? 'od ' : '') + rsd(total) + (savetSt ? ' + stakla' : '');
      document.querySelector('.cart-total').hidden = total === 0;
      syncNacin();
    };
    var PKEY = 'visage-podaci', PPOLJA = ['ime', 'telefon', 'email', 'adresa', 'naselje', 'napomena'];
    try {
      var sac = JSON.parse(localStorage.getItem(PKEY) || '{}');
      PPOLJA.forEach(function (k) { if (sac[k] && order.elements[k] && !order.elements[k].value) order.elements[k].value = sac[k]; });
      if (sac.isporuka) order.querySelectorAll('input[name="isporuka"]').forEach(function (r) { r.checked = r.value === sac.isporuka; });
    } catch (e) { /* bez pamćenja */ }
    var sacuvaj = function () {
      var o = {};
      PPOLJA.forEach(function (k) { if (order.elements[k]) o[k] = order.elements[k].value; });
      var c = order.querySelector('input[name="isporuka"]:checked'); if (c) o.isporuka = c.value;
      try { localStorage.setItem(PKEY, JSON.stringify(o)); } catch (e) { /* privatni prozor */ }
    };
    order.addEventListener('input', function (e) {
      if (PPOLJA.indexOf(e.target.name) > -1 || e.target.name === 'isporuka') sacuvaj();
      if (e.target.classList.contains('is-greska')) { e.target.classList.remove('is-greska'); e.target.removeAttribute('aria-invalid'); }
    });
    order.addEventListener('change', function (e) {
      if (e.target.name === 'isporuka') sacuvaj();
      if (e.target.classList.contains('is-greska')) { e.target.classList.remove('is-greska'); e.target.removeAttribute('aria-invalid'); }
    });
    var tresi = function (el) { el.classList.remove('is-tresi'); void el.offsetWidth; el.classList.add('is-tresi'); };
    var uRadnjiSve = false, specijala = false, poziv = false;
    var broj = function (t) { var n = parseFloat(String(t || '').replace(',', '.').replace(/\s/g, '')); return isNaN(n) ? 0 : n; };
    var jeSpec = function (v) {
      var g = KD.specijala || {};
      return ['od', 'os'].some(function (o) {
        return (g.sph && Math.abs(broj(v[o + '_sph'])) > g.sph) || (g.cyl && Math.abs(broj(v[o + '_cyl'])) > g.cyl);
      });
    };
    var syncNacin = function () {
      var items = okviriU(cartItems()), prvi = null, prviV = null;
      specijala = false;
      items.forEach(function (it, i) {
        var st = nadjiSt(it.staklo), s0 = rxStanje[it.id];
        if (!s0 || nemaOkvira(it) || (st && (st.bez || st.savet))) return;
        var c = order.querySelector('input[name="dn_' + i + '"]:checked'), n = c ? c.value : s0.nacin;
        if (prviV === null) prviV = s0.v;
        var v = n === 'Ista kao za par 1' ? prviV : s0.v;
        var sp = (n === 'Upisaću dioptriju' || n === 'Ista kao za par 1') && jeSpec(v);
        s0.spec = sp;
        var el = rxLista.children[i], p = el && el.querySelector('.rx-spec');
        if (p) p.hidden = !sp || n !== 'Upisaću dioptriju';
        if (sp) specijala = true;
      });
      poziv = items.some(function (it) { var st = nadjiSt(it.staklo); return !nemaOkvira(it) && !!st && !!st.savet; });
      uRadnjiSve = !poziv && items.some(function (it, i) {
        if (nemaOkvira(it)) return false;
        var st = nadjiSt(it.staklo);
        if (st && (st.savet || st.bez)) return false;
        var c = order.querySelector('input[name="dn_' + i + '"]:checked'), n = c ? c.value : 'Upisaću dioptriju';
        if (prvi === null) prvi = n;
        if (n === 'Ista kao za par 1') n = prvi;
        return NACIN_RADNJA.indexOf(n) > -1;
      });
      document.getElementById('dogovor').hidden = !uRadnjiSve;
      document.getElementById('poziv').hidden = !poziv;
      document.getElementById('ship-sve').hidden = uRadnjiSve || poziv;
      document.getElementById('order-radnja').hidden = poziv || !(uRadnjiSve || specijala);
      order.querySelector('.order-submit').hidden = !poziv && (uRadnjiSve || specijala);
      order.querySelector('.order-submit').textContent = poziv ? 'Zatražite poziv' : 'Pošaljite porudžbinu';
      var ou = document.getElementById('order-uslov'); if (ou) ou.hidden = poziv || uRadnjiSve || specijala || items.length === 0;
      document.getElementById('spec-info').hidden = !specijala || uRadnjiSve || poziv;
    };
    var RX_BROJ = /^[+-]?\d{1,2}([.,]\d{1,2})?$/;
    var rxBroj = function (t, max) {
      t = String(t || '').trim().replace(/\s/g, '');
      if (/^(pl|plan|plano)$/i.test(t)) return 0;
      if (!RX_BROJ.test(t)) return null;
      var n = parseFloat(t.replace(',', '.'));
      if (Math.abs(n) > max || Math.abs(Math.round(n * 4) - n * 4) > 1e-6) return null;
      return n;
    };
    var proveriRx = function (f) {
      var out = { poruke: [], polja: [] }, items = okviriU(cartItems());
      items.forEach(function (it, i) {
        var st = nadjiSt(it.staklo);
        if (st && (st.bez || st.savet)) return;
        if ((f.get('dn_' + i) || 'Upisaću dioptriju') !== 'Upisaću dioptriju') return;
        var par = items.length > 1 ? ' (par ' + (i + 1) + ')' : '';
        var g = function (k) { return order.elements['r' + i + '_' + k]; };
        var lose = function (k, opis) { out.poruke.push(opis + par); out.polja.push(g(k)); };
        [['od', 'desno oko'], ['os', 'levo oko']].forEach(function (o) {
          var sph = g(o[0] + '_sph'), cyl = g(o[0] + '_cyl'), ax = g(o[0] + '_ax');
          if (!sph.value.trim()) lose(o[0] + '_sph', 'SPH ' + o[1] + ' (upišite, npr. -1,25 ili 0)');
          else if (rxBroj(sph.value, 25) === null) lose(o[0] + '_sph', 'SPH ' + o[1] + ' (broj, npr. -1,25)');
          var c = cyl.value.trim() ? rxBroj(cyl.value, 10) : 0;
          if (c === null) lose(o[0] + '_cyl', 'CYL ' + o[1] + ' (broj, npr. -0,50)');
          if (c && !/^\d{1,3}$/.test(ax.value.trim()) || c && parseInt(ax.value, 10) > 180) lose(o[0] + '_ax', 'AX ' + o[1] + ' (0 do 180)');
        });
        var ad = g('add');
        if (ad.value.trim() && rxBroj(ad.value, 4) === null) lose('add', 'ADD (broj, npr. 2,00)');
      });
      return out;
    };
    var shipAdresa = document.getElementById('ship-adresa');
    var shipRadnja = document.getElementById('ship-radnja');
    var isDostava = function () {
      if (uRadnjiSve || poziv) return false;
      var c = order.querySelector('input[name="isporuka"]:checked');
      return !c || c.value === 'Dostava na adresu';
    };
    var syncShip = function () { var d = isDostava(); shipAdresa.hidden = !d; shipRadnja.hidden = d; };
    order.querySelectorAll('input[name="isporuka"]').forEach(function (r) { r.addEventListener('change', syncShip); });
    syncShip();
    render();
    var osveziKorpu = function () {
      if (!done.hidden) { if (!cartItems().length) return; done.hidden = true; }
      render();
      syncShip();
    };
    window.addEventListener('pageshow', function (e) { if (e.persisted) osveziKorpu(); else { syncNacin(); syncShip(); } });
    window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) osveziKorpu(); });

    order.addEventListener('submit', function (e) {
      e.preventDefault();
      err.hidden = true;
      var f = new FormData(order);
      if (f.get('_honey')) return;
      if (porukaNema()) { tresi(err); err.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
      var missing = [], losa = [];
      var trazi = function (k, ime) { if (!String(f.get(k) || '').trim()) { missing.push(ime); losa.push(order.elements[k]); } };
      trazi('ime', 'ime i prezime');
      trazi('telefon', 'telefon');
      var dostava = isDostava();
      syncNacin();
      if (dostava && !specijala) { trazi('adresa', 'adresa'); trazi('naselje', 'opština ili naselje'); }
      if (!f.get('saglasnost')) { missing.push('saglasnost'); losa.push(order.elements.saglasnost); }
      var losaRx = proveriRx(f);
      if (losaRx.poruke.length) { missing = losaRx.poruke; losa = losaRx.polja; }
      if (missing.length) {
        err.textContent = (losaRx.poruke.length && missing === losaRx.poruke ? 'Proverite dioptriju: ' : 'Popunite: ') + missing.join(', ') + '.'; err.hidden = false; tresi(err);
        losa.forEach(function (el) { if (el) { el.classList.add('is-greska'); el.setAttribute('aria-invalid', 'true'); tresi(el.closest('.field, .consent') || el); } });
        if (losa[0]) losa[0].focus({ preventScroll: true });
        (losa[0] && (losa[0].closest('.field, .consent') || losa[0]) || err).scrollIntoView({ block: 'center', behavior: 'smooth' });
        return;
      }
      var items = cartItems(), okv = okviriU(items), bezOkvira = okv.length === 0;
      var total = 0, od = false;
      var lines = items.map(function (it, i) {
        if (jeFut(it)) {
          total += futCena(it);
          return (i + 1) + '. Futrola ' + it.ime + (it.sifra ? ' (šifra ' + it.sifra + ')' : '') + ', ' + rsd(futCena(it));
        }
        var st = nadjiSt(it.staklo);
        var tmOkvir = it.tm || /^tony-morgan/.test(it.slug || '');
        total += (it.cena || 0) + stCena(st);
        if (st && st.cena_od) od = true;
        var sc = !st || st.savet ? 'bira se telefonom' : st.bez ? '0' : (st.cena_od ? 'od ' : '') + rsd(stCena(st));
        return (i + 1) + '. ' + it.ime + (it.boja ? ', ' + it.boja : '') + (it.sifra ? ' (šifra ' + it.sifra + ')' : '') +
          ', okvir ' + (it.cena ? rsd(it.cena) : 'cena na upit') + ', stakla: ' + it.staklo + (it.stBoja ? ', boja ' + it.stBoja : '') + ' (' + sc + ')' + (tmOkvir ? ', futrola: Tony Morgan (uz okvir)' : it.futrola ? ', futrola: ' + it.futrola : '');
      });
      var v = function (k) { return String(f.get(k) || '').trim() || '-'; };
      var data = {
        _subject: 'Nova porudžbina sa sajta: ' + f.get('ime'),
        _template: 'table',
        _captcha: 'false',
        'Ime i prezime': f.get('ime'), 'Telefon': f.get('telefon'), 'Email': f.get('email') || '-'
      };
      data[bezOkvira ? 'Futrole' : okv.length < items.length ? 'Naočare i futrole' : 'Naočare'] = lines.join('\n');
      data['Ukupno'] = total ? (od ? 'od ' : '') + rsd(total) : 'cena na upit';
      okv.forEach(function (it, i) {
        var nacin = f.get('dn_' + i) || 'Upisaću dioptriju';
        var pre = okv.length > 1 ? 'Par ' + (i + 1) + ' (' + it.ime + ') ' : '';
        var sx = nadjiSt(it.staklo);
        if (sx && (sx.bez || sx.savet)) { data[pre + 'Dioptrija'] = sx.bez ? 'nije potrebna (bez stakala)' : 'dogovara se telefonom'; return; }
        data[pre + 'Dioptrija'] = nacin + (rxStanje[it.id] && rxStanje[it.id].spec ? ', SPECIJALA (preko granice), cena stakala na upit' : '');
        if (nacin === 'Upisaću dioptriju') {
          var r = function (k) { return v('r' + i + '_' + k); };
          data[pre + 'Desno oko (OD)'] = 'SPH ' + r('od_sph') + ', CYL ' + r('od_cyl') + ', AX ' + r('od_ax');
          data[pre + 'Levo oko (OS)'] = 'SPH ' + r('os_sph') + ', CYL ' + r('os_cyl') + ', AX ' + r('os_ax');
          data[pre + 'PD'] = r('pd'); data[pre + 'ADD'] = r('add'); data[pre + 'Datum recepta'] = r('datum');
        }
      });
      var vrsta = poziv ? 'poziv' : specijala && !uRadnjiSve ? 'upit' : uRadnjiSve ? 'dogovor' : 'porudzbina';
      if (vrsta === 'poziv') {
        data._subject = 'POZVATI ' + rokPoziva() + ', savet za stakla: ' + f.get('ime');
        data['Vrsta'] = 'Savet telefonom: pozvati kupca ' + rokPoziva() + ' da se izaberu stakla.';
      } else if (vrsta === 'upit') {
        data._subject = 'UPIT za specijalu sa sajta: ' + f.get('ime');
        data['Vrsta'] = 'UPIT, nije porudžbina: dioptrija preko granice (specijala). Pozvati kupca za cenu i rok.';
      } else if (vrsta === 'dogovor') {
        data._subject = 'Dogovor u radnji sa sajta: ' + f.get('ime');
        data['Vrsta'] = 'Dogovor u radnji: dioptrija u radnji.';
      } else data['Vrsta'] = bezOkvira ? 'Porudžbina, samo futrole: bez stakala, potvrdni poziv nije potreban; potvrda dana mejlom ili telefonom' + (f.get('email') ? '.' : '; kupac nema email: javiti se telefonom.') : 'Porudžbina';
      if (poziv) {
        data['Isporuka'] = 'Dogovoriti u pozivu';
      } else if (uRadnjiSve) {
        data['Isporuka'] = 'Dogovor u radnji (dioptrija u radnji), kupac zove ili čeka poziv';
      } else if (dostava) {
        data['Isporuka'] = 'Dostava na adresu, pouzeće (gotovina)';
        data['Adresa'] = v('adresa') + ', ' + v('naselje') + ', Beograd';
      } else {
        data['Isporuka'] = 'Preuzimanje u radnji, TC Medaković 3';
      }
      data['Napomena'] = v('napomena');
      if (f.get('email')) data._replyto = f.get('email');
      var btn = !poziv && (uRadnjiSve || specijala) ? order.querySelector('.order-poruka') : order.querySelector('.order-submit'), btnTxt = btn.textContent;
      btn.disabled = true; btn.textContent = 'Šaljem...';
      var api = order.getAttribute('data-api');
      var telo = data;
      if (api) {
        telo = {
          stavke: items.map(function (it) {
            if (jeFut(it)) return { vrsta: 'futrola', id: it.fid };
            return { slug: it.slug, boja: it.boja, staklo: it.staklo, staklo_boja: it.stBoja || '', futrola: it.tm || /^tony-morgan/.test(it.slug || '') ? '' : it.futrola || '' };
          }),
          dioptrija: items.map(function (it) {
            var i = okv.indexOf(it);
            if (i < 0) return {};
            var o = { nacin: f.get('dn_' + i) || 'Upisaću dioptriju' };
            rxKljucevi.forEach(function (k) { o[k] = String(f.get('r' + i + '_' + k) || '').trim(); });
            return o;
          }),
          kupac: { ime: f.get('ime'), telefon: f.get('telefon'), email: f.get('email') || '' },
          isporuka: { nacin: isDostava() ? 'dostava' : 'radnja', adresa: f.get('adresa') || '', naselje: f.get('naselje') || '' },
          napomena: f.get('napomena') || '', saglasnost: !!f.get('saglasnost'),
          turnstile: f.get('cf-turnstile-response') || '', _honey: f.get('_honey') || ''
        };
      }
      fetch(api || order.getAttribute('data-endpoint'), {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(telo)
      }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
        .then(function (res) {
          if (!res.ok || String(res.j && res.j.success) === 'false' || (api && !(res.j && res.j.ok))) throw new Error(res.j && (res.j.greska || res.j.message) || 'greška');
          if (api && res.j.vrsta) vrsta = res.j.vrsta;
          writeCart([]);
          try { localStorage.removeItem(PKEY); } catch (e) { /* nije bitno */ }
          var dn = {
            poziv: ['Hvala, zahtev je poslat.', 'Zovemo Vas ' + rokPoziva() + ' da zajedno izaberemo stakla i dogovorimo dostavu.'],
            upit: ['Hvala, upit je poslat.', 'Za ovu dioptriju stakla se rade po porudžbini. Javljamo Vam se telefonom sa cenom i rokom, pa tek onda pravimo porudžbinu.'],
            dogovor: ['Hvala, poruka je poslata.', 'Javljamo Vam se telefonom da dogovorimo termin u radnji.']
          }[vrsta];
          if (vrsta === 'porudzbina' && bezOkvira && SF.gotovo) {
            dn = SF.gotovo;
            var nz = document.getElementById('order-nazad');
            if (nz && SF.nazad) { nz.textContent = SF.nazad[0]; nz.href = SF.nazad[1]; }
          }
          if (dn) { done.querySelector('h2').textContent = dn[0]; done.querySelector('p').textContent = dn[1]; }
          order.hidden = true; done.hidden = false;
          if (typeof window.gtag === 'function') window.gtag('event', 'porudzbina_poslata', { value: total, currency: 'RSD' });
          window.scrollTo(0, 0);
        })
        .catch(function () {
          err.innerHTML = 'Porudžbina nije poslata. Pokušajte ponovo ili nas pozovite na <a class="text-link" href="tel:+381603175264">060 3175264</a>.';
          err.hidden = false;
        })
        .then(function () { btn.disabled = false; btn.textContent = btnTxt; });
    });
  }
  var targets = document.querySelectorAll(
    '.h2, .wall-item, .clip-photo, .svc-list li, .usl li, .story-text, .visit-block, .visit-map, .link-card, .photo, .cta-panel'
  );
  if (!reduceMotion && 'IntersectionObserver' in window) {
    targets.forEach(function (el) { el.classList.add('reveal'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry, i) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        setTimeout(function () { el.classList.add('is-visible'); }, (i % 6) * 70);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    targets.forEach(function (el) { io.observe(el); });
  }
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
