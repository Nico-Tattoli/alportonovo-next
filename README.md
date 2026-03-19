# Al Porto Novo — redesign repo

Repo Next.js pronta per Vercel, costruita a partire dalla proposta strategica di restyling del sito Al Porto Novo.

## Stack
- Next.js (App Router)
- TypeScript
- CSS globale custom
- API route serverless demo per la richiesta disponibilità

## Nota tecnica su “Next.js + Vite”
Per il deploy su Vercel ho impostato **Next.js puro**, che è la scelta corretta per questo progetto.
Next.js non richiede Vite per il suo flusso standard su Vercel; il framework ha già toolchain e build pipeline integrate, con supporto nativo sulla piattaforma. Questo approccio è coerente con la documentazione ufficiale Next.js App Router e con la documentazione Vercel per i progetti Next.js.

## Pagine incluse
- `/` Home
- `/camere`
- `/esperienza`
- `/gallery`
- `/dove-siamo`
- `/prenota`
- `/api/contact` API demo per il form

## Come avviare in locale
```bash
npm install
npm run dev
```

## Come deployare su Vercel
### Metodo Git
1. Crea un repository GitHub
2. Carica questa repo
3. Importa il repository in Vercel
4. Vercel rileverà automaticamente Next.js e creerà il deploy

### Metodo CLI
```bash
npm install -g vercel
vercel
```

Vercel supporta il deploy di progetti Next.js sia tramite integrazione Git sia tramite CLI. citeturn622482search3turn622482search5turn622482search9

## Cosa personalizzare prima della messa online
- numero WhatsApp reale
- email reale
- indirizzo completo
- recensioni reali Google / Booking
- immagini fotografiche definitive al posto degli SVG placeholder in `public/images`
- eventuale collegamento reale del form a email / CRM / Resend

## Contenuti
I contenuti della repo seguono il posizionamento:
- boutique mediterraneo contemporaneo
- porto come asset principale
- terrazza e atmosfera come leva visiva
- percorso mobile-first orientato alla prenotazione

## Form contatti
La route `/api/contact` è una demo serverless già pronta per la UI. Attualmente valida i campi principali e restituisce un messaggio di successo.
Per la produzione puoi collegarla a:
- Resend
- Nodemailer
- HubSpot
- webhook / CRM custom

## Struttura progetto
```text
app/
components/
content/
public/
```
