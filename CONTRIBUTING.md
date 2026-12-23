# Jak přispět

Díky za zájem! Projekt je ilustrační prototyp agentního státu. Vítáme nové scénáře, moduly, vylepšení UX, přístupnosti i opravy chyb.

## Postup

1. Udělejte **fork** repozitáře a vytvořte si novou větev (`git checkout -b muj-scenar`).
2. Nainstalujte závislosti a spusťte demo:
   ```bash
   npm install
   npm run dev
   ```
3. Proveďte změny. Před odesláním ověřte, že projde kontrola kódu i build:
   ```bash
   npm run lint
   npm run build
   ```
4. Otevřete **pull request**. Napište do něj, co změna dělá a proč, a u vizuálních změn přidejte screenshot.

U větších změn (nový modul, změna konceptu) prosím nejdřív založte **issue**, ať se domluvíme na směru.

## Zásady

- **Jen frontend.** Demo nemá backend ani nevolá API. Data patří do [`src/data/mockData.js`](src/data/mockData.js).
- **Jen smyšlená data.** Nepoužívejte skutečná jména, rodná čísla, adresy ani jiné osobní údaje.
- **Gov.cz Design System.** Pro UI prvky přednostně používejte komponenty a tokeny `@gov-design-system-ce/*`.
- **Čeština.** Texty v aplikaci jsou česky.
- **Neoficiálnost.** Neodstraňujte ani neoslabujte upozornění, že jde o neoficiální koncept.

## Licence příspěvků

Odesláním příspěvku souhlasíte, že bude zveřejněn pod licencí [EUPL-1.2](LICENSE), stejně jako zbytek projektu.
