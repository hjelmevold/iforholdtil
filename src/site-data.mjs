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

export const questions = [
  {
    text: "Vi har fått tre klager … kaffemaskinen.",
    options: ["i forhold til", "på", "med"],
    answer: "på",
    reason: "Vi klager på det som er galt. Her er det kaffemaskinen som får skylden.",
  },
  {
    text: "Kan du si litt … hvorfor møtet ble så langt?",
    options: ["om", "til", "i forhold til"],
    answer: "om",
    reason: "«Om» peker på temaet. Du får et ekstra kort møte hvis du svarer «Ja».",
  },
  {
    text: "Lønna er lav … ansvaret.",
    options: ["enn", "overfor", "i forhold til"],
    answer: "i forhold til",
    reason: "Her veier vi lønna opp mot ansvaret. «I forhold til» gjør akkurat den jobben vi trenger.",
  },
  {
    text: "Hva blir konsekvensene … de ansatte?",
    options: ["for", "mot", "i forhold til"],
    answer: "for",
    reason: "«For» viser hvem som blir berørt av det som skjer.",
  },
  {
    text: "Vi må vurdere … forslaget.",
    options: ["om", "ingenting", "i forhold til"],
    answer: "ingenting",
    reason: "«Vi må vurdere forslaget.» Verbet tar objektet direkte. Dermed var tre ord enstemmig vedtatt strøket.",
  },
];
