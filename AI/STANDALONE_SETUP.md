# 🚀 KodeAssistent - Fullstendig uavhengig installasjon

Denne guiden viser deg hvordan du kan kjøre KodeAssistent fullstendig uavhengig av Replit og andre tjenester.

## 📋 Hva du trenger

- Node.js 18 eller nyere
- Git (for å klone prosjektet)
- En teksteditor (VS Code anbefales)

## ⚡ Rask start (5 minutter)

```bash
# 1. Klon prosjektet fra Replit eller last ned filene
git clone https://github.com/your-username/kodeassistent.git
cd kodeassistent

# 2. Installer alt du trenger
npm install

# 3. Start utviklingsserveren
npm run dev
```

**Ferdig!** Åpne http://localhost:5000 i nettleseren din.

## 🔧 Detaljert installasjon

### Steg 1: Forberedelser

1. **Installer Node.js**
   - Gå til https://nodejs.org
   - Last ned og installer versjon 18 eller nyere
   - Verifiser installasjon: `node --version`

2. **Opprett prosjektmappe**
   ```bash
   mkdir kodeassistent
   cd kodeassistent
   ```

### Steg 2: Kopier filene

Du kan enten:
- Klone Git-repository (hvis du har pushet til GitHub)
- Laste ned og pakke ut alle filene fra Replit
- Kopiere filene manuelt

### Steg 3: Installer avhengigheter

```bash
# Installer alle nødvendige pakker
npm install

# Eller hvis du vil installere eksakt som på Replit:
cp package-standalone.json package.json
npm install
```

### Steg 4: Start applikasjonen

```bash
# For utvikling
npm run dev

# For produksjon
npm run build
npm start
```

## 🌐 Deployment-alternativer

### Option 1: Vercel (Anbefalt - Gratis)

1. Push koden til GitHub
2. Gå til vercel.com og koble til GitHub-repo
3. Deploy automatisk med ett klikk
4. Får HTTPS-URL automatisk

### Option 2: Netlify (Gratis)

1. Bygg lokalt: `npm run build`
2. Dra `dist/` mappen til netlify.com
3. Applikasjonen er live på HTTPS

### Option 3: Railway (Gratis tier)

1. Push til GitHub
2. Koble railway.app til repo
3. Automatisk deployment

### Option 4: Egen server/VPS

```bash
# På Ubuntu/Debian server
sudo apt update
sudo apt install nodejs npm

# Klon og sett opp
git clone <your-repo>
cd kodeassistent
npm ci --only=production
npm run build

# Installer PM2 for prosesshåndtering
sudo npm install -g pm2
pm2 start npm --name "kodeassistent" -- start
pm2 startup
pm2 save
```

## 📁 Prosjektstruktur (hva du trenger)

```
kodeassistent/
├── client/                 # Frontend React-app
│   ├── src/
│   │   ├── components/     # UI-komponenter
│   │   ├── pages/         # Sider
│   │   └── ...
├── server/                # Backend Express-server
│   ├── services/          # AI-logikk
│   ├── routes.ts          # API-endepunkter
│   └── ...
├── shared/                # Delte typer
├── package.json          # Avhengigheter
├── vite.config.ts        # Build-konfigurasjon
├── tailwind.config.ts    # Styling
└── README.md
```

## ⚙️ Konfigurasjon

### Miljøvariabler (valgfritt)

Opprett `.env` fil:
```env
NODE_ENV=production
PORT=5000
DATABASE_URL=postgresql://... # (kun hvis du vil bruke database)
```

### Database (valgfritt)

Som standard bruker appen minnelagring (data forsvinner ved restart).

For permanent lagring, sett opp PostgreSQL:
```bash
# Med Docker
docker run --name postgres -e POSTGRES_PASSWORD=mypassword -p 5432:5432 -d postgres

# Sett miljøvariabel
export DATABASE_URL="postgresql://postgres:mypassword@localhost:5432/kodeassistent"

# Kjør migreringer
npm run db:migrate
```

## 🛠️ Tilpasning og utvikling

### Legge til nye app-typer

1. Åpne `server/services/openai.ts`
2. Legg til ny funksjon som `generateMyApp()`
3. Legg til gjenkjenning i `generateCodeResponse()`

### Endre utseende

1. Rediger `tailwind.config.ts` for farger og tema
2. Tilpass komponenter i `client/src/components/`
3. Endre CSS-variabler i `client/src/index.css`

### Legge til API-integrasjoner

1. Installer pakker: `npm install <package-name>`
2. Legg til API-kall i `server/routes.ts`
3. Oppdater frontend for å bruke nye endepunkter

## 🔒 Sikkerhet for produksjon

```javascript
// Legg til i server/index.ts
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

// Sikkerhet
app.use(helmet());

// Rate limiting
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100 // maks 100 requests per IP
}));

// CORS for produksjon
app.use(cors({
  origin: ['https://yourdomain.com'],
  credentials: true
}));
```

## 📊 Overvåking og logging

```javascript
// Legg til logging
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.Console()
  ]
});
```

## 🐛 Feilsøking

### Port i bruk
```bash
# Finn prosess på port 5000
sudo lsof -i :5000
# Stopp prosess
sudo kill -9 <PID>
```

### Memory-problemer
```bash
# Øk Node.js memory
export NODE_OPTIONS="--max-old-space-size=4096"
```

### Build-feil
```bash
# Rens og installer på nytt
rm -rf node_modules package-lock.json
npm install
```

## 📈 Ytelse-optimalisering

### For produksjon:

1. **Komprimer statiske filer**
   ```javascript
   import compression from 'compression';
   app.use(compression());
   ```

2. **Aktiver gzip**
   ```nginx
   # I nginx.conf
   gzip on;
   gzip_types text/css application/javascript;
   ```

3. **Legg til CDN** for statiske filer

4. **Cache API-responser** med Redis:
   ```bash
   npm install redis
   ```

## 🆘 Support og hjelp

Hvis du støter på problemer:

1. **Sjekk Node.js versjon**: `node --version` (må være 18+)
2. **Sjekk port**: Er port 5000 ledig?
3. **Sjekk logs**: Se feilmeldinger i terminalen
4. **Rens cache**: `rm -rf node_modules && npm install`

### Vanlige problemer:

- **"Cannot find module"**: Kjør `npm install`
- **"Port 5000 in use"**: Endre port i miljøvariabel eller stopp annen prosess
- **"Build failed"**: Sjekk TypeScript-feil med `npm run type-check`

## 🎉 Du er klar!

Gratulerer! Du har nå KodeAssistent kjørende helt uavhengig av Replit. Applikasjonen:

- ✅ Har intelligente samtaler på norsk
- ✅ Bygger fungerende apper på kommando
- ✅ Kjører lokalt eller i skyen
- ✅ Kan tilpasses og utvides som du vil

**Neste steg**: Eksperimenter med å legge til nye app-typer eller integrere med APIer du trenger!