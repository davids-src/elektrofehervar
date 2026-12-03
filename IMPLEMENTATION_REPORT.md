# Elektro Fehérvár – Implementációs jelentés (IMPLEMENTATION REPORT)

## 1. Összefoglaló
A projektben elvégzett frissítés célja a jóváhagyott bruttó árlista bevezetése, a konverziós útvonal (árlistából előtöltött ajánlatkérő űrlap) kialakítása, a jogi dokumentáció (`/aszf`, `/adatkezeles`, `/impresszum`) egységesítése, valamint a teljes adatbázis-réteg (Supabase) és a `.bolt/` könyvtár eltávolítása mellett a közvetlen **Nodemailer (SMTP)** alapú e-mailes ajánlatkérés-továbbítás megvalósítása.

---

## 2. Módosított és eltávolított elemek

### Eltávolított fájlok / függőségek
- `.bolt/` könyvtár (`config.json`, `ignore`, `prompt`) törölve.
- `supabase/` könyvtár és migrációk törölve.
- `lib/supabase-server.ts` törölve.
- `@supabase/supabase-js` eltávolítva a `package.json` és `package-lock.json` fájlokból.
- Resend API-hívás eltávolítva.

### Backend és e-mail küldés (Nodemailer SMTP)
- **`lib/email-notification.ts`**: Nodemailer SMTP transzporter (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `QUOTE_NOTIFICATION_EMAIL`). A feltöltött csatolmányok (JPG, PNG, WebP, PDF) base64 data URI-ból dekódolva, valódi e-mail mellékletként kerülnek továbbításra.
- **`app/api/quote-request/route.ts`**: Supabase-mentés eltávolítva; megmaradt a Zod-validáció, a honeypot (`website`), a csatolmány-ellenőrzés és az IP-alapú spamvédelem (memóriában, óránként legfeljebb 5 beküldés / IP). Hiányzó SMTP konfiguráció esetén `503`, sikertelen SMTP-küldésnél `500` státusszal válaszol.
- **`app/api/upload/route.ts`**: Szerveroldali fájlméret- (max. 5 MB), MIME-típus- és magic-byte aláírás-ellenőrzés, valamint IP-alapú feltöltési korlátozás (max. 20 / óra / IP).
- **`.env.example` és `README.md`**: Frissítve a Nodemailer SMTP változókra.

### Árlista és konverziós fejlesztések
- **`lib/pricing-data.ts`** *(az árak egyetlen forrása)*:
  - `pricingPolicy`: bruttó árak (27% ÁFA), `minimumLaborFee: 15000`, `serviceRadiusKm: 30`, `hourlyPricing: false`.
  - `pricingConditions`: mind a 8 jóváhagyott árképzési feltétel.
  - `priceCategories`: mind a 8 kategória (`Kiszállás és alapdíjak`, `Hibakeresés és hibaelhárítás`, `Konnektorok és kapcsolók`, `Lámpák és világítás`, `Háztartási gépek bekötése`, `Elosztószekrények és védelem`, `Elektromos hálózat felújítása`, `Új építésű ingatlanok`).
  - `approvedPriceItems`: a specifikációban szereplő valamennyi tétel pontos bruttó munkadíjjal, egységgel, típussal (`fix`, `dijmentes`, `fix_indulo`, `m2_indulo`, `fm_indulo`, `egyedi_fix_ajanlat`) és megjegyzéssel.
- **`components/price-list.tsx`**:
  - Magyar számformátum (`24 900 Ft`), `bruttó` és `munkadíj` / `anyag külön` jelölés, `-tól` jelölés az induló tételeknél, `Egyedi fix ajánlat` a projektárnál (`0 Ft` nélkül), díjmentes kiszállás jelölése.
  - Vízszintes görgetést elkerülő reszponzív sor-elrendezés mobilon.
  - Kategóriánkénti „Ajánlatot kérek” és tételenkénti „Kiválasztom” gomb `/kapcsolat?munka=...&tetel=...` URL-lel.
- **`app/arak/page.tsx`**: Hero, kiemelt alapfeltételek (minimum munkadíj, 30 km-es díjmentes kiszállás, bruttó ÁFA, fix árazás), kategóriaugrópontok, árlistakomponens, anyag és munkadíj különválasztása, árképzési feltételek, fix ajánlatadás menete, GYIK és CTA.
- **`components/quote-form.tsx` és `app/kapcsolat/page.tsx`**: `useSearchParams()` alapján előtöltött munkatípus (`munka`) és kiválasztott árlistatétel (`tetel`), `<Suspense>` határral csomagolva.
- **`app/page.tsx` és `components/service-page-content.tsx`**: Frissített hivatkozások az árlistára, a 30 km-es díjmentes kiszállásra és az óradíj nélküli fix árazásra.

### Jogi oldalak és navigáció
- **`app/aszf/page.tsx`**: Új Általános Szerződési Feltételek oldal a jogi oldalak egységes arculatával (bruttó díjazás, 15 000 Ft minimum, 30 km-es díjmentes kiszállás, külön anyagköltség, előre nem látható hibánál új fix ajánlat, szavatosság/jótállás, panaszkezelés).
- **`app/adatkezeles/page.tsx`**: Frissítve a tényleges adatfolyamra (adatbázis nélküli, Nodemailer SMTP-alapú közvetlen e-mailes továbbítás, fájlmellékletek kezelése, opcionális e-mail, memóriabeli IP-korlátozás, hozzájárulás-alapú GA4).
- **`app/impresszum/page.tsx`**: Frissítve a `SIROTECH Kft. (Elektro Fehérvár)` és a konfigurálható cégadatok megjelenítésével, valamint a 30 km-es működési területtel.
- **`lib/site-config.ts`**: `footerInfoLinks` kibővítve az `/aszf` linkkel; `legal.companyName` alapértelmezett kiinduló értéke `SIROTECH Kft.`.

### SEO és analitika
- **`app/sitemap.ts`**: Tartalmazza az `/aszf`, `/arak` és `/uj-epitesu-ingatlanok` útvonalakat; kizárja a `/referenciak` útvonalat (amely `308` átirányítással a `/szolgaltatasok`-ra mutat).
- **`lib/structured-data.tsx`**: `Electrician` (`LocalBusiness`) JSON-LD `legalName` és `City` / `AdministrativeArea` (`Székesfehérvár`, `Fejér vármegye`) adatokkal.
- **`components/analytics-consent-gate.tsx` & `lib/analytics.ts`**: Hozzájárulás-alapú GA4 mérés, személyes adatok továbbítása nélkül (`phone_click`, `quote_form_start`, `attachment_upload`, `quote_form_submit`, `quote_form_success`, `quote_form_error`, `service_page_cta_click`, `pricing_page_cta_click`).

---

## 3. Publikálás előtti ellenőrzési lista (hiányzó / hitelesítendő adatok)

> **Fontos jogi megjegyzés:** Az `/aszf`, `/adatkezeles` és `/impresszum` oldalakat éles publikálás előtt **jogi szakértői ellenőrzésre** kell bocsátani, valamint az alábbi cégadatokat **hivatalos cégkivonattal** kell egyeztetni.

### Kötelezően kitöltendő környezeti változók (`.env` / Netlify)
- [ ] `NEXT_PUBLIC_COMPANY_LEGAL_NAME` – Hivatalos cégnév ellenőrzése cégkivonat alapján (jelenlegi kiinduló érték: `SIROTECH Kft.`)
- [ ] `NEXT_PUBLIC_COMPANY_ADDRESS` – Hivatalos székhely címe
- [ ] `NEXT_PUBLIC_COMPANY_TAX_ID` – Adószám (és ÁFA-körös státusz ellenőrzése)
- [ ] `NEXT_PUBLIC_COMPANY_REG_NO` – Cégjegyzékszám / nyilvántartási szám
- [ ] `NEXT_PUBLIC_COMPANY_PHONE` – Nyilvános telefonszám (aktiválja a fejléc telefonszámát, a „Telefonálok” CTA-kat és a mobil alsó sávot)
- [x] `NEXT_PUBLIC_COMPANY_EMAIL` – Nyilvános kapcsolattartási e-mail cím (alapértelmezett: `fehervar@sirotech.hu`)
- [ ] `NEXT_PUBLIC_HOSTING_PROVIDER` és `NEXT_PUBLIC_HOSTING_ADDRESS` – Tárhelyszolgáltató pontos neve és székhelye
- [ ] `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` – Nodemailer SMTP szerver hitelesítő adatai
- [x] `QUOTE_NOTIFICATION_EMAIL` – Címzett e-mail cím az ajánlatkérésekhez (alapértelmezett: `fehervar@sirotech.hu`)
- [ ] `NEXT_PUBLIC_GA4_ID` – Google Analytics 4 mérési azonosító (`G-...`, opcionális)
- [ ] `NEXT_PUBLIC_FACEBOOK_URL` – Facebook oldal hivatkozása (opcionális)

### Publikálás előtti funkcionális ellenőrzés
- [ ] Valós SMTP adatokkal tesztajánlatkérés beküldése e-maillel és e-mail nélkül is
- [ ] Csatolt JPG/PNG/PDF fájl megérkezésének ellenőrzése a beérkező e-mail mellékleteként
- [ ] Mobil és asztali nézet ellenőrzése a `/arak` és `/kapcsolat?munka=...` oldalakon
- [ ] ÁSZF és Adatkezelési tájékoztató jogi szakértői jóváhagyása és összehangolása az IT Fehérvár és Kamera Fehérvár oldalak közös törzsszövegével
