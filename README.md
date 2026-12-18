# Disneymagi
Musikquiz med 180 kort. Appen känner igen alla 99 ursprungliga QR-koder och 90 nya. Den uppdaterade kortleken utelämnar sju upprepningar och använder de svenska versionerna av två låtar som även finns på engelska. Premiärår avser respektive film eller serie.

## Utskrift
Välj 12 kort per ark (63 × 63 mm) eller 15 kort per ark (55 × 55 mm). Skriv ut dubbelsidigt på A4 i verklig storlek (100 %) och vänd längs långsidan. Skriv ut de två första sidorna som ett provark innan du skriver ut resten. Har du redan den gamla kortleken räcker det att skriva ut tillägget med 90 kort i samma storlek.

## Webb
Dubbelklicka på Starta Web.cmd på den här datorn. På en ny dator med Node 24 kör du `npm ci` och `npm run web`. Använd localhost på datorn eller HTTPS på mobilen. Kameran behöver tillstånd i webbläsaren. QR-koderna avläses lokalt.

## GitHub Pages
1. Lägg projektet inklusive .github/workflows/pages.yml i ett GitHub-repo. Arbetsflödet utgår från grenen main.
2. Välj Settings → Pages → Build and deployment → Source → GitHub Actions.
3. Kör Deploy Expo web to GitHub Pages från Actions eller skicka en ändring till main.
4. Öppna HTTPS-länken från körningen på mobilen.

Arbetsflödet hämtar sökvägen från GitHub Pages och publicerar endast dist-web. Låtlistan och facit ingår i webbappen. PDF-filen ingår inte i webbbygget. Tänk på att ett publikt repo visar alla incheckade filer.

Kör `npm run build:web` för en statisk webbplats i domänens rot. För en undermapp anger du PAGES_BASE_PATH, exempelvis /Disneymagi, före bygget. Kontrollera typer med `npx tsc --noEmit`.

## Spela
Spotify-appen måste vara installerad. Skanna ett kort och vänd ned skärmen under nedräkningen. Efter tre sekunder försöker spelet öppna låten i Spotify. Avbryt stoppar försöket. Om inget händer väljer du Spela i Spotify. Du kan behöva starta uppspelningen i Spotify. Gå tillbaka till spelet och välj Visa facit.

## Mobilapp
Starta Expo.cmd startar Expo Go. Anslut telefon och dator till samma wifi. Skanna utvecklingsserverns QR-kod med Expo Go på Android eller kameran på iPhone. Stoppa servern med Ctrl+C.

Build Android.cmd startar en EAS-byggning som kan förbruka en byggkredit. Kontrollera konto, app-ID och signering innan bygget.
