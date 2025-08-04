# PWA og Play Store Setup

## Progressive Web App (PWA) Forberedelser

KodeAssistent er allerede konfigurert som en PWA som kan installeres på mobil og legges ut på Play Store.

### PWA Manifest (allerede inkludert)

```json
{
  "name": "KodeAssistent - Norsk AI Kode-assistent",
  "short_name": "KodeAssistent",
  "description": "Intelligent norsk AI-assistent som bygger apper og har samtaler",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#667eea",
  "orientation": "portrait-primary",
  "categories": ["productivity", "education", "developer"],
  "lang": "no-NO",
  "icons": [
    {
      "src": "/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any maskable"
    },
    {
      "src": "/icon-512.png", 
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any maskable"
    }
  ]
}
```

## Play Store Deployment Process

### 1. Efter Vercel Deployment

1. **Test PWA**: Gå til din Vercel URL på mobil
2. **"Add to Home Screen"**: Skal fungere automatisk
3. **Offline Support**: Cached for offline bruk

### 2. Konverter til Android App

**Anbefalt metode: PWA Builder**

1. Gå til **pwabuilder.com**
2. Skriv inn din Vercel URL
3. Klikk "Start" → "Generate Package"
4. Velg "Android" → Download APK
5. Test APK på Android-enhet

**Alternativ: Capacitor**
```bash
npm install @capacitor/core @capacitor/cli
npx cap init KodeAssistent no.kodeassistent.app
npx cap add android
npx cap sync
npx cap open android
```

### 3. Play Console Setup

1. **Registrer Google Play Console**: play.google.com/console
2. **Engangsgebyr**: $25 USD (kun én gang)
3. **Last opp APK**: Fra PWA Builder eller Capacitor
4. **Fyll ut app-informasjon**:
   - Tittel: "KodeAssistent - Norsk AI Kode-assistent"
   - Beskrivelse: "Intelligent AI som bygger apper på norsk"
   - Screenshots: Automatisk generert
   - Kategori: "Productivity" eller "Education"

### 4. App Store Optimization (ASO)

**Norske nøkkelord**:
- kode assistent
- ai programmering
- norsk utvikler
- app builder
- kalkulator lager
- nettside builder

**Beskrivelse**:
```
KodeAssistent er den første norske AI-assistenten som kan:

✨ Ha intelligente samtaler på norsk
🛠️ Bygge fungerende apper basert på dine beskrivelser
📱 Lage kalkulatorer, nettsider, spill og verktøy
🇳🇴 Helt på norsk med norske ressurser
💯 Helt gratis og ubegrenset

Perfekt for:
- Studenter som lærer programmering
- Lærere som trenger verktøy
- Bedrifter som trenger enkle apper
- Alle som vil lage noe digitalt uten å kunne kode

Kun si "lag en kalkulator" eller "skap en nettside" så bygger KodeAssistent det for deg!
```

## Tekniske Krav for Play Store

### App Bundle Size
✅ KodeAssistent: ~2MB (godt under 150MB grense)

### Permissions
```xml
<!-- Minimal permissions -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
```

### Target API Level
✅ Android 13+ (API 33) - automatisk fra PWA Builder

### Security
✅ HTTPS only (Vercel gir automatisk SSL)
✅ Ingen sensitive permissions
✅ No tracking eller ads

## Lansering Strategi

### Beta Testing (anbefalt først)
1. **Intern testing**: Test med venner/familie
2. **Lukket testing**: 100 norske beta-testere
3. **Åpen testing**: Offentlig beta i Norge
4. **Produksjon**: Full lansering

### Marketing
- **App Store**: Norske nøkkelord og beskrivelse
- **Sosiale medier**: LinkedIn, Facebook grupper for utviklere
- **Norske communities**: reddit.com/r/norge, kode24.no
- **Skoler/universiteter**: Kontakt IT-avdelinger

## Estimert Tidslinje

- **Nå**: Vercel deployment (5 minutter)
- **I dag**: PWA testing og APK generering (30 minutter)
- **Denne uken**: Play Console registrering og app upload
- **1-3 dager**: Google review og godkjenning
- **Live**: KodeAssistent tilgjengelig på Play Store!

**Total kostnad**: $25 USD (engangs Play Console fee)
**Total tid**: ~2-3 timer arbeid over en uke

Din app kan være live på Play Store i løpet av få dager!