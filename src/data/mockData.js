export const user = {
  name: 'Markéta N.',
  firstName: 'Markéta',
  avatar: 'MN',
  city: 'Praha 5',
  notifications: 3,
}

export const doklady = {
  op: {
    jmeno: 'NOVÁKOVÁ',
    prijmeni: 'Markéta',
    rc: '880314/1234',
    cislo: 'xxxxxxxx',
    platnostDo: '14. 3. 2026',
    platnostDni: 47,
    stav: 'platny',
  },
  ridicsky: {
    cislo: 'AA 123456',
    skupiny: 'B',
    platnostDo: '14. 3. 2030',
    stav: 'platny',
  },
  pas: {
    cislo: 'XX1234567',
    platnostDo: '22. 7. 2028',
    stav: 'platny',
  },
}

export const finance = {
  danovyPrehled: {
    rok: 2024,
    stav: 'predvyplneno',
    preplatek: 4120,
    casUsporen: '~2 hodiny',
    termin: '30. 4. 2025',
  },
  preplatky: [
    { nazev: 'Přeplatek na dani z příjmu 2024', castka: 2340, stav: 'ceka', datum: '12. 4. 2025' },
  ],
  socialni: {
    rodicovsky: false,
    detskePridavky: true,
    castka: 1000,
  },
  transakce: [
    { datum: '10. 4. 2025', popis: 'Přeplatek daň 2023', castka: '+3 200 Kč', typ: 'prijem' },
    { datum: '1. 3. 2025', popis: 'Dětské přídavky – březen', castka: '+1 000 Kč', typ: 'prijem' },
    { datum: '15. 2. 2025', popis: 'Správní poplatek – OP', castka: '-500 Kč', typ: 'vydaj' },
  ],
}

export const zdravi = {
  leky: [
    { nazev: 'Amoksicilin 500mg', lekaren: 'Lékárna Anděl', vzdalenost: '850 m', otevrenoOd: '8:00', oteverenoDo: '20:00', nevyzvednutoDni: 21, receptPropadneDni: 7, stav: 'nevyzvednut' },
    { nazev: 'Zyrtec 10mg', stav: 'vyzvednut', datum: '3. 4. 2025' },
    { nazev: 'Ibalgin 400mg', stav: 'vyzvednut', datum: '20. 3. 2025' },
  ],
  ockovani: [
    { osoba: 'Markéta N.', vakcina: 'COVID-19 booster', datum: '11. 11. 2023', stav: 'ok' },
    { osoba: 'Tomáš (10 let)', vakcina: 'MMR', datum: '5. 9. 2024', stav: 'ok' },
    { osoba: 'Eliška (7 let)', vakcina: 'Hepatitida B', datum: '12. 2. 2025', stav: 'ok' },
    { osoba: 'Eliška (7 let)', vakcina: 'DTP booster', termin: '12. 5. 2025', stav: 'chysta' },
  ],
}

export const mobilita = {
  vozidlo: {
    znacka: 'Škoda Octavia',
    rok: 2019,
    spz: '5AB 1234',
    stk: { datum: '9. 5. 2025', dniZbyva: 23, stav: 'blizi' },
    body: 0,
    pojisteni: { platnostDo: '31. 12. 2025', stav: 'platne' },
  },
  drozd: {
    aktivni: true,
    cesta: 'Paříž, Francie',
    od: '15. 4. 2025',
    do: '22. 4. 2025',
    registrovanoDne: '12. 4. 2025',
    zprava: 'Cestu jsem zaregistroval na základě letenky v e-mailu.',
  },
}

export const obec = {
  nazev: 'Praha 5',
  hlaseni: [
    { id: 1, typ: 'výmol', misto: 'Plzeňská ul.', stav: 'otevrene', datum: '8. 4. 2025', id_hlaseni: '#5-1247' },
  ],
  zpravy: [
    { datum: '20. 4. 2025', titulek: 'Odstávka vody – Plzeňská, Štefánikova', text: 'Plánovaná odstávka vody 20. 4. 2025 od 8:00 do 16:00.' },
    { datum: '25. 4. 2025', titulek: 'Participativní rozpočet 2025 – hlasování', text: 'Do konce dubna hlasujte o projektech ve vašem okolí.' },
  ],
  participativniRozpocet: {
    rok: 2025,
    konecHlasovani: '30. 4. 2025',
    dniZbyva: 14,
    hlasovanoUzivatel: false,
  },
}

export const agentActivity = [
  { cas: 'Dnes 09:14', text: 'Předvyplnil jsem daňové přiznání ze základních registrů.', typ: 'success', ikona: '✅' },
  { cas: 'Včera 14:22', text: 'Podal jsem žádost o obnovu OP – čeká na vaše potvrzení.', typ: 'warning', ikona: '⏳' },
  { cas: 'Pondělí 11:05', text: 'Upozornil jsem na nevyzvednutý lék Amoksicilin.', typ: 'info', ikona: '💊' },
  { cas: '12. 4. 2025', text: 'Zaregistroval jsem vaši cestu do Paříže (DROZD) na základě letenky v e-mailu.', typ: 'success', ikona: '✈️' },
  { cas: '10. 4. 2025', text: 'Přijal jsem přeplatek daně 2023 ve výši 3 200 Kč.', typ: 'success', ikona: '💶' },
]

export const agentStatus = {
  pracuje: true,
  ukoly: [
    { text: 'Daňové přiznání předvyplněno', stav: 'done' },
    { text: 'OP vyprší za 47 dní – řeším obnovu', stav: 'pending' },
    { text: '1 rozhodnutí čeká na vás', stav: 'action' },
  ],
}
