# KodeAssistent - Norsk AI Kodegenerator

KodeAssistent er en norsk AI-assistent som kan ha samtaler og bygge fungerende webapplikasjoner direkte i nettleseren. Systemet er bygget med moderne webteknikker og kan kjøres lokalt uten avhengigheter til Replit.

## Funksjoner

- **Intelligent samtale**: AI-assistenten forstår norsk og kan ha normale samtaler
- **App-bygging**: Bygger fungerende apper når du ber om det (kalkulatorer, spill, nettsider, todo-lister)
- **Sanntids-kjøring**: Apper kjører direkte i nettleseren uten installasjon
- **Norsk språkstøtte**: Alt er bygget for norske brukere

## Teknisk arkitektur

### Frontend
- **React 18** med TypeScript
- **Vite** som build-verktøy
- **Tailwind CSS** for styling
- **Radix UI** komponenter
- **TanStack Query** for API-kall

### Backend
- **Node.js** med Express
- **TypeScript**
- **PostgreSQL** med Drizzle ORM (valgfritt)
- **In-memory storage** som fallback

## Installasjon og oppsett

### Forutsetninger
- Node.js 18 eller nyere
- npm eller yarn

### Lokal utvikling

1. **Klon prosjektet**
```bash
git clone <repository-url>
cd kodeassistent
```

2. **Installer avhengigheter**
```bash
npm install
```

3. **Start utviklingsserver**
```bash
npm run dev
```

Appen vil være tilgjengelig på `http://localhost:5000`

### Produksjonsbygg

```bash
# Bygg frontend
npm run build

# Start produksjonsserver
npm start
```

## Prosjektstruktur

```
├── client/                 # Frontend React-app
│   ├── src/
│   │   ├── components/     # UI-komponenter
│   │   ├── pages/         # Sider (Home, NotFound)
│   │   ├── hooks/         # React hooks
│   │   └── lib/           # Hjelpefunksjoner
├── server/                # Backend Express-server
│   ├── services/          # AI-tjenester
│   ├── routes.ts          # API-ruter
│   └── storage.ts         # Datalagring
├── shared/                # Delte typer og skjema
└── README.md
```

## API-endepunkter

### Chat API
```
POST /api/chat
Content-Type: application/json

{
  "query": "Hei, hva kan du hjelpe meg med?"
}
```

### Kodegenerering API
```
POST /api/code/generate
Content-Type: application/json

{
  "query": "lag en kalkulator",
  "language": null
}
```

## Konfigurering

### Database (valgfritt)
Hvis du vil bruke PostgreSQL i stedet for in-memory storage:

1. Opprett en PostgreSQL database
2. Sett miljøvariabel: `DATABASE_URL=postgresql://...`
3. Kjør migreringer: `npm run db:migrate`

### Miljøvariabler
```bash
# .env.local
NODE_ENV=development
PORT=5000
DATABASE_URL=postgresql://... # (valgfritt)
```

## Utvikling og tilpasning

### Legge til nye app-typer
1. Opprett ny generator-funksjon i `server/services/openai.ts`
2. Legg til logikk i `generateCodeResponse()` for å gjenkjenne forespørselen
3. Test at appen genereres korrekt

### Utvide samtale-funksjonalitet
1. Rediger `generateChatResponse()` i `server/routes.ts`
2. Legg til nye mønstre for å gjenkjenne brukerforespørsler
3. Implementer passende svar-logikk

### Styling og design
- Rediger Tailwind-konfigurasjonen i `tailwind.config.ts`
- Tilpass CSS-variabler i `client/src/index.css`
- Legg til nye komponenter i `client/src/components/ui/`

## Deployment

### Netlify/Vercel
1. Bygg prosjektet: `npm run build`
2. Deploy `dist/` mappen til din foretrukne hosting-tjeneste

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
CMD ["npm", "start"]
EXPOSE 5000
```

### Tradisjonell server
1. Kopier prosjektfilene til serveren
2. Installer avhengigheter: `npm ci --only=production`
3. Bygg: `npm run build`
4. Start: `npm start` eller bruk PM2

## Bidrag og utvikling

### Kodestil
- Bruk TypeScript for alle nye filer
- Følg eksisterende navnkonvensjoner
- Legg til typer for alle API-responser

### Testing
```bash
# Kjør linting
npm run lint

# Kjør type-sjekking
npm run type-check
```

## Lisens

Dette prosjektet er åpen kildekode. Se LICENSE-filen for detaljer.

## Support

For spørsmål eller problemer, opprett en issue i GitHub-repositoriet.