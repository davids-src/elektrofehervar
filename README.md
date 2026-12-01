# Elektro Fehérvár (elektrofehervar.hu)

Az **Elektro Fehérvár** Next.js 13 (App Router), TypeScript és Tailwind CSS alapú weboldala, helyi villanyszerelési és elektromos kivitelezési szolgáltatások bemutatására és ajánlatkérések fogadására Székesfehérváron és Fejér vármegyében.

## Technológiai stack

- **Framework:** Next.js 13.5 (App Router)
- **Nyelv:** TypeScript (strict mód)
- **Stílus:** Tailwind CSS
- **Validáció:** Zod
- **Adatbázis:** Supabase (`quote_requests`, `quote_request_attachments`, `reference_projects`)
- **E-mail értesítések:** Resend API
- **Analitika:** Google Analytics 4 (`gtag.js`, személyes adatok továbbítása nélkül)

## Oldalstruktúra

- `/` – Főoldal
- `/szolgaltatasok` – Szolgáltatások áttekintése
- `/villanyszereles-szekesfehervar` – Lakossági villanyszerelés
- `/villamos-halozat-felujitas` – Villamos hálózat felújítása
- `/elosztoszekreny-kialakitas` – Elosztószekrények kialakítása és cseréje
- `/villamos-hibakereses` – Elektromos hibakeresés és javítások
- `/ceges-villanyszereles` – Céges villanyszerelés
- `/referenciak` – Dinamikus, kategóriaszűrős referenciaoldal
- `/rolunk` – Bemutatkozás
- `/kapcsolat` – Ajánlatkérő űrlap (fájlfeltöltéssel, spamvédelemmel) és elérhetőségek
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

3. Adatbázis-migrációk futtatása Supabase-en:
   Futtasd a `supabase/migrations/` mappában található SQL fájlokat időrendi sorrendben:
   - `20261130143958_create_quote_requests_and_references.sql`
   - `20261130144209_add_submitter_ip.sql`

4. Fejlesztői szerver indítása:
   ```bash
   npm run dev
   ```

## Környezeti változók

| Változó | Kötelező? | Leírás |
| --- | --- | --- |
| `NEXT_PUBLIC_COMPANY_PHONE` | Ajánlott | Megjelenített telefonszám, mobil hívás gomb és JSON-LD |
| `NEXT_PUBLIC_COMPANY_EMAIL` | Ajánlott | Megjelenített e-mail cím és JSON-LD |
| `NEXT_PUBLIC_FACEBOOK_URL` | Opcionális | Facebook oldal URL |
| `NEXT_PUBLIC_COMPANY_LEGAL_NAME` | Ajánlott | Hivatalos cégnév / vállalkozó neve az Impresszumhoz és GDPR-hoz |
| `NEXT_PUBLIC_COMPANY_ADDRESS` | Ajánlott | Székhely címe |
| `NEXT_PUBLIC_COMPANY_TAX_ID` | Ajánlott | Adószám |
| `NEXT_PUBLIC_COMPANY_REG_NO` | Opcionális | Cégjegyzékszám / nyilvántartási szám |
| `NEXT_PUBLIC_HOSTING_PROVIDER` | Ajánlott | Tárhelyszolgáltató neve |
| `NEXT_PUBLIC_HOSTING_ADDRESS` | Opcionális | Tárhelyszolgáltató székhelye |
| `NEXT_PUBLIC_GA4_ID` | Ajánlott | Google Analytics 4 mérési azonosító (`G-...`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Igen (éles) | Supabase projekt URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Igen (éles) | Szerveroldali Supabase kulcs (`/api/quote-request` és referenciák) |
| `RESEND_API_KEY` | Igen (éles) | Resend API kulcs az értesítő e-mailekhez |
| `QUOTE_NOTIFICATION_EMAIL` | Igen (éles) | Címzett e-mail cím, ahová az ajánlatkérések érkeznek |
| `QUOTE_FROM_EMAIL` | Opcionális | Feladó e-mail cím (alapértelmezett: `onboarding@resend.dev`) |

## Ellenőrzés és Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Deployment (Netlify)

A projekt tartalmazza a `netlify.toml` konfigurációt a `@netlify/plugin-nextjs` bővítménnyel:
1. Kösd össze a repository-t a Netlify projekttel (`elektrofehervar.hu`).
2. A Netlify környezeti változók között állítsd be a fenti táblázatban szereplő kulcsokat.
3. Build parancs: `npx next build`, publish könyvtár: `.next`.
4. Állítsd be a `elektrofehervar.hu` egyedi domaint és HTTPS tanúsítványt.
5. Élesítés után ellenőrizd a `/sitemap.xml`, `/robots.txt` elérhetőségét és küldj be egy teszt ajánlatkérést a `/kapcsolat` oldalon.
