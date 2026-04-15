# RANKHOUSE HC Raid Manager — Vercel + Supabase Ready

Discord-Login mit interner Admin-Whitelist über Discord User IDs, Datenhaltung in Supabase und Deployment auf Vercel.

## Was diese Version kann

- Discord Login
- Rechte über `DISCORD_ADMIN_IDS`
- Nur Admins dürfen Spieler und Boss-Plan bearbeiten
- Alle anderen sehen die Seite im Read-only-Modus
- RANKHOUSE Branding / Midnight-Style
- Spieler mit Klasse, Spec, GS, Anwesenheit, Position und Notiz
- Export / Import als JSON
- Boss- / Raidplaner
- Dauerhafte Datenspeicherung in Supabase

## 1) Discord Developer Portal einrichten

1. Öffne das Discord Developer Portal.
2. Erstelle eine neue Application.
3. Kopiere **Client ID** und **Client Secret**.
4. Unter **OAuth2** füge diese Redirect URLs hinzu:

Für lokal:
- `http://localhost:3000/api/auth/callback/discord`

Für online auf Vercel:
- `https://DEINE-DOMAIN.DE/api/auth/callback/discord`

Wenn du zuerst die Vercel-Subdomain nutzt:
- `https://DEIN-PROJEKT.vercel.app/api/auth/callback/discord`

## 2) Supabase Projekt anlegen

1. Öffne Supabase und erstelle ein neues Projekt.
2. Gehe in den **SQL Editor**.
3. Öffne `supabase/schema.sql`.
4. Füge den kompletten Inhalt ein und führe das SQL aus.
5. Gehe danach zu **Project Settings → API**.
6. Kopiere:
   - `Project URL`
   - `service_role` key

## 3) .env lokal anlegen

Kopiere `.env.example` zu `.env` und trage alles ein:

```env
AUTH_SECRET=dein_langer_random_secret_wert
AUTH_DISCORD_ID=deine_discord_client_id
AUTH_DISCORD_SECRET=dein_discord_client_secret
NEXTAUTH_URL=http://localhost:3000

SUPABASE_URL=https://dein-projekt.supabase.co
SUPABASE_SERVICE_ROLE_KEY=dein_supabase_service_role_key

DISCORD_ADMIN_IDS=123456789012345678,987654321098765432
```

## 4) Discord User ID herausfinden

1. In Discord **Einstellungen → Erweitert → Entwicklermodus aktivieren**
2. Rechtsklick auf deinen Benutzer
3. **ID kopieren**
4. Diese ID in `DISCORD_ADMIN_IDS` eintragen

Mehrere IDs kommen mit Komma getrennt hinein.

## 5) Lokal testen

```bash
npm install
npm run dev
```

Dann öffnen:
- `http://localhost:3000`

## 6) GitHub hochladen

1. Neues GitHub Repository erstellen
2. Projektdateien hochladen
3. Committen

## 7) Auf Vercel deployen

1. Bei Vercel anmelden
2. **Add New → Project**
3. GitHub Repository auswählen
4. Framework wird als **Next.js** erkannt
5. Vor dem Deploy unter **Environment Variables** eintragen:

- `AUTH_SECRET`
- `AUTH_DISCORD_ID`
- `AUTH_DISCORD_SECRET`
- `NEXTAUTH_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `DISCORD_ADMIN_IDS`

### Wichtig bei `NEXTAUTH_URL`

- Vor dem ersten echten Deploy kannst du die Vercel-Domain verwenden:
  - `https://DEIN-PROJEKT.vercel.app`
- Wenn später deine eigene Domain verbunden ist, ändere `NEXTAUTH_URL` auf:
  - `https://DEINE-DOMAIN.DE`

Danach musst du **neu deployen**.

## 8) Eigene Domain verbinden

1. In Vercel ins Projekt gehen
2. **Settings → Domains**
3. Domain hinzufügen
4. DNS-Einträge bei deinem Domain-Anbieter setzen
5. Wenn die Domain aktiv ist:
   - `NEXTAUTH_URL` auf deine Domain ändern
   - die neue Redirect URL auch im Discord Developer Portal eintragen
   - Redeploy auslösen

## 9) Wichtige Hinweise

- `SUPABASE_SERVICE_ROLE_KEY` darf **niemals** in den Browser oder in öffentliche Dateien.
- Diese App nutzt den Service Role Key nur serverseitig in den API-Routen.
- Nur Discord IDs aus `DISCORD_ADMIN_IDS` dürfen schreiben.
- Alle anderen Benutzer haben nur Ansicht.
- Wenn du `Environment Variables` auf Vercel änderst, ist ein **neuer Deploy** nötig.

## 10) Nützliche Dateien

- `auth.ts` → Discord Login
- `lib/supabase.js` → Supabase Zugriff
- `app/api/players/route.js` → Spieler API
- `app/api/bosses/route.js` → Bossplan API
- `app/api/import/route.js` → JSON Import
- `supabase/schema.sql` → Tabellen anlegen

## 11) Ideen für nächste Ausbaustufe

- Discord Avatar im Header anzeigen
- feste 20er-HC-Aufstellung
- Raidtage / Kalender
- Boss-spezifische Aufstellungen
- Log-Felder / Raider.IO / BNet
- mehrere Raid-Teams
