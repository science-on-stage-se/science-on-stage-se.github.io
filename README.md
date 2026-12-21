# Science on Stage Sweden | v0.39

**Av lärare, för lärare.**

Webbplats för Science on Stage Sweden. Webbplatsen är statisk, har svenska, engelska och tyska språkversioner och kräver ingen byggprocess eller API-nyckel.

## Publicera webbplatsen

1. Öppna organisationens repository: https://github.com/science-on-stage-se/science-on-stage-se.github.io . Kontrollera att **Owner** är `science-on-stage-se`, inte Ikonta eller ett annat personligt konto.
2. Packa upp ZIP-filen lokalt. Ladda upp **innehållet** i den uppackade mappen, inte ZIP-filen eller mappen som omsluter allt. Använd **uploading an existing file** om repositoryt är tomt, annars **Add file → Upload files**. `index.html`, `.nojekyll`, `assets/`, `README.md`, `KALLOR-OCH-BILDER.md` och `tests/` ska ligga på rätt platser i repositoryts rot. Kontrollera särskilt att `.nojekyll` följt med. Om den saknas, skapa en tom fil med det namnet via **Add file → Create new file**.
3. Välj **Commit changes**. På GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**. Välj `main` och `/(root)` och spara.
4. Öppna https://science-on-stage-se.github.io när GitHub Pages byggt webbplatsen. Granska alla undersidor och de tre språkversionerna på både dator och telefon.
5. Samordna den officiella domänpekningen med KTHLAN och NSC. Behåll `scienceonstage.se` och det befintliga publiceringssystemet oförändrade tills ompekningen är överenskommen.

**OBS:** Gratis GitHub Pages och det publika repositoryt är åtkomliga för alla. `noindex` ber sökmotorer att inte indexera webbplatsen men är inget åtkomstskydd; repositoryt kan fortfarande hittas och kopieras. Ladda aldrig upp material som inte får publiceras. De foton med oklara publiceringsrättigheter som var med i v0.21 ingår inte. De nya festivalfotografierna tillhandahölls uttryckligen av SoNS Europe för den svenska webbplatsen och har synliga krediter. Ladda endast upp webbpaketet, inte det separata originalbildarkivet.

GitHubs instruktioner: [Quickstart](https://docs.github.com/en/pages/quickstart) · [Publiceringskälla](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Struktur och underhåll

```
index.html               Sidans grundstruktur, metadata och lokala skript
.nojekyll                Stänger av Jekyll; publicerar filerna direkt
assets/
  css/site.css            Grafisk profil, responsiv layout och komponenter
  js/content.js           Nyheter, översättningar, NSC, källänkar och formulärlänk
  js/curriculum.js        Läroplansbaserad sökguide till SonS Europes aktuella databas
  js/site.js              Sidrendering, meny, språkväxling och detaljvyer
  js/access.js            Lokalt tillgänglighetsstöd och uppläsning
  images/                 Webboptimerade officiellt tillhandahållna festivalfoton och identitetslogotyper
KALLOR-OCH-BILDER.md       Redaktionell käll- och bildrättighetsförteckning
tests/smoke.cjs           Funktionstest med Node.js
tests/access.cjs          Logiktest av lokalt läs- och visningsstöd
README.md                 Denna publiceringsinstruktion
```

Ändra innehåll i `assets/js/content.js` och vid behov korta gränssnittstexter i `assets/js/site.js`. Håll språkversionerna synkroniserade. Nyhetsurvalen i `site.js` använder index: kontrollera dem om nyhetsordningen ändras. Källhänvisningar finns vid nyheter, resurser och NSC-profiler.

För lokal granskning: öppna `index.html` med mapparna intakta, eller kör `python -m http.server 8000` i roten och öppna `http://localhost:8000`. Ingen extern resurs behövs för att visa själva sidan. Systemtypsnitt används om det lokala Barlow-typsnittet inte finns, vilket kan ge mindre typografiska skillnader. ESmaker-formuläret laddas först när besökaren väljer det. För en enkel automatiserad kontroll, kör `node tests/smoke.cjs` och `node tests/access.cjs` utan externa paket.

## Före den officiella lanseringen

- Låt NSC granska texter och fakta, aktualitet i kalender/material samt personpresentationer och språk. Källor är länkade men mänsklig slutgranskning återstår.
- Bekräfta användningsrätt för SoNS Sweden-logotypen och den svartvita Vetenskapens Hus-logotypen utifrån verksamhetens tillhandahållna identitet. Bekräfta hanteringen av identifierbara personer och kontrollera att krediterna vid festivalfotona uppfyller KTH:s rutiner. Visa inte europeiska sponsorlogotyper; hänvisa till den officiella partnerlistan.
- Testa ESmaker på den riktiga GitHub Pages-adressen i vanliga webbläsare. Det är Mot Nya Höjders regionala **intresseanmälan**, inte slutlig nationell uttagning. Ladda formuläret med knappen och testa reservlänken. Skicka inte en provanmälan utan samråd med arrangören. Se över integritetsinformationen med ansvarig verksamhet.
- Publika granskningsnotiser är borttagna i v0.39. Informationen om AI-användning och källor är kvar. Behåll `noindex` på GitHub Pages-adressen tills den officiella domänen är klar. Ta bort `noindex` i samband med officiell lansering om sidan ska indexeras.
- Verifiera domänägarskapet hos GitHub, konfigurera **Settings → Pages → Custom domain** och samordna DNS-ändringen med KTHLAN (ärende KTH-INC-5441462). Ingen CNAME-fil har lagts till inför den samordnade domänpekningen. Ändra inte e-postrelaterade DNS-poster. Aktivera HTTPS när domänen är korrekt konfigurerad. Se [GitHubs domändokumentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
- Lägg till minst en ytterligare individuellt inloggad organisationsägare och tilldela övriga NSC-medlemmar lämpliga behörigheter. Stäm av gemensam kontaktmejl och eventuella verksamhetsspecifika avtal.

## Versionshistorik

V0.35: Läroplansbaserad sökning på Material. 73 grupperade arbetsområden, sex stadier, ämnes- och språkfilter, engelska sökord samt bredare sökning. Lgr22 (gällande version), Lpfö 18 rev. 2025 och gymnasiets Gy25/Gy11 som tematiska ingångar. Sökningen länkar till den aktuella europeiska databasen i en ny flik, utan API-nyckel, lokal kopia eller spårning från den svenska sidan. Gymnasiet har tematiska ämnesområden, inte fullständig nivå-/kursplansmappning. EU:s primary/secondary-kategorier motsvarar inte svenska stadier exakt; förskolan saknar direkt EU-stadiefilter och därför används inget. Sökbegreppen är redaktionella förslag att granska, inte Skolverkets officiella rekommendationer. Underhåll ämneskoder, sökparametrar och teman i assets/js/curriculum.js samt kör node tests/curriculum.cjs vid ändringar.

V0.34: Redaktionell konsolidering. Startsidan leder från nästa nationella festival till ett litet aktuellt urval, projekt och material. Festivalhistoriken och filmen samlas på Festivaler, resebidrag där också, undervisningsmaterial och Material Monday på Material, position paper och kommitténs uppdrag på Om oss. Partnerskap prioriterar svenska sponsorer. Källor, språkversioner, tillgänglighetsstöd, fotokrediter och regional anmälan bevaras. Gemensam sidfot ersätter repetitiva kontaktband.

V0.33: Om oss-rubriken och positionspapperet ligger i samma tvåspaltiga introduktion. Partnersidan fokuserar på svenska sponsorer först; e-post och europeisk partnerlänk har gemensam knapprad, europeisk räckvidd visas nedanför. Den upprepade positionspapperssektionen är borttagen från Partnerskap.

V0.32: Delta och Festivaler sammanförs under Festivaler, med Växjö först och deltagandevägar före festivalarkivet. Äldre länkar till #join leder till festivalsidan. Om oss får positionspapperets sju huvudpunkter med källänkar i högerkolumnen i stället för introduktionsbilden. Den utförliga enkätredovisningen finns kvar i nyhetsartikeln.

V0.31: NSC-profilerna för Emma och Dan får individuellt anpassade porträttutsnitt, med Anders porträtt som referens för huvudstorlek. Originalfotografier och övriga bildutsnitt behålls. Anders bekräftade även att bilderna i SoNS Swedens Facebookgrupp tillhör SonS_SE och får användas på webbplatsen.

V0.30: De nio svenska bidragen till Klaipėda 2026 presenteras med källbelagda sammanfattningar, och en återblick på festivalen beskriver delegationens arbete på plats. Samtliga 15 tillhandahållna Facebookinlägg lästes i den offentliga gruppen. Ingen Facebookbild har återpublicerats. Namn anges enligt de mest specifika projektpresentationerna respektive rapporterna från festivalen; kontrollera stavningen med delegaterna före slutlig lansering.

V0.29: Lärarprojekt innehåller enbart källbelagda projekt med direkta länkar. Sustainable Snack lades till från SoNS Swedens offentliga Facebookgrupp; inga bilder hämtades från inlägget. Tidigare generiska projektkort och tomt projektarkiv togs bort. Nyhets- och festivalkort använder direktlänkar där detaljvyn inte tillför ny information.

V0.28 justerar avsnittsrubriken till Festivaler och aktiviteter, så att den även omfattar kommande festivaler. V0.27 lägger till de av Anders Blomqvist tillhandahållna fotografierna av den svenska kommittén, krediterade Foto: SonSE. Bilderna används i personpresentationerna och på relevanta artiklar, med individuellt anpassade bildutsnitt. Versionen behåller v0.26:s startsida, ljusblå fält och externa länkar i nya flikar eller fönster. Femton fotografier ur det av SoNS Europe särskilt tillhandahållna festivalarkivet används på relevanta ytor. Alla krediteras © Klaipėda University och märks Klaipėda 2026. Anders Blomqvist har bekräftat upphovsrätten till startsidesfotot och medgett att det används. De tre övriga tidigare svenska fotografierna återinförs inte före separat verifiering. Inga sponsorlogotyper eller enskilda europeiska sponsornamn publiceras; vi länkar direkt till den officiella partnerlistan. Artiklar från SoNS Europe förses med originalkällor och licensen CC BY-SA 4.0 för europeiskt undervisningsmaterial anges. Direktlänkar till andra länders webbsidor görs utan att längre sammanfattningar återpubliceras. Detaljerade NSC-profiler är fortfarande märkta som redaktionella utkast. Källor och AI-användning beskrivs under Om oss. Inga externa webbtypsnitt eller egna analys-/spårningsskript laddas.

Automatiska JavaScript- och markupkontroller har körts för samtliga språk och sidvyer. Bildutsnitten har inspekterats. Tillgänglighetsstödets logik har provats med simulerad webbläsare och talsyntes; faktisk visuell kontroll, test med lokala röster och hjälpmedel samt liveinbäddning på GitHub Pages återstår. Inga GitHub-, DNS- eller ESmaker-inställningar har ändrats av leveransen.

## Läs- och visningsstöd

Besökaren kan ändra textstorlek, radavstånd, kontrast och länkunderstrykning, samt läsa upp sidans synliga text med en lokal röst i webbläsaren om en sådan finns på det valda språket. Ingen tredjepartstjänst laddas. Välj återställ för standardvisning. Testa uppläsning med installerade röster och genomför separat tillgänglighetsgranskning.

Externa HTTP(S)-länkar har `target="_blank"` och `rel="noopener noreferrer"`, inklusive länkar i detaljvyer, källhänvisningar och sidfot. Länkarna annonserar öppning i en ny flik eller ett nytt fönster för skärmläsare. Intern navigation och e-postlänkar behåller sitt vanliga beteende. Länkarnas beteende inne i det externa ESmaker-formuläret styrs av ESmaker.

V0.36: Nio delegatprojekt från Klaipėda 2026 presenteras med fördjupade, flerspråkiga redaktionella sammanfattningar, ämne, upphovspersoner och direktlänk till originalpostern i PDF-format. Den officiella projektkatalogen och de nio postrarna har granskats. Ingen Facebookinloggning behövs för att läsa projekten.

## v0.37 · 18 december 2026
Svensk språkgranskning och samordning av startsida, nyheter, deltagande, projekt, material, partnerskap och kommittépresentationer. Projekten länkar direkt till festivalens PDF-filer. Facebookgruppen är en frivillig kanal i sidfoten.

## v0.38 · 21 december 2026

Festivalhistoriken har kompletterats med svenska erfarenheter från Åbo 2024, Prag 2022 och Cascais 2019. Under Lärarprojekt finns 26 tidigare svenska projekt, grupperade årsvis, och nio filmer från Science on Stage Europes YouTube-kanal. Projektpostrar länkas i första hand till festivalens original; två kompletterande originalpostrar finns lokalt. Bilder från det svenska festivalbildspelet har valts ut och webboptimerats. Materialfliken har kompletterats med festivalernas projektsamlingar och det irländska nätverkets undervisningshäften (länkar till originalen). Se KALLOR-OCH-BILDER.md för källor och granskningspunkter.

## v0.39 · 21 december 2026

Publika gransknings- och utkastmarkeringar i sidfot, Om webbplatsen och kommittépresentationerna har tagits bort i alla tre språkversioner. Information om AI, källor, bildkrediter, integritet och tillgänglighetsstöd har bevarats. Länken till de nio svenska projekten i Klaipėda ligger under projektintroduktionen. Vetenskapens Hus länkas i Om oss. Domänpekningen är inte ändrad. Marika Philippsens positiva återkoppling avser webbplatsens innehåll och utformning; den ersätter inte kontroll av enskilda bildrättigheter.
