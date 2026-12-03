# Elektro Fehérvár (elektrofehervar.hu)

Az **Elektro Fehérvár** Next.js 13 (App Router), TypeScript és Tailwind CSS alapú weboldala, helyi villanyszerelési szolgáltatások bemutatására és ajánlatkérések e-mailes fogadására Székesfehérváron és 30 km-es körzetében (Fejér vármegye).

## Technológiai stack

- **Framework:** Next.js 13.5 (App Router)
- **Nyelv:** TypeScript (strict mód)
- **Stílus:** Tailwind CSS
- **Validáció:** Zod
- **E-mail továbbítás:** Nodemailer (SMTP, adatbázis-tárolás nélkül)
- **Analitika:** Google Analytics 4 (`gtag.js`, hozzájárulás-alapú betöltéssel, személyes adatok továbbítása nélkül)

## Oldalstruktúra

- `/` – Főoldal
- `/szolgaltatasok` – Szolgáltatások áttekintése
- `/villanyszereles-szekesfehervar` – Lakossági villanyszerelés
- `/villamos-hibakereses` – Elektromos hibakeresés és javítások
- `/elosztoszekreny-kialakitas` – Elosztószekrények kialakítása és cseréje
- `/villamos-halozat-felujitas` – Villamos hálózat felújítása
- `/uj-epitesu-ingatlanok` – Új építésű ingatlanok villanyszerelése
- `/ceges-villanyszereles` – Céges villanyszerelés
- `/arak` – Árlista (bruttó munkadíjak és árképzési feltételek)
- `/rolunk` – Bemutatkozás
- `/kapcsolat` – Ajánlatkérő űrlap (fájlfeltöltéssel, spamvédelemmel, URL-ből előtöltéssel) és elérhetőségek
- `/aszf` – Általános Szerződési Feltételek
- `/adatkezeles` – GDPR adatkezelési tájékoztató
- `/impresszum` – Impresszum
- `/sitemap.xml`, `/robots.txt` – Automatikusan generált SEO-fájlok

## Telepítés és helyi futtatás

1. Függőségek telepítése:
   ```bash
   npm install
   ```

2. Környezeti változók beállítása:
   Másold le a `.env.example` fájlt `.env.local` névre, és töltsd ki a valós értékeket:
   ```bash
   cp .env.example .env.local
   ```

3. Fejlesztői szerver indítása:
   ```bash
   npm run dev
   ```

## Környezeti változók

| Változó | Kötelező? | Leírás |
| --- | --- | --- |
| `NEXT_PUBLIC_COMPANY_PHONE` | Ajánlott | Megjelenített telefonszám, mobil hívás gomb és JSON-LD |
| `NEXT_PUBLIC_COMPANY_EMAIL` | Ajánlott | Megjelenített e-mail cím és JSON-LD (alapértelmezett: `fehervar@sirotech.hu`) |
| `NEXT_PUBLIC_FACEBOOK_URL` | Opcionális | Facebook oldal URL |
| `NEXT_PUBLIC_COMPANY_LEGAL_NAME` | Ajánlott | Hivatalos cégnév az Impresszumhoz, ÁSZF-hez és GDPR-hoz |
| `NEXT_PUBLIC_COMPANY_ADDRESS` | Ajánlott | Székhely címe |
| `NEXT_PUBLIC_COMPANY_TAX_ID` | Ajánlott | Adószám |
| `NEXT_PUBLIC_COMPANY_REG_NO` | Opcionális | Cégjegyzékszám / nyilvántartási szám |
| `NEXT_PUBLIC_HOSTING_PROVIDER` | Ajánlott | Tárhelyszolgáltató neve |
| `NEXT_PUBLIC_HOSTING_ADDRESS` | Opcionális | Tárhelyszolgáltató székhelye |
| `NEXT_PUBLIC_GA4_ID` | Opcionális | Google Analytics 4 mérési azonosító (`G-...`) |
| `SMTP_HOST` | Igen (éles) | SMTP kiszolgáló címe |
| `SMTP_PORT` | Ajánlott | SMTP port (alapértelmezett: `587`) |
| `SMTP_SECURE` | Opcionális | `true` SSL/TLS (`465`) port esetén |
| `SMTP_USER` | Igen (éles) | SMTP felhasználónév |
| `SMTP_PASS` | Igen (éles) | SMTP jelszó |
| `SMTP_FROM` | Opcionális | Feladó e-mail cím (alapértelmezett: `SMTP_USER`) |
| `QUOTE_NOTIFICATION_EMAIL` | Ajánlott | Címzett e-mail cím, ahová az ajánlatkérések érkeznek (alapértelmezett: `fehervar@sirotech.hu`) |

## Ellenőrzés és Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```
