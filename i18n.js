// Nederlands staat in de pagina zelf; dit bestand maakt er Engels van.
window.Taal = (() => {
const EN = {
'Barbershop Enes, barbier in Meppel':'Barbershop Enes, barber in Meppel','Afspraak maken bij Barbershop Enes':'Book with Barbershop Enes',
'Naar de inhoud':'Skip to content','Hoofdmenu':'Main menu','Menu openen':'Open menu','Menu sluiten':'Close menu','Menu op telefoon':'Phone menu','Taal':'Language',
'Diensten':'Services','Prijzen':'Prices','Over Enes':'About Enes','Kapsels':'Haircuts','Bezoek':'Visit','Afspraak maken':'Book a visit','Bel Enes':'Call Enes','Bel Enes, 06 15382064':'Call Enes, 06 15382064','Bekijk prijzen':'See prices',
'De enige echte barbier van Meppel':'The one true barber of Meppel','Knippen, fades en baarden aan het Prinsenplein. Alleen op afspraak.':'Haircuts, fades and beards on Prinsenplein. By appointment only.',
'Video pauzeren':'Pause video','Video afspelen':'Play video',
'Waarvoor kom je?':'What are you coming for?','Kies je behandeling. Je maakt de afspraak daarna in één bericht.':'Pick your treatment. You then book it in one message.',
'Knippen':'Haircut','Schaar, tondeuse of fade. Wassen en föhnen kan erbij.':'Scissors, clippers or a fade. Wash and blow-dry if you like.','Knippen en baard':'Haircut and beard','In één keer klaar, van kruin tot kin.':'All done in one go, from crown to chin.','Baard':'Beard','In model met een fade, strak langs de lijnen.':'Shaped with a fade and clean lines.',
'Prijslijst':'Price list','Tik een behandeling aan om er een afspraak voor te maken.':'Tap a treatment to book it.','Tarieven vanaf 16 december 2026.':'Prices from 16 December 2026.',
'Knippen, wassen en föhnen':'Haircut, wash and blow-dry','Knippen en baard in model':'Haircut and beard trim','Alleen zijkanten, fade en bijwerken':'Sides only, fade and tidy-up','Tondeuse, één lengte':'Clippers, one length','Tondeuse met fade':'Clippers with a fade','Alleen baard, model en fade':'Beard only, shape and fade','Kinderen tot en met 11 jaar':'Children up to 11','Knippen 65+ actie':'Haircut, 65+ offer',
'Je zit bij Enes':'You’re in Enes’s chair','Kurkschors aan de muur, visgraat op de vloer en Enes achter je stoel.':'Cork bark on the wall, herringbone on the floor and Enes behind your chair.','Haar, baard of allebei, met de tondeuse, de schaar of het open mes. Je maakt van tevoren een afspraak, dus je stoel is vrij als je binnenkomt. Neem je zoon gerust mee.':'Hair, beard or both, with clippers, scissors or the open razor. You book ahead, so your chair is free when you walk in. Feel free to bring your son.',
'Enes van achteren in zijn trui met logo, in de spiegel zie je hem aan het werk':'Enes from behind in his logo sweater, at work in the mirror',
'Vers uit de stoel':'Fresh from the chair','Klanten van Enes, van zijn eigen Instagram.':'Enes’s clients, from his own Instagram.','Filter de foto’s':'Filter the photos','Alles':'All','Fade':'Fade','Klassiek':'Classic','Toon alle kapsels':'Show all haircuts','Meer op Instagram':'More on Instagram',
'Mid fade met volle baard':'Mid fade with full beard','Lage fade, haar naar achteren':'Low fade, hair swept back','Mullet met opgeschoren zijkant':'Mullet with clipped sides','Zijscheiding met skin fade':'Side part with skin fade','Grijs en kort, met lange baard':'Short grey hair with long beard','Hoge skin fade met krullen':'High skin fade with curls','Achterover met taper in de nek':'Swept back with tapered neck','Achterover met volle baard':'Swept back with full beard','Kort opzij met lage fade':'Short sides with low fade','Strak kort met volle baard':'Sharp and short with full beard','Kuif omhoog met fade':'Quiff with fade','Kort en blond met korte baard':'Short blond hair and short beard','Klassiek kort in grijs':'Classic short cut in grey','Zijkant kort, baard op lengte':'Short sides, longer beard','Kort krullend, rondom gelijk':'Short curls, even all round','Kort en blond, strak opzij':'Short and blond, neat sides',
'Eén keer zitten':'One sitting','Zelfde klant, zelfde stoel. Schuif de lijn opzij en zie wat eraf ging.':'Same client, same chair. Slide the line and see what came off.','Voor':'Before','Na':'After','Schuif tussen voor en na':'Slide between before and after',
'Na: kort opgeschoren zijkanten, haar naar achteren en een strak bijgewerkte baard':'After: clipped sides, hair swept back and a neatly trimmed beard','Voor: haar tot over de schouders en een volle, wilde baard':'Before: hair past the shoulders and a full, wild beard',
'5 van 5 sterren':'5 out of 5 stars','113 reviews op Google':'113 reviews on Google','Stand 27 december 2026.':'As of 27 December 2026.','Lees ze op Google':'Read them on Google','Vorige reviews':'Previous reviews','Volgende reviews':'Next reviews','Reviews, schuif opzij':'Reviews, slide sideways',
'Voor thuis':'To take home','Goldstyle, te koop in de zaak.':'Goldstyle, sold in the shop.','Producten en prijzen':'Products and prices','Baardolie':'Beard oil','Krullencrème':'Curl cream','Haargel':'Hair gel','Haarpoeder':'Hair powder','De decemberactie loopt tot en met 31 december.':'The December offer runs until 31 December.','Het schap in de zaak met wax, aftershave en verzorgingsproducten':'The shelf in the shop with wax, aftershave and grooming products',
'Cadeaubon van Barbershop Enes met ruimte voor bedrag, naam en geldigheid':'Barbershop Enes gift card with space for amount, name and expiry date','Geef een knipbeurt cadeau':'Give a haircut as a gift','Jij kiest het bedrag. Zet de cadeaubon bij je aanvraag.':'You choose the amount. Add the gift card to your request.',
'De gevel van Barbershop Enes met zwart uithangbord en een boog van zwarte en gouden ballonnen':'The front of Barbershop Enes with a black sign and an arch of black and gold balloons','Openingstijden':'Opening hours',
'Maandag':'Monday','Dinsdag':'Tuesday','Woensdag':'Wednesday','Donderdag':'Thursday','Vrijdag':'Friday','Zaterdag':'Saturday','Zondag':'Sunday','Gesloten':'Closed','Op 1 januari is de zaak gesloten.':'The shop is closed on 1 January.','Plan je route':'Plan your route',
'Volg en vind Enes':'Follow and find Enes','Conceptvoorstel van RaadWajeeh Digital, nog niet de officiële website van Barbershop Enes.':'Concept by RaadWajeeh Digital, not yet the official website of Barbershop Enes.',
'Deze website plaatst geen cookies en meet geen bezoekers. Alleen je taalkeuze wordt op je eigen toestel bewaard. Wat je op de afspraakpagina invult, blijft op je toestel tot je het zelf via WhatsApp verstuurt.':'This website places no cookies and does not track visitors. Only your language choice is kept on your own device. What you fill in on the booking page stays on your device until you send it through WhatsApp yourself.','Sta je op een foto en wil je dat niet? Bel 06 15382064, dan gaat de foto eraf.':'Are you in a photo and would you rather not be? Call 06 15382064 and it will be removed.','Sluiten':'Close',
'Foto':'Photo','Vorige foto':'Previous photo','Volgende foto':'Next photo',
'Kies wat je wilt. Je aanvraag staat daarna klaar in WhatsApp.':'Choose what you want. Your request is then ready in WhatsApp.','Stel een vraag':'Ask a question','Bekijk kapsels':'See haircuts','Alleen baard':'Beard only','Kind of 65+':'Child or 65+','Welke behandeling?':'Which treatment?','Wanneer komt het uit?':'When suits you?','Enes bevestigt de precieze tijd in WhatsApp.':'Enes confirms the exact time in WhatsApp.','Iets erbij?':'Anything else?','Mag je overslaan':'Optional','Van wie is de afspraak?':'Who is it for?','Je naam':'Your name','Opmerking':'Note','Bijvoorbeeld: graag na 16.00 uur':'For example: after 16:00 please','Je aanvraag':'Your request','Samen':'Total','Stuur via WhatsApp':'Send via WhatsApp','WhatsApp opent met dit bericht. Je drukt zelf op verzenden.':'WhatsApp opens with this message. You press send yourself.',
'Ochtend':'Morning','Middag':'Afternoon','Avond':'Evening','Vandaag':'Today','Cadeaubon':'Gift card','Kies eerst waarvoor je komt.':'First choose what you are coming for.','Kies een behandeling uit de lijst.':'Choose a treatment from the list.','Vul je naam in, dan weet Enes wie er komt.':'Enter your name so Enes knows who is coming.',
'zondag':'Sunday','maandag':'Monday','dinsdag':'Tuesday','woensdag':'Wednesday','donderdag':'Thursday','vrijdag':'Friday','zaterdag':'Saturday','vandaag':'today',
'januari':'January','februari':'February','maart':'March','april':'April','mei':'May','juni':'June','juli':'July','augustus':'August','september':'September','oktober':'October','november':'November','december':'December',
'Kies je behandeling en je dag, en stuur je aanvraag via WhatsApp naar Barbershop Enes in Meppel.':'Choose your treatment and day, and send your request to Barbershop Enes in Meppel through WhatsApp.','Barbershop Enes aan het Prinsenplein in Meppel. Knippen, fades en baarden, alleen op afspraak.':'Barbershop Enes on Prinsenplein in Meppel. Haircuts, fades and beards, by appointment only.'
};
const REGELS = [
  [/^5,0$/, '5.0'],
  [/^Nu open, vandaag tot (\d+)\.(\d+)$/, 'Open now, until $1:$2 today'],
  [/^Nu gesloten, (\S+) open vanaf (\d+)\.(\d+)$/, (_, d, u, m) => `Closed now, opens ${EN[d] || d} at ${u}:${m}`],
  [/^(\d+)\.(\d+) tot (\d+)\.(\d+)$/, '$1:$2 to $3:$4'],
  [/^(vanaf )?€\s(\d+),(\d\d)$/, (_, v, a, b) => `${v ? 'from ' : ''}€\u00a0${a}.${b}`],
  [/^(\d+) (jan|feb|maa|apr|mei|jun|jul|aug|sep|okt|nov|dec)$/, (_, d, m) => `${d} ${{maa:'Mar',mei:'May',okt:'Oct'}[m] || m[0].toUpperCase() + m.slice(1)}`],
  [/^(.+), op Google$/, '$1, on Google'],
  [/^Vergroot: (.+)$/, (_, n) => `Enlarge: ${EN[n] || n}`]
];
const ATTR = ['aria-label', 'alt', 'placeholder'];
let taal = 'nl';
const bron = new WeakMap(), missen = new Set();
const t = nl => {
  if (taal === 'nl') return nl;
  if (Object.hasOwn(EN, nl)) return EN[nl];
  for (const [r, v] of REGELS) if (r.test(nl)) return nl.replace(r, v);
  if (/[a-z]{3}/i.test(nl)) missen.add(nl);
  return nl;
};
// Onthoudt per plek de Nederlandse tekst; is de tekst intussen door de site vernieuwd, dan geldt de nieuwe
const zet = (houder, sleutel, nu, schrijf) => {
  let b = bron.get(houder); if (!b) bron.set(houder, b = {});
  if (!b[sleutel] || nu !== b[sleutel].uit) b[sleutel] = {nl: nu};
  const schoon = b[sleutel].nl.trim().replace(/\s+/g, ' '); if (!schoon) return;
  const uit = taal === 'nl' ? b[sleutel].nl : b[sleutel].nl.match(/^\s*/)[0] + t(schoon.replace(/ (?=\d+,\d\d$)/, '\u00a0')) + b[sleutel].nl.match(/\s*$/)[0];
  b[sleutel].uit = uit; if (uit !== nu) schrijf(uit);
};
const vertaal = (wortel = document.body) => {
  const w = document.createTreeWalker(wortel, NodeFilter.SHOW_TEXT, n => n.parentElement.closest('script,style,noscript,[data-zelf],blockquote p') ? 2 : 1);
  for (let n; (n = w.nextNode());) zet(n, 'tekst', n.nodeValue, v => { n.nodeValue = v; });
  [wortel, ...wortel.querySelectorAll('[aria-label],[alt],[placeholder]')].forEach(e => ATTR.forEach(a => { if (e.hasAttribute?.(a) && e.getAttribute(a)) zet(e, a, e.getAttribute(a), v => e.setAttribute(a, v)); }));
};
const kies = nieuw => {
  taal = nieuw === 'en' ? 'en' : 'nl'; document.documentElement.lang = taal;
  const kop = document.querySelector('title'), oms = document.querySelector('meta[name=description]');
  zet(kop, 'tekst', kop.textContent, v => { kop.textContent = v; }); zet(oms, 'content', oms.content, v => { oms.content = v; });
  vertaal();
  document.querySelectorAll('[data-taal]').forEach(b => b.setAttribute('aria-pressed', b.dataset.taal === taal));
};
return {t, vertaal, kies, missen, get nu() { return taal; }};
})();
