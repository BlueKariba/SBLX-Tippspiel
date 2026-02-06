# Super Bowl LX Watchparty Tippspiel

Ein vollstaendiges Tippspiel fuer die Super Bowl LX Watchparty (8. Februar 2026). Jeder Teilnehmer bekommt einen einmaligen Token-Link und kann genau eine Abgabe machen. Danach ist der Tippzettel read-only.

## Features

- Individuelle Token-Links (`/t/[token]`)
- 7 Pflicht-Kategorien mit exakt einer Auswahl
- Serverseitig gespeichert (SQLite + Prisma)
- Wiederholte Abgabe liefert `409`
- Gesamtuebersicht als Tab mit Live-Refetch
- Admin-Panel mit Token-Generator, CSV-Export, Reset
- Next.js App Router + TypeScript + Tailwind + Zod

## Tech-Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- SQLite + Prisma
- Zod Validation

## Setup

```bash
npm install
```

### Umgebungsvariablen

Kopiere `.env.example` nach `.env` und passe an:

```bash
DATABASE_URL="file:./dev.db"
ADMIN_PASSWORD="change-me"
TOKENS_COUNT=20
```

### Prisma

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Tokens seed

```bash
npm run seed
```

Die Tokens werden in der Konsole ausgegeben. Der Link fuer Teilnehmer sieht so aus:

```
http://localhost:3000/t/<token>
```

### Dev-Server

```bash
npm run dev
```

## Verwendung

- Startseite: Token eingeben und zum Tippzettel wechseln
- Tippzettel: Name + 7 Kategorien auswaehlen
- Nach Submit: read-only + automatische Gesamtuebersicht
- Tab "Gesamtuebersicht": Name + 7 Picks + Zeitstempel
- Admin-Panel: `http://localhost:3000/admin`
  - Token-Links generieren (copy/paste)
  - CSV Export
  - Reset (Notfall)

## Admin API

- `POST /api/admin/generate` `{ password, count }`
- `POST /api/admin/export` `{ password }`
- `POST /api/admin/reset` `{ password }`

## Single-Use Tokens & 409

Wenn ein Token bereits eine Submission besitzt, liefert der Server:

- `409 Token bereits verwendet.`

Die UI schaltet auf read-only und zeigt die gespeicherten Tipps.

## Deployment (Vercel)

1. Repo auf GitHub pushen.
2. Neues Vercel-Projekt erstellen.
3. Environment Variables setzen:
   - `DATABASE_URL` (z.B. `file:./prod.db` fuer Vercel Storage)
   - `ADMIN_PASSWORD`
4. Build Command: `npm run build`
5. Deploy.

Hinweis: Wenn du eine persistente Datenbank willst, nutze Vercel Postgres oder eine externe SQLite-Storage-Loesung. Fuer eine Watchparty reicht oft die Standard-DB innerhalb des Deployments.

## Roster/Depth-Chart Quellen

Die Receiving-Yards-Liste enthaelt einen Patriots-WR aus dem Team-Depth-Chart (Efton Chism III). Quelle (Patriots Media Relations, Game Release, Depth Chart):

```
https://media.patriots.1rmg.com/wp-content/uploads/2025/03/14091330/Patriots-at-Tennessee-Titans-Game-Release-10-19-25-1.pdf
```

## Lizenz

MIT
