export const comics = [
  { src: "byraakrat.webp", alt: "En forvirret byråkrat bak en papirbunke spør «I forhold til hva?»" },
  { src: "telefon.webp", alt: "En byråkrat med telefonledningen rundt slipset spør «I forhold til hvem?»" },
  { src: "skrivemaskin.webp", alt: "«Jeg skal fatte meg i korthet!» sier byråkraten mens papiret velter ut av skrivemaskinen." },
  { src: "vekt.webp", alt: "Byråkraten veier et eple mot en bunke papirer og spør «Hva sammenligner vi?»" },
  { src: "blyant.webp", alt: "En korrekturleser peker på arket med rødblyanten og sier «Bare skriv ‘om’!»" },
];

export const sosComic = {
  src: "sos.webp",
  alt: "Byråkratens hode eksploderer mens alle roper i munnen på hverandre. «Vi må snakke i forhold til budsjettet!» «Tiltak i forhold til støy!» «Klager i forhold til kaffen!»",
};

// Stjernen markerer hvor uttrykket eller erstatningen skal stå.
export const examples = [
  {
    word: "om",
    sentence: "Vi må snakke * budsjettet.",
    reason: "Budsjettet er temaet for samtalen. Spør du «Hva skal vi snakke om?», har du allerede funnet ordet du trenger.",
  },
  {
    word: "for",
    sentence: "Hva betyr dette * oss?",
    reason: "Du spør hvem som merker konsekvensene. Et vedtak kan være godt for sjefen og dårlig for resten av oss.",
  },
  {
    word: "til",
    sentence: "Vi har store forventninger * lunsjen.",
    reason: "Vi har forventninger til noe. Her er det lunsjen vi ser fram til. La oss håpe det blir mer enn en tørr baguett.",
  },
  {
    word: "med",
    sentence: "Vi sliter * bemanningen.",
    reason: "Vi sliter med noe. Når noen spør «Hva sliter dere med?», kan du svare «Med bemanningen».",
  },
  {
    word: "overfor",
    sentence: "Vi har et ansvar * kundene.",
    reason: "«Overfor» viser hvem du skylder noe. Du kan ha ansvar for regnskapet og samtidig ha et ansvar overfor kundene.",
  },
  {
    word: "på",
    sentence: "Har du fått svar * søknaden?",
    reason: "Du får svar på det du har spurt om. Svaret kommer fra kommunen, går til deg og er et svar på søknaden.",
  },
  {
    word: "mot",
    sentence: "Vi trenger tiltak * mobbing.",
    reason: "«Mot» viser hva tiltakene skal bekjempe. «Tiltak i forhold til mobbing» lar leseren gjette hvilken side du står på.",
  },
  {
    word: "enn",
    sentence: "Det kom flere * i fjor.",
    reason: "Her sammenligner du faktisk. Men «flere» har allerede gjort halve jobben. Bruk «enn» etter ord som «flere», «færre» og «bedre».",
  },
  {
    word: "innen",
    sentence: "Vi må være ferdige * fredag.",
    reason: "«Innen» angir en frist. Skriv «innen fredag klokka 12» hvis det er da du mener. Må alt være klart før fredagen begynner, så skriv «før fredag».",
  },
  {
    word: "",
    sentence: "Vi diskuterer * kontorlandskapet.",
    reason: "Vi diskuterer en sak, akkurat som vi leser en bok. Det trengs ingen preposisjon. I et kontorlandskap er det jo trangt nok fra før.",
  },
];

export const questionGroups = [
  {
    options: ["i forhold til", "på", "med"],
    variants: [
      {
        text: "Vi har fått tre klager … kaffemaskinen.",
        answer: "på",
        reason: "Vi klager på det som er galt. Her er det kaffemaskinen som får skylden.",
      },
      {
        text: "Kan du hjelpe meg … reiseregningen?",
        answer: "med",
        reason: "Du hjelper noen med en oppgave. Her er oppgaven å forklare hvorfor du tok drosje i 200 meter.",
      },
      {
        text: "Vi venter fortsatt … referatet fra møtet i mars.",
        answer: "på",
        reason: "Vi venter på noe eller noen. I dette tilfellet begynner det å haste. Det er snart mars igjen.",
      },
      {
        text: "Vi er så fornøyde … resultatet at vi tar fri.",
        answer: "med",
        reason: "Du er fornøyd med det du har fått til. Her ble det til og med en fridag.",
      },
      {
        text: "Garderoben er trang … antallet svømmere.",
        answer: "i forhold til",
        reason: "Du vurderer plassen i garderoben opp mot hvor mange som skal skifte der. Det er en sammenligning.",
      },
    ],
  },
  {
    options: ["om", "til", "i forhold til"],
    variants: [
      {
        text: "Kan du si litt … hvorfor møtet ble så langt?",
        answer: "om",
        reason: "«Om» peker på temaet. Du får et ekstra kort møte hvis du svarer «Ja».",
      },
      {
        text: "Hvem sendte invitasjonen … hele kommunen?",
        answer: "til",
        reason: "Vi sender noe til en mottaker. I dette tilfellet var det visst litt for lett å velge «alle».",
      },
      {
        text: "Vi har fått beskjed … å fatte oss i korthet.",
        answer: "om",
        reason: "Vi får beskjed om å gjøre noe. Punktum.",
      },
      {
        text: "Har vi råd … en ny hullmaskin?",
        answer: "til",
        reason: "Det heter «å ha råd til noe». Spørsmålet er om det er penger igjen etter budsjettseminaret.",
      },
      {
        text: "Batteriet har stor kapasitet … vekten.",
        answer: "i forhold til",
        reason: "Her vurderer vi hvor mye energi batteriet lagrer, sett opp mot hvor mye det veier.",
      },
    ],
  },
  {
    options: ["enn", "overfor", "i forhold til"],
    variants: [
      {
        text: "Lønna er lav … ansvaret.",
        answer: "i forhold til",
        reason: "Her veier vi lønna opp mot ansvaret. «I forhold til» gjør akkurat den jobben vi trenger.",
      },
      {
        text: "Pausen varte lenger … foredraget.",
        answer: "enn",
        reason: "«Lenger» er en komparativ. Bruk «enn» for å vise hva du sammenligner pausen med.",
      },
      {
        text: "Vi må beklage feilen … kundene.",
        answer: "overfor",
        reason: "«Overfor» viser hvem vi skylder en unnskyldning. Det hjelper lite å beklage på et internt møte.",
      },
      {
        text: "Vi brukte mindre penger … vi hadde satt av.",
        answer: "enn",
        reason: "«Mindre» innleder sammenligningen. «Enn» knytter beløpet vi brukte, til beløpet vi hadde planlagt å bruke.",
      },
      {
        text: "Hunden har et stort hode … resten av kroppen.",
        answer: "i forhold til",
        reason: "Du beskriver proporsjonene til hunden. Hodet kan se stort ut selv om hele hunden får plass i en veske.",
      },
    ],
  },
  {
    options: ["for", "mot", "i forhold til"],
    variants: [
      {
        text: "Hva blir konsekvensene … de ansatte?",
        answer: "for",
        reason: "«For» viser hvem som blir berørt av det som skjer.",
      },
      {
        text: "Vi trenger en vaksine … lange møter.",
        answer: "mot",
        reason: "En vaksine skal beskytte oss mot noe. Inntil videre får vi prøve med en tydelig saksliste.",
      },
      {
        text: "Hvem har ansvaret … å låse døra?",
        answer: "for",
        reason: "Man har ansvar for å gjøre noe. Det er fint om minst én person vet hvem det er.",
      },
      {
        text: "Flertallet stemte … forslaget, så det falt.",
        answer: "mot",
        reason: "«Mot» viser at flertallet sa nei. Hadde de stemt for, ville forslaget gått gjennom.",
      },
      {
        text: "Gebyret er høyt … beløpet vi skal betale.",
        answer: "i forhold til",
        reason: "Vi sammenligner to beløp. Et gebyr på ti kroner er mye når selve billetten koster fem.",
      },
    ],
  },
  {
    options: ["om", "(ingenting)", "i forhold til"],
    variants: [
      {
        text: "Vi må vurdere … forslaget.",
        answer: "(ingenting)",
        reason: "«Vi må vurdere forslaget.» Verbet tar objektet direkte. Dermed var tre ord enstemmig vedtatt strøket.",
      },
      {
        text: "Ingen vet … heisen virker.",
        answer: "om",
        reason: "«Om» innleder et indirekte ja-eller-nei-spørsmål. Virker heisen? Ingen vet.",
      },
      {
        text: "Styret utsatte … avgjørelsen igjen.",
        answer: "(ingenting)",
        reason: "«Styret utsatte avgjørelsen igjen.» Du utsetter noe uten å sette en preposisjon foran det.",
      },
      {
        text: "Vi ble enige … å skrive kortere referater.",
        answer: "om",
        reason: "Vi blir enige om noe. Hva ble vi enige om? Å skrive kortere referater.",
      },
      {
        text: "Gevinsten var liten … innsatsen.",
        answer: "i forhold til",
        reason: "Vi veier det vi fikk igjen, opp mot arbeidet vi la ned. Tre ukers arbeid sparte oss for fem minutter.",
      },
    ],
  },
];
