# hiro.se

Säljsidan för Hiro. Själva tjänsten ligger på **app.hiro.se** (repot `Skyrken/hiro-app`).

Sidan är vanlig HTML, CSS och JavaScript utan byggsteg. GitHub Pages publicerar
grenen `main` på hiro.se (domänen står i `CNAME`). En ändring som pushas till
`main` syns på hiro.se efter någon minut.

| Fil | Vad |
|---|---|
| `index.html` | All text och struktur |
| `assets/site.css` | Utseendet: färger, typsnitt, rörelser |
| `assets/site.js` | Kortet i toppen, telefonens skärmar, Ja-listan, priserna, sömmen i slutet, rutorna för integritet och villkor |
| `assets/app-*.webp` | Skärmbilder ur appen (samma som i App Store) |
| `assets/og.png` | Bilden som visas när någon delar länken (1200 × 630) |

**Förlaga:** designytan "hiro.se facelift", version 2, i Claude:
https://claude.ai/artifact/CBDPsoyfaihktZ9XHj9P1K. Ändras sidan här ska skissen
ändras också, eller tvärtom.

**Sömmen.** Toppen och slutet har två likadana lager, ett vitt och ett
ultraviolett, där det ultravioletta klipps vid sömmen. Ny text eller en ny knapp
där måste läggas in i båda lagren, annars försvinner den när sömmen glider.

**Ja-listan** visar det appen gör (procent, krav, varifrån svaret kommer).
Personerna är påhittade. Ändras listan i appen ska sidan följa med.

**Versionsnumret** `?v=` på `site.css` och `site.js` i `index.html` höjs vid varje
ändring, så att webbläsaren hämtar den nya filen.

**Integritet och villkor** öppnas i en modal direkt på sidan och kan länkas med
`hiro.se/#integritet` och `hiro.se/#villkor`. Texten (`LEGAL` i `assets/site.js`)
är en kopia av `hiro-app/packages/shared/src/legal.ts`. Ändras texten i appen
ska den kopieras hit.

**Knapparna** leder till appen: "Jag söker jobb" till
`app.hiro.se/registrera/jobbsokare`, "Jag rekryterar", "Lägg upp en
annons" och "Kom igång gratis" till
`app.hiro.se/registrera/rekryterare`, "Öppna Hiro" till välkomstskärmen
`app.hiro.se/`.
