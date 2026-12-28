/* hiro.se – sidans logik. Ingen ramverkskod, inga beroenden.
   Juridiken (LEGAL) är en kopia av hiro-app/packages/shared/src/legal.ts – uppdatera båda samtidigt. */
(() => {
'use strict';

/* Korten i toppen. Påhittade annonser. */
const JOBS = [
  { title: 'Elektriker', company: 'Norrvik El', place: 'Upplands Väsby', pay: '36–41 000 kr', letter: 'N', color: '#f6cd85', hello: 'Hej! Kul att du vill jobba hos oss. Har du tid att komma förbi på torsdag?' },
  { title: 'Kock', company: 'Restaurang Tallkotten', place: 'Gävle', pay: '31–34 000 kr', letter: 'T', color: '#8ce6b8', hello: 'Tja! Vill du provlaga med oss en kväll i veckan?' },
  { title: 'Redovisningsekonom', company: 'Lindqvist & Berg', place: 'Solna', pay: '38–44 000 kr', letter: 'L', color: '#f6a3c0', hello: 'Hej! Vi såg att du kan bokslut. Ska vi höras i morgon efter lunch?' },
  { title: 'C-chaufför', company: 'Åkeri Nordanvind', place: 'Borlänge', pay: '32–35 000 kr', letter: 'Å', color: '#8cc7ff', hello: 'Hej! Fasta turer och hemma varje kväll. När kan vi ringa dig?' }
];

/* Prisnivåerna: max antal annonser, namn, pris, period, vad som ingår. */
const PLANS = [
  { max: 6, name: 'Gratis', price: '0 kr', per: 'för alltid', gets: 'Ja-listan och grundsiffror ingår.' },
  { max: 20, name: 'Pro', price: '499 kr', per: 'per bolag och månad', gets: 'Mer data och insikter.' },
  { max: 50, name: 'Business', price: '999 kr', per: 'per bolag och månad', gets: 'Som Pro, plus export av all data.' },
  { max: Infinity, name: 'Enterprise', price: 'Offert', per: 'priset sätter vi ihop', gets: 'Allt i Business, för fler än 50.' }
];

const LEGAL = {"privacy": {"title": "Integritetspolicy", "updated": "2026-10-29", "sections": [{"heading": "1. Vilka vi är", "paragraphs": ["Den här tjänsten (\"appen\") drivs av Hiro Group AB, org.nr 559603-3117, i Sverige. Hiro Group AB är personuppgiftsansvarig för de uppgifter som samlas in och behandlas i tjänsten. Tjänsten matchar arbetssökande med rekryterare och jobbannonser."]}, {"heading": "2. Vilka uppgifter vi samlar in", "paragraphs": ["Vi samlar endast in de uppgifter som behövs för att tjänsten ska fungera: e-postadress, kontotyp (arbetssökande eller rekryterare), namn, ort, eventuell profilbild, och — beroende på kontotyp — yrkesprofil (rubrik, presentation, kompetenser, erfarenhet, utbildning, löneintervall, distanspreferens) eller företagsprofil (företagsnamn, logotyp, titel, företagsbeskrivning). Rekryterare kan även publicera jobbannonser. Vi sparar dina swipes, matchningar och meddelanden för att leverera matchnings- och chattfunktionen.", "Vi tillämpar dataminimering: vi samlar inte in fler uppgifter än de som anges här, och vi använder ingen dold spårning.", "Laddar du upp ett CV för att få hjälp att fylla i din profil, sparas inte själva filen — bara den text du väljer att spara.", "Dina meddelanden till AI-assistenten sparas i 90 dagar och raderas sedan automatiskt. Du kan när som helst rensa hela chatten själv med \"Rensa\" i panelen, och raderar du ditt konto försvinner chatten med det. För att assistenten ska kunna svara skickas dina meddelanden och den fråga du ställer till Mistral (ett företag inom EU) som behandlar dem för att formulera svaret.", "Orten du skriver in översätts till en ungefärlig koordinat, så att vi kan visa jobb och kandidater i närheten och sortera flödet efter avstånd. Koordinaten räknas fram ur orten du själv har angett — inte ur din enhet. Trycker du på \"Använd min plats\" används enhetens position bara just då, för att sortera flödet, och sparas inte. Själva ortsuppslagningen görs mot OpenStreetMap/Nominatim, som tar emot ortsnamnet men ingen uppgift om vem du är."]}, {"heading": "3. Ändamål och rättslig grund", "paragraphs": ["Uppgifterna behandlas för att kunna skapa ditt konto, visa relevanta jobb eller kandidater, skapa matchningar och möjliggöra meddelanden. Den rättsliga grunden är ditt samtycke, som du lämnar uttryckligen när du skapar kontot, samt att behandlingen krävs för att fullgöra tjänsten."]}, {"heading": "4. Synlighet mellan användare", "paragraphs": ["Tjänsten är tvåsidig och bygger på att visa din profil för motparten redan innan en matchning har skapats:", "Den här synligheten är nödvändig för att matchningsflödet ska fungera och omfattas av det samtycke du lämnar när du skapar kontot."], "bullets": ["Som arbetssökande är din yrkesprofil — rubrik, presentation, kompetenser och löneintervall — synlig för inloggade rekryterare som använder tjänsten för att hitta kandidater, även innan någon matchning har skapats.", "Som rekryterare är ditt företags information — företagsnamn, logotyp och företagsbeskrivning — synlig för inloggade arbetssökande så att de kan se vem som ligger bakom en jobbannons."]}, {"heading": "5. Lagring och delning", "paragraphs": ["Uppgifterna lagras hos vår leverantör Supabase i en databas inom EU, vilket uppfyller kravet på datalagring inom EU/EES. Vi säljer inte dina uppgifter och delar dem inte med tredje part i marknadsförings- syfte.", "AI-assistenten drivs med en språkmodell från Mistral, som är ett företag inom EU. Det som skickas dit är din fråga och de senaste meddelandena i chatten, plus en sammanfattning av din egen aktivitet i appen: din profil, dina matchningar och de meddelanden som hör till dem. Inget annat skickas, och uppgifterna används bara för att ta fram svaret.", "En profil du själv skickar till en arbetsgivares rekryteringssystem (till exempel Teamtailor) hålls därefter av arbetsgivaren, enligt arbetsgivarens egen integritetspolicy.", "När du väljer att ansöka via e-post skickar Hiro, på din begäran, ditt personliga brev och — om du väljer det — ditt CV till den e-postadress som står i annonsen. Uppgifterna används bara för att behandla din ansökan, och arbetsgivaren ansvarar därefter för dem enligt sin egen integritetspolicy."]}, {"heading": "6. Statistik och mätning", "paragraphs": ["För att kunna förbättra tjänsten mäter vi hur den används, med verktyget PostHog. Mätningen sker utan cookies och kopplas till ditt konto enbart genom kontots id — aldrig genom ditt namn eller din e-postadress. Det vi ser är vilka sidor och funktioner som används, till exempel att en annons visas eller att ett filter ändras.", "Vi tar också emot korta inspelningar av hur tjänsten används. I dem är allt du skriver maskerat: text-, e-post- och andra inmatningsfält visas tomma, och bara klick och rörelser syns.", "Uppgifterna lagras hos PostHog inom EU (Frankfurt). Raderar du ditt konto raderas även din mätdata — raderingen tar bort personen bakom kontots id och dess händelser ur PostHog."]}, {"heading": "7. Dina rättigheter", "paragraphs": ["Du har rätt att begära tillgång till, rättelse av och radering av dina uppgifter. Du kan när som helst radera ditt konto och all tillhörande data direkt i appen (under din profil). Raderingen tar bort din profil, dina swipes, matchningar, meddelanden och uppladdade bilder."]}, {"heading": "8. Jobbannonser från JobTech", "paragraphs": ["En del av jobbannonserna i tjänsten hämtas från Arbetsförmedlingens öppna data (JobTech/Platsbanken). Dessa annonser tillhör Arbetsförmedlingen och publiceras enligt deras villkor."]}, {"heading": "9. Kontakt", "paragraphs": ["Frågor om hur vi behandlar dina personuppgifter, eller om du vill använda någon av dina rättigheter, skickar du till baltzar@hiro.se. Är du inte nöjd med hur vi hanterar dina uppgifter har du rätt att klaga hos Integritetsskyddsmyndigheten (IMY), imy.se."]}]}, "terms": {"title": "Användarvillkor", "updated": "2026-10-05", "sections": [{"heading": "1. Om tjänsten", "paragraphs": ["Tjänsten drivs av Hiro Group AB, org.nr 559603-3117, och är en plattform som matchar arbetssökande med rekryterare och jobbannonser. Arbetssökande swipar bland jobb, rekryterare swipar bland kandidater, och ett ömsesidigt intresse skapar en matchning med möjlighet att chatta."]}, {"heading": "2. Konto", "paragraphs": ["För att använda tjänsten behöver du skapa ett konto med en e-postadress och ett lösenord. Du ansvarar för att de uppgifter du lämnar är korrekta och för att hålla dina inloggningsuppgifter hemliga. Du får inte utge dig för att vara någon annan."]}, {"heading": "3. Godtagbart användande", "paragraphs": ["Innehåll som du publicerar (till exempel jobbannonser, profiler och meddelanden) ska vara lagligt, sanningsenligt och relevant. Det är inte tillåtet att publicera olagligt, kränkande eller vilseledande innehåll, eller att använda tjänsten för spam eller skadlig aktivitet. Vi får ta bort innehåll eller konton som bryter mot dessa villkor."]}, {"heading": "4. Jobbannonser från JobTech", "paragraphs": ["En del av jobbannonserna hämtas från Arbetsförmedlingens öppna data (JobTech/Platsbanken) och tillhör Arbetsförmedlingen. De publiceras i enlighet med deras användarvillkor."]}, {"heading": "5. Tjänsten tillhandahålls \"som den är\"", "paragraphs": ["Tjänsten tillhandahålls utan garantier. Vi ansvarar inte för innehåll i annonser eller profiler som publiceras av andra användare, eller för beslut som fattas utifrån information i tjänsten."]}, {"heading": "6. Radering av konto", "paragraphs": ["Du kan när som helst radera ditt konto i appen. Vid radering tas din profil, dina swipes, matchningar, meddelanden och uppladdade bilder bort, i enlighet med vår integritetspolicy."]}, {"heading": "7. Ändringar och tillämplig lag", "paragraphs": ["Vi kan komma att uppdatera dessa villkor. Svensk lag tillämpas på tjänsten och dessa villkor."]}]}};
const MONTHS = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'];

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- toppen: kortet drar sömmen med sig ---------- */
const hero = $('#top');
const front = $('.card.front');
let job = 0, cardX = 0, seam = 0, frame = 0, grab = null, busy = false, touched = false;

function fill(card, j) {
  card.style.background = j.color;
  $('.letter', card).textContent = j.letter;
  $('.title', card).textContent = j.title;
  $('.where', card).textContent = j.company + ', ' + j.place;
  $('.pay', card).textContent = j.pay;
}
function deal() {
  fill(front, JOBS[job % JOBS.length]);
  fill($('.card.back'), JOBS[(job + 1) % JOBS.length]);
}
function place(x, s) {
  cardX = x; seam = s;
  hero.style.setProperty('--x', x + 'px');
  hero.style.setProperty('--s', s + 'px');
  hero.style.setProperty('--r', Math.max(-14, Math.min(14, x / 26)) + 'deg');
}
function glide(x, s, ms) {
  cancelAnimationFrame(frame);
  if (calm.matches) { place(x, s); return Promise.resolve(); }
  const x0 = cardX, s0 = seam, t0 = performance.now();
  return new Promise((done) => {
    const step = (t) => {
      const p = Math.min(1, Math.max(0, (t - t0) / ms)), e = 1 - Math.pow(1 - p, 3);
      place(x0 + (x - x0) * e, s0 + (s - s0) * e);
      if (p < 1) frame = requestAnimationFrame(step); else done();
    };
    frame = requestAnimationFrame(step);
  });
}
function showMatch(on) {
  $('#match').hidden = !on;
  $('#deck').hidden = on;
  $('#answer').hidden = on;
  $$('.side', hero).forEach((el) => { el.hidden = on; });
}
async function decide(yes, fromButton) {
  if (busy) return;
  busy = true; touched = true;
  const half = hero.offsetWidth / 2;
  if (yes) {
    await glide(half + 260, half + 4, 480);
    const j = JOBS[job % JOBS.length];
    $('#match-title').textContent = j.company + ' sa också ja.';
    $('#match-hello').textContent = j.hello;
    $('#match-hello').style.background = j.color;
    showMatch(true);
    $('#match-title').focus({ preventScroll: true });
  } else {
    await glide(-half - 260, -half - 4, 420);
    job += 1; deal(); place(0, -half - 4);
    await glide(0, 0, 520);
    if (fromButton) $('#say-no').focus({ preventScroll: true });
  }
  busy = false;
}
front.addEventListener('pointerdown', (e) => {
  if (busy || e.button > 0) return;
  touched = true; cancelAnimationFrame(frame);
  grab = e.clientX - cardX;
  try { front.setPointerCapture(e.pointerId); } catch (err) { /* äldre webbläsare */ }
});
front.addEventListener('pointermove', (e) => {
  if (grab === null) return;
  const x = e.clientX - grab;
  place(x, x);
});
function drop(e) {
  if (grab === null) return;
  grab = null;
  if (e.type === 'pointerup' && Math.abs(cardX) > Math.min(100, hero.offsetWidth * .18)) decide(cardX > 0);
  else glide(0, 0, 320);
}
front.addEventListener('pointerup', drop);
front.addEventListener('pointercancel', drop);
$('#say-yes').addEventListener('click', () => decide(true, true));
$('#say-no').addEventListener('click', () => decide(false, true));
$('#go-on').addEventListener('click', () => {
  if (busy) return;
  job += 1; deal(); showMatch(false); place(0, seam); glide(0, 0, 620);
  $('#say-yes').focus({ preventScroll: true });
});
deal();
/* En liten knuff som visar att kortet går att dra. */
setTimeout(async () => {
  if (touched || calm.matches) return;
  await glide(96, 96, 420);
  if (!touched) glide(0, 0, 520);
}, 1300);

/* ---------- appen: orden byter skärm ---------- */
const steps = $$('.step'), shots = $$('.phone img');
steps.forEach((btn, i) => btn.addEventListener('click', () => {
  steps.forEach((b, k) => {
    b.setAttribute('aria-expanded', String(k === i));
    $('#' + b.getAttribute('aria-controls')).hidden = k !== i;
    shots[k].classList.toggle('on', k === i);
  });
}));

/* ---------- Ja-listan ---------- */
const people = $$('.person'), reqs = $$('.req');
const answer = new Map();          // person -> 'match' | 'booked' | 'gone'
let opened = people[0], last = null;

function draw() {
  const need = reqs.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.textContent);
  const left = people.filter((p) => answer.get(p) !== 'gone');
  const seen = left.filter((p) => need.every((r) => p.dataset.met.split(',').includes(r)));
  if (opened && !seen.includes(opened)) opened = seen[0] || null;
  people.forEach((p) => {
    const a = answer.get(p), open = p === opened, matched = a === 'match' || a === 'booked';
    p.hidden = !seen.includes(p);
    p.classList.toggle('open', open);
    $('.row-btn', p).setAttribute('aria-expanded', String(open));
    $('.detail', p).hidden = !open;
    $('.ask', p).hidden = matched;
    $('.matched', p).hidden = !matched;
    $('.book', p).hidden = a === 'booked';
    $('.booked', p).hidden = a !== 'booked';
    $('.state', p).textContent = a === 'booked' ? 'Intervju bokad' : matched ? 'Matchad' : p.dataset.met.split(',').length + ' av ' + reqs.length + ' krav';
  });
  const booked = people.filter((p) => answer.get(p) === 'booked').length;
  const matches = booked + people.filter((p) => answer.get(p) === 'match').length;
  $('#n-match').textContent = matches;
  $('#n-match-l').textContent = matches === 1 ? 'matchning' : 'matchningar';
  $('#n-int').textContent = booked;
  $('#n-int-l').textContent = booked === 1 ? 'intervju bokad' : 'intervjuer bokade';
  $('#removed').hidden = !last;
  $('#empty').hidden = seen.length > 0;
  $('#empty-text').textContent = left.length ? 'Ingen kandidat uppfyller alla valda krav.' : 'Ni har gått igenom alla.';
}
reqs.forEach((b) => b.addEventListener('click', () => {
  b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
  draw();
}));
people.forEach((p) => {
  const set = (value) => { answer.set(p, value); last = value === 'gone' ? p : null; draw(); };
  $('.row-btn', p).addEventListener('click', () => { opened = opened === p ? null : p; draw(); });
  $('.do-match', p).addEventListener('click', () => { set('match'); $('.book', p).focus({ preventScroll: true }); });
  $('.do-skip', p).addEventListener('click', () => { set('gone'); $('#undo').focus({ preventScroll: true }); });
  $('.book', p).addEventListener('click', () => { set('booked'); $('.booked', p).focus({ preventScroll: true }); });
});
$('#undo').addEventListener('click', () => {
  const p = last;
  answer.delete(p); last = null; opened = p; draw();
  $('.row-btn', p).focus({ preventScroll: true });
});
$('#show-all').addEventListener('click', () => {
  reqs.forEach((b) => b.setAttribute('aria-pressed', 'false'));
  if (people.every((p) => answer.get(p) === 'gone')) answer.clear();
  last = null; opened = people.find((p) => answer.get(p) !== 'gone'); draw();
  $('.row-btn', opened).focus({ preventScroll: true });
});
draw();

/* ---------- priser: en stapel per annons ---------- */
const range = $('#annonser');
const bars = Array.from({ length: Number(range.max) }, () => document.createElement('i'));
range.before(...bars);
function setAds() {
  const n = Number(range.value), plan = PLANS.find((p) => n <= p.max);
  const ads = n > 50 ? 'Fler än 50 annonser' : n + (n === 1 ? ' annons' : ' annonser');
  bars.forEach((b, i) => { b.className = (i < n ? 'on' : '') + (i === n - 1 ? ' now' : ''); });
  $('#p-sum').textContent = plan.price;
  $('#p-ads').textContent = ads;
  $('#p-plan').textContent = plan.name + ', ' + plan.per + '.';
  $('#p-gets').textContent = plan.gets;
  range.setAttribute('aria-valuetext', ads + ', ' + plan.name + ', ' + plan.price);
}
range.addEventListener('input', setAds);
setAds();

/* ---------- slutet: sömmen följer muspekaren ---------- */
const end = $('#end');
let edge = 50, goal = 50, chase = 0;
function follow(to) {
  goal = to;
  if (chase) return;
  const step = () => {
    const d = goal - edge, there = calm.matches || Math.abs(d) < .05;
    edge = there ? goal : edge + d * .22;
    end.style.setProperty('--e', edge.toFixed(2) + '%');
    chase = there ? 0 : requestAnimationFrame(step);
  };
  chase = requestAnimationFrame(step);
}
end.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const r = end.getBoundingClientRect();
  follow(100 * (e.clientX - r.left) / r.width);
});
end.addEventListener('pointerleave', () => follow(50));

/* ---------- integritet och villkor ---------- */
const dlg = $('#legal');
function openLegal(key) {
  const d = LEGAL[key];
  const u = d.updated.split('-');
  $('#legal-h').textContent = d.title;
  $('#legal-up').textContent = 'Senast uppdaterad ' + Number(u[2]) + ' ' + MONTHS[Number(u[1]) - 1] + ' ' + u[0];
  $('#legal-body').innerHTML = d.sections.map((s) =>
    '<section class="lsec"><h3>' + esc(s.heading) + '</h3>' +
    s.paragraphs.map((p) => '<p>' + esc(p) + '</p>').join('') +
    (s.bullets ? '<ul>' + s.bullets.map((b) => '<li>' + esc(b) + '</li>').join('') + '</ul>' : '') +
    '</section>').join('');
  if (!dlg.open) dlg.showModal();
  $('#legal-body').scrollTop = 0;
}
const HASH = { '#integritet': 'privacy', '#villkor': 'terms' };
$$('[data-legal]').forEach((a) => a.addEventListener('click', (e) => {
  e.preventDefault();
  history.replaceState(null, '', a.getAttribute('href'));
  openLegal(a.dataset.legal);
}));
$('#legal-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => {
  const r = dlg.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
});
dlg.addEventListener('close', () => {
  if (HASH[location.hash]) history.replaceState(null, '', location.pathname + location.search);
});
window.addEventListener('hashchange', () => { if (HASH[location.hash]) openLegal(HASH[location.hash]); });
if (HASH[location.hash]) openLegal(HASH[location.hash]);
})();
