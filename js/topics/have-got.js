"use strict";
/* Topic: 'have / has' and 'have got / has got' (avere). Cards, theory table and games. */

const gotNote = "In inglese si può aggiungere 'got': 'has got' vuol dire 'ha', come 'has'. In italiano non esiste, non si traduce.";
const gotIt = "In italiano non c'è niente di simile a 'got': 'ha' basta.";
const gotEs = "In spagnolo non c'è niente di simile a 'got': 'tiene' basta.";

TOPICS.push({
  id: "have-got",
  title: "🎒 Avere: 'have', 'has' e 'got'",

  theory: {
    rules: [
      [5, "He / she / it → 'has'. Gli altri → 'have'", "Si dice 'she has', mai 'she have'. Si dice 'they have', mai 'they has'.", "hashave"],
      [6, "'Got' si può aggiungere, ma non sempre", "'I have got a bike' = 'I have a bike'. Ma con colazione, pranzo, doccia si dice solo 'I have breakfast'.", "got"]
    ],
    head: ["Chi", "Verbo", "Con 'got'", "Italiano", "Spagnolo"],
    vcol: 1,
    rows: [
      ["🙋 I", "have", "I've got", "io ho", "yo tengo"],
      ["🫵 you", "have", "you've got", "tu hai", "tú tienes"],
      ["👦 he", "has", "he's got", "lui ha", "él tiene"],
      ["👧 she", "has", "she's got", "lei ha", "ella tiene"],
      ["🐶 it", "has", "it's got", "ha", "tiene"],
      ["👫 we", "have", "we've got", "noi abbiamo", "nosotros tenemos"],
      ["🫵🫵 you (più persone)", "have", "you've got", "voi avete", "vosotros tenéis"],
      ["👥 they", "have", "they've got", "loro hanno", "ellos tienen"]
    ],
    note: "Attenzione: in 'she's got' il 's è 'has', non 'is'. 'She's got a dog' = 'She has got a dog'."
  },

  // n = position of the card in the Confronta tab (new cards go at the end, so saved progress stays correct)
  cards: [
  { n:15, emoji:"🐕",
    it:[P("Anna","s"),P("ha","v"),P("(niente)","o",gotIt,1,1),P("un","a"),P("cane","o")],
    es:[P("Ana","s"),P("tiene","v"),P("(nada)","o",gotEs,1,1),P("un","a"),P("perro","o")],
    en:[P("Anna","s"),P("has","v"),P("got","o",gotNote,0,1),P("a","a"),P("dog","o")] },
  { n:16, emoji:"🚲",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("ho","v"),P("(niente)","o",gotIt,1,2),P("una","a"),P("bici","o")],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("tengo","v"),P("(nada)","o",gotEs,1,2),P("una","a"),P("bici","o")],
    en:[P("I","s",subjEn("I","io"),0,1),P("have","v"),P("got","o",gotNote,0,2),P("a","a"),P("bike","o")] },
  { n:17, emoji:"👧",
    it:[P("Tia","s"),P("ha","v"),P("(niente)","o",gotIt,1,1),P("gli","a","In italiano con le parti del corpo c'è l'articolo: 'gli occhi'.",0,2),P("occhi","o"),P("azzurri","o","In italiano l'aggettivo di solito va dopo il nome: 'occhi azzurri'.",0,3)],
    es:[P("Tia","s"),P("tiene","v"),P("(nada)","o",gotEs,1,1),P("los","a","Anche in spagnolo c'è l'articolo: 'los ojos'.",0,2),P("ojos","o"),P("azules","o","In spagnolo l'aggettivo di solito va dopo il nome: 'ojos azules'.",0,3)],
    en:[P("Tia","s"),P("has","v"),P("got","o",gotNote,0,1),P("(niente)","a","In inglese non si mette 'the' (il, la): 'blue eyes', non 'the blue eyes'.",1,2),P("blue","o","In inglese l'aggettivo va prima del nome: 'blue eyes', non 'eyes blue'.",0,3),P("eyes","o")] },
  { n:18, emoji:"🐈",
    it:[P("(lei)","s",SUBJ_DROP_IT,1,1),P("ha","v","In inglese qui si dice 'She's': il 's è la forma corta di 'has', non di 'is'.",0,2),P("(niente)","o",gotIt,1,3),P("un","a"),P("gatto","o")],
    es:[P("(ella)","s",SUBJ_DROP_ES,1,1),P("tiene","v","In inglese qui si dice 'She's': il 's è la forma corta di 'has', non di 'is'.",0,2),P("(nada)","o",gotEs,1,3),P("un","a"),P("gato","o")],
    en:[P("She","s",subjEn("she","lei"),0,1),P("'s","v","Qui 's = 'has' (She has got), non 'is'. Si capisce da 'got'.",0,2),P("got","o",gotNote,0,3),P("a","a"),P("cat","o")] }
  ],

  modes: {
  hashave:{ emoji:"🧮", title:"Has o have?", sub:"He / she / it → has",
    q:[
      {p:"Quale frase è giusta?", a:"She has a dog.", w:["She have a dog."], why:"Con 'she' (lei) si dice 'has'."},
      {p:"Quale frase è giusta?", a:"They have two cats.", w:["They has two cats."], why:"Con 'they' (loro) si dice 'have'."},
      {p:"Quale frase è giusta?", a:"My brother has a red bike.", w:["My brother have a red bike."], why:"'My brother' = 'he' (lui): si dice 'has'."},
      {p:"Quale frase è giusta?", a:"I have a new phone.", w:["I has a new phone."], why:"Con 'I' (io) si dice 'have'."},
      {p:"Quale frase è giusta?", a:"We have a big garden.", w:["We has a big garden."], why:"Con 'we' (noi) si dice 'have'."},
      {p:"Quale frase è giusta?", a:"It has a long tail.", w:["It have a long tail."], why:"Con 'it' (esso) si dice 'has'."},
      {p:"Quale frase è giusta?", a:"Marco has brown eyes.", w:["Marco have brown eyes."], why:"'Marco' = 'he' (lui): si dice 'has'."},
      {p:"Quale frase è giusta?", a:"You have a nice bag.", w:["You has a nice bag."], why:"Con 'you' (tu, voi) si dice sempre 'have'."},
      {p:"Quale frase è giusta?", a:"My parents have a car.", w:["My parents has a car."], why:"'My parents' = 'they' (loro): si dice 'have'."},
      {p:"Quale frase è giusta?", a:"Anna has got a sister.", w:["Anna have got a sister."], why:"'Anna' = 'she' (lei): si dice 'has got'."}
    ]},
  got:{ emoji:"🎯", title:"'Got' sì o no?", sub:"Quando si può aggiungere",
    q:[
      {p:"Quale frase è giusta?", a:"I have breakfast at eight.", w:["I have got breakfast at eight."], why:"Con la colazione (breakfast) non si usa 'got'."},
      {p:"Quale frase è giusta?", a:"She has got a new phone.", w:["She got has a new phone."], why:"L'ordine è 'has got', non 'got has'."},
      {p:"Quale frase è giusta?", a:"We have lunch at school.", w:["We have got lunch at school."], why:"Con il pranzo (lunch) non si usa 'got'."},
      {p:"Quale frase è giusta?", a:"He has got a brother.", w:["He got has a brother."], why:"L'ordine è 'has got', non 'got has'."},
      {p:"Quale frase è giusta?", a:"They have a shower every day.", w:["They have got a shower every day."], why:"Con 'have a shower' (fare la doccia) non si usa 'got'."},
      {p:"Quale frase è giusta?", a:"I have got two cats.", w:["I got have two cats."], why:"L'ordine è 'have got', non 'got have'."},
      {p:"Quale frase è giusta?", a:"Tia has got short hair.", w:["Tia has got the short hair."], why:"Niente 'the' davanti a 'short hair'."},
      {p:"Quale frase è giusta?", a:"Do you have a pen?", w:["Do you have got a pen?"], why:"Con 'do' non si aggiunge 'got'. Si può dire anche 'Have you got a pen?'."},
      {p:"Quale frase è giusta?", a:"My sister has got green eyes.", w:["My sister have got green eyes."], why:"'My sister' = 'she' (lei): si dice 'has got'."},
      {p:"Quale frase è giusta?", a:"He has dinner at seven.", w:["He has got dinner at seven."], why:"Con la cena (dinner) non si usa 'got'."}
    ]}
  }
});
