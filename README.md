# Gov.cz – agentní státní superaplikace (demo)

> ⚠️ **Neoficiální koncept.** Tento projekt není produktem Digitální a informační agentury (DIA), portálu gov.cz ani jiného státního orgánu a není s nimi nijak spojen. Jde o ilustrační prototyp. Veškerá data jsou smyšlená a aplikace se nepřipojuje k žádnému reálnému systému.

Interaktivní klikatelný prototyp, který ukazuje přechod od **digitálního státu** (formuláře online) k **agentnímu státu**: stát sám řeší životní situace občana a ptá se jen tam, kde je potřeba jeho rozhodnutí.

Dnes musí občan používat desítky aplikací (eDoklady, eRecept, Portál občana…) a sám přenášet informace mezi úřady. Demo ukazuje, jak by mohla vypadat jedna aplikace, ve které za občana jedná AI agent.

**Živé demo:** https://gov-cz-demo.vercel.app

Koncepčně vychází z dokumentu *The Agentic State: Rethinking Government for the Era of Agentic AI* (Ilves, Kilian et al., Tallinn Digital Summit 2025).

## Co demo ukazuje

Persona: **Markéta Nováková**, 38 let, Praha 5 (fiktivní osoba).

- **Dashboard** s kartou agenta, přehledem modulů a časovou osou aktivit
- **Tři typy notifikací:**
  - **A – hotovo:** agent úkon připravil, občan jen potvrdí
  - **B – rozhodnutí:** agent potřebuje volbu občana
  - **C – upozornění:** informace, na kterou je dobré reagovat
- **Moduly:** Doklady, Finance, Zdraví, Mobilita, Obec
- **Přepínač zařízení:** mobil / tablet / desktop

### Pět ukázkových scénářů

1. Obnova občanského průkazu (notifikace typu B – výběr způsobu doručení)
2. Daňové přiznání (typ A – předvyplněno, stačí potvrdit a podat)
3. Nevyzvednutý recept (typ C)
4. Registrace cesty do zahraničí v systému DROZD (modul Mobilita)
5. Daňový přeplatek (modul Finance)

## Spuštění

Potřebujete Node.js 20 nebo novější.

```bash
npm install
npm run dev      # vývojový server na http://localhost:5173
npm run build    # produkční build do složky dist/
npm run lint     # kontrola kódu
```

## Technologie

- [Vite](https://vite.dev) + [React 19](https://react.dev)
- [Gov.cz Design System](https://www.npmjs.com/org/gov-design-system-ce) (`@gov-design-system-ce/*`)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Lucide](https://lucide.dev) ikony

Projekt nemá backend. Všechna data jsou v [`src/data/mockData.js`](src/data/mockData.js).

## Struktura

```
src/
├── components/
│   ├── modules/        # Doklady, Finance, Zdraví, Mobilita, Obec
│   ├── Dashboard.jsx
│   ├── AgentCard.jsx
│   ├── Notification.jsx
│   └── ...
├── data/mockData.js    # smyšlená data persony
└── styles/tokens.css
```

## Přispívání

Příspěvky jsou vítané: nové scénáře, moduly, vylepšení UX i opravy. Postup je popsaný v [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

[EUPL-1.2](LICENSE) (European Union Public Licence). Oficiální české znění licence najdete na [joinup.ec.europa.eu](https://joinup.ec.europa.eu/collection/eupl/eupl-text-eupl-12).

Autor: Honza Slavík
