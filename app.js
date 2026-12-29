(() => {
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const stil = matchMedia('(prefers-reduced-motion:reduce)').matches;
const TEL = '31615382064', {t, vertaal} = Taal;

// Openingstijden in minuten, zondag = 0
const UREN = {2:[600,1080],3:[600,1080],4:[600,1080],5:[600,1260],6:[600,1020]};
const DICHT = ['2026-12-25','2026-12-26','2027-01-01'];
const DAG = ['zondag','maandag','dinsdag','woensdag','donderdag','vrijdag','zaterdag'];
const MND = ['januari','februari','maart','april','mei','juni','juli','augustus','september','oktober','november','december'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const nu = new Date(new Date().toLocaleString('en-US',{timeZone:'Europe/Amsterdam'}));
const vandaag = iso(nu), min = nu.getHours()*60 + nu.getMinutes();
const uur = m => `${Math.floor(m/60)}.${String(m%60).padStart(2,'0')}`;
const tijd = d => DICHT.includes(iso(d)) ? null : UREN[d.getDay()];
const plus = i => { const d = new Date(nu); d.setDate(d.getDate()+i); return d; };
let status = '';
const open_ = tijd(nu);
if (open_ && min >= open_[0] && min < open_[1]) status = `Nu open, vandaag tot ${uur(open_[1])}`;
else for (let i = 0; i < 9; i++) {
  const d = plus(i), u = tijd(d);
  if (u && (i || min < u[0])) { status = `Nu gesloten, ${i ? DAG[d.getDay()] : 'vandaag'} open vanaf ${uur(u[0])}`; break; }
}
$$('.nu').forEach(e => e.textContent = status);
$$(`.uren tr[data-d="${nu.getDay()}"]`).forEach(e => e.classList.add('dag'));
if (vandaag <= '2027-01-01') $$('.feest').forEach(e => e.hidden = false);
const actie = vandaag <= '2026-12-31';
const euro = n => '€\u00a0' + n.toFixed(2).replace('.', ',');
let naTaal = () => {};

// Kop: doorzichtig boven de video, dicht na het scrollen
const kop = $('#top'), balk = $('.balk');
const scroll = () => { kop.classList.toggle('dicht', scrollY > 60); balk?.classList.toggle('aan', scrollY > innerHeight*.7); };
addEventListener('scroll', scroll, {passive:true}); scroll();

// Vensters
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-dicht]')) d.close(); }));
const menu = $('#dmenu'), knop = $('#menu');
knop.onclick = () => { menu.showModal(); knop.setAttribute('aria-expanded', 'true'); };
menu.addEventListener('close', () => knop.setAttribute('aria-expanded', 'false'));
menu.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => menu.close()));
$('#pv').onclick = () => $('#dpriv').showModal();

// Video
const film = $('#film');
if (film) {
  const p = $('#pauze'), zet = () => { const s = film.paused; p.setAttribute('aria-label', s ? 'Video afspelen' : 'Video pauzeren'); p.querySelector('use').setAttribute('href', s ? '#i-speel' : '#i-pauze'); vertaal(p); };
  film.muted = true;
  film.addEventListener('playing', () => film.classList.add('loopt'));
  film.addEventListener('play', zet); film.addEventListener('pause', zet);
  if (stil) { film.autoplay = false; film.pause(); } else film.play().catch(zet);
  let zelf = stil; zet();
  p.onclick = () => { zelf = !film.paused; film.paused ? film.play() : film.pause(); };
  new IntersectionObserver(([e]) => { if (zelf) return; e.isIntersecting ? film.play().catch(() => {}) : film.pause(); }).observe($('#hero'));
}

// Kapsels: filter, alles tonen, vergroten
if ($('#fotos')) {
  const lis = $$('#fotos li'), lijst = $('#fotos'), meer = $('#meer');
  lijst.classList.add('kort');
  meer.onclick = () => { lijst.classList.remove('kort'); meer.hidden = true; };
  $$('.filter button').forEach(b => b.onclick = () => {
    $$('.filter button').forEach(x => x.setAttribute('aria-pressed', x === b));
    lis.forEach(l => l.hidden = !!b.dataset.f && !l.dataset.k.split(' ').includes(b.dataset.f));
    lijst.classList.toggle('kort', !b.dataset.f && !meer.hidden);
  });
  const d = $('#dfoto'); let i = 0;
  const toon = n => { const z = lis.filter(l => !l.hidden); i = (n + z.length) % z.length; const m = z[i].querySelector('img'), g = d.querySelector('img'); g.src = m.src; g.alt = ''; d.querySelector('p').textContent = z[i].querySelector('span').textContent; };
  lis.forEach(l => l.firstChild.onclick = () => { toon(lis.filter(x => !x.hidden).indexOf(l)); d.showModal(); });
  d.querySelector('.vorige').onclick = () => toon(i-1); d.querySelector('.volgende').onclick = () => toon(i+1);
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') toon(i-1); if (e.key === 'ArrowRight') toon(i+1); });
  $('#schuif input').oninput = e => $('#schuif').style.setProperty('--p', e.target.value + '%');
  const rail = $('#rail'), stap = r => rail.scrollBy({left: r*rail.firstChild.offsetWidth, behavior: stil ? 'auto' : 'smooth'});
  $('#terug').onclick = () => stap(-1); $('#verder').onclick = () => stap(1);
  if (actie) { $$('#prod tr').forEach(r => { const c = r.querySelector('td'); c.innerHTML = `<s>${c.textContent}</s><b>€ ${r.dataset.a}</b>`; }); $('#actie').hidden = false; }
}

// Afspraak samenstellen
const maak = $('#maak');
let kiesUitLink = () => {};
if (maak) {
  const DIENST = {
    was:['Knippen, wassen en föhnen',27.5], zij:['Alleen zijkanten, fade en bijwerken',22.5], tf:['Tondeuse met fade',22.5], t1:['Tondeuse, één lengte',18.5],
    kb:['Knippen en baard in model',35], baard:['Alleen baard, model en fade',18.5], kind:['Kinderen tot en met 11 jaar',22.5], 65:['Knippen 65+ actie',20]
  };
  const CAT = {knippen:['was','zij','tf','t1'], beide:['kb'], baard:['baard'], kind65:['kind','65']};
  const EXTRA = [['Wax',11,7.95],['Aftershave',14.5,9.95],['Baardolie',11.5,6.95],['Krullencrème',13.5,9.95],['Haargel',12,8.95],['Haarpoeder',10,6.95]].map(([n,p,a]) => [n, actie ? a : p]).concat([['Cadeaubon',0]]);
  const keus = {}, optie = (type, naam, waarde, html) => `<label class="optie"><input type="${type}" name="${naam}" value="${waarde}"><span>${html}</span></label>`;
  const dagen = [];
  for (let i = 0; dagen.length < 10; i++) { const d = plus(i), u = tijd(d); if (u && (i || min < u[1]-60)) dagen.push(d); }
  $('#dagen').innerHTML = dagen.map(d => optie('radio','dag',iso(d),`<b>${iso(d) === vandaag ? 'Vandaag' : DAG[d.getDay()]}</b>${d.getDate()} ${MND[d.getMonth()].slice(0,3)}`)).join('');
  $('#extra').innerHTML = EXTRA.map(([n,p]) => optie('checkbox','extra',n,`${n}${p ? ` <b>${euro(p)}</b>` : ''}`)).join('');
  const delen = () => {
    const oud = maak.deel?.value, d = dagen.find(x => iso(x) === maak.dag.value), laat = d && tijd(d)[1] > 1080;
    let l = ['Ochtend','Middag']; if (laat) l.push('Avond');
    if (d && iso(d) === vandaag) l = l.filter(x => min < {Ochtend:660, Middag:1020, Avond:1200}[x]);
    $('#delen').hidden = !d;
    $('#delen').innerHTML = l.map(x => optie('radio','deel',x,x)).join('');
    const r = maak.querySelector(`[name=deel][value="${oud}"]`); if (r) r.checked = true;
    vertaal($('#delen'));
  };
  const diensten = () => {
    const c = maak.cat.value; $('#f-dienst').hidden = !c; if (!c) return;
    $('#diensten-keuze').innerHTML = CAT[c].map(k => optie('radio','dienst',k,`${DIENST[k][0]} <b>${euro(DIENST[k][1])}</b>`)).join('');
    vertaal($('#diensten-keuze'));
    if (CAT[c].length === 1) maak.querySelector('[name=dienst]').checked = true;
  };
  const waarde = n => maak.querySelector(`[name=${n}]:checked`)?.value;
  const lees = () => {
    const k = waarde('dienst'), d = dagen.find(x => iso(x) === waarde('dag')), x = $$('[name=extra]:checked').map(e => e.value);
    keus.som = (k ? DIENST[k][1] : 0) + EXTRA.filter(e => x.includes(e[0])).reduce((s,e) => s + e[1], 0);
    const deel = waarde('deel'), naam = $('#naam').value.trim(), opm = $('#opm').value.trim();
    // Een Engelse aanvraag noemt de behandeling ook in het Nederlands, zoals Enes haar kent
    const en = Taal.nu === 'en', w = en ? {hoi:'Hi Enes, I would like to make an appointment.', b:'Treatment', kies:'still to choose', wn:'When', over:'to be agreed', x:'Also', n:'Name', o:'Note'} : {hoi:'Hoi Enes, ik wil graag een afspraak maken.', b:'Behandeling', kies:'nog kiezen', wn:'Wanneer', over:'in overleg', x:'Erbij', n:'Naam', o:'Opmerking'};
    const naamDienst = k && (en ? `${t(DIENST[k][0])} / ${DIENST[k][0]}` : DIENST[k][0]);
    return [w.hoi, '',
      `${w.b}: ${k ? `${naamDienst} (${t(euro(DIENST[k][1]))})` : w.kies}`,
      `${w.wn}: ${d ? `${t(DAG[d.getDay()])} ${d.getDate()} ${t(MND[d.getMonth()])}${deel ? `, ${t(deel).toLowerCase()}` : ''}` : w.over}`,
      x.length && `${w.x}: ${x.map(e => EXTRA.some(p => p[0] === e) ? t(e) : e).join(', ')}`, naam && `${w.n}: ${naam}`, opm && `${w.o}: ${opm}`].filter((r, i) => i < 2 || r).join('\n');
  };
  const werkBij = () => { $('#voorbeeld').textContent = lees(); $('#som').textContent = euro(keus.som); vertaal($('#som').parentNode); };
  naTaal = werkBij;
  const fout = (id, tekst) => { $('#e-'+id).textContent = tekst; vertaal($('#e-'+id)); return !tekst; };
  maak.addEventListener('change', e => {
    if (e.target.name === 'cat') { diensten(); fout('cat',''); fout('dienst',''); }
    if (e.target.name === 'dienst') fout('dienst','');
    if (e.target.name === 'dag') delen();
    werkBij();
  });
  maak.addEventListener('input', werkBij);
  $('#naam').addEventListener('blur', () => { if ($('#naam').value.trim()) { fout('naam',''); $('#naam').removeAttribute('aria-invalid'); } });
  maak.addEventListener('submit', e => {
    e.preventDefault();
    const c = fout('cat', waarde('cat') ? '' : 'Kies eerst waarvoor je komt.');
    const d = !c || fout('dienst', waarde('dienst') ? '' : 'Kies een behandeling uit de lijst.');
    const n = fout('naam', $('#naam').value.trim() ? '' : 'Vul je naam in, dan weet Enes wie er komt.');
    $('#naam').toggleAttribute('aria-invalid', !n);
    const eerste = !c ? $('[name=cat]') : !d ? $('[name=dienst]') : !n ? $('#naam') : null;
    if (eerste) { eerste.focus(); eerste.closest('fieldset').scrollIntoView({block:'center', behavior: stil ? 'auto' : 'smooth'}); return; }
    open(`https://wa.me/${TEL}?text=${encodeURIComponent(lees())}`, '_blank', 'noopener');
  });
  kiesUitLink = zoek => {
    const q = new URLSearchParams(zoek), k = q.get('d'), c = q.get('c') || Object.keys(CAT).find(x => CAT[x].includes(k));
    if (CAT[c]) { maak.querySelector(`[name=cat][value=${c}]`).checked = true; diensten(); }
    if (DIENST[k]) maak.querySelector(`[name=dienst][value="${k}"]`).checked = true;
    werkBij();
  };
  delen(); kiesUitLink(location.search);
}

// Taal: uit de link (?lang=en) of de vorige keuze, anders Nederlands
const kiesTaal = l => { Taal.kies(l); naTaal(); };
$$('[data-taal]').forEach(b => b.onclick = () => { try { localStorage.setItem('taal', b.dataset.taal); } catch {} kiesTaal(b.dataset.taal); });
let bewaard = null; try { bewaard = localStorage.getItem('taal'); } catch {}
kiesTaal(new URLSearchParams(location.search).get('lang') || bewaard || 'nl');

// Menu volgt mee: het deel dat je leest is onderstreept
if ('IntersectionObserver' in window) {
  const links = $$('.links a'), bij = links.map(a => $(a.getAttribute('href').replace(/^index\.html/, ''))).filter(Boolean);
  const io = new IntersectionObserver(es => es.forEach(e => { const a = links.find(l => l.getAttribute('href').endsWith('#' + e.target.id)); e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); }), {rootMargin: '-45% 0px -54%'});
  bij.forEach(s => io.observe(s));
}

// Voorbeeld in één bestand: beide pagina's staan in hetzelfde document
if ($('#pg-contact')) {
  const ga = (contact, anker) => { $('#pg-home').hidden = contact; $('#pg-contact').hidden = !contact; if (balk) balk.hidden = contact; const e = anker && $(anker); e ? e.scrollIntoView() : scrollTo(0, 0); scroll(); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a'); if (!a) return; const h = a.getAttribute('href');
    if (h.startsWith('contact.html')) { e.preventDefault(); kiesUitLink(h.split('?')[1] || ''); ga(true); history.pushState({c:1}, '', '#afspraak'); }
    else if (h[0] === '#' && h.length > 1 && !$('#pg-contact').hidden) { e.preventDefault(); ga(false, h === '#main' ? '' : h); history.pushState({}, '', h); }
  });
  addEventListener('popstate', () => ga(location.hash === '#afspraak', location.hash !== '#afspraak' && location.hash));
}
})();
