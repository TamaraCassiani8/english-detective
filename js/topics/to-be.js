"use strict";
/* Topic: the verb 'to be' (essere). Cards, theory table and games. */

TOPICS.push({
  id: "to-be",
  title: "🪄 Il verbo 'to be' (essere)",

  theory: {
    rules: [
      [1, "Non dimenticare il verbo", "Nelle frasi normali il verbo non si toglie: 'She is tall', non 'She tall'.", "verb"],
      [2, "'I am', 'you are', 'he / she / it is'", "E poi: 'we are', 'you are', 'they are'.", "tobe"]
    ],
    head: ["Chi", "Verbo", "Forma corta", "Italiano", "Spagnolo"],
    vcol: 1,
    rows: [
      ["🙋 I", "am", "I'm", "io sono", "yo soy"],
      ["🫵 you", "are", "you're", "tu sei", "tú eres"],
      ["👦 he", "is", "he's", "lui è", "él es"],
      ["👧 she", "is", "she's", "lei è", "ella es"],
      ["🐶 it", "is", "it's", "è", "es"],
      ["👫 we", "are", "we're", "noi siamo", "nosotros somos"],
      ["🫵🫵 you (più persone)", "are", "you're", "voi siete", "vosotros sois"],
      ["👥 they", "are", "they're", "loro sono", "ellos son"]
    ],
    note: "In italiano e in spagnolo il pronome si può togliere ('sono', 'soy'). In inglese no: serve sempre 'I am'."
  },

  // n = position of the card in the Confronta tab
  cards: [
  { n:0, emoji:"👧", // trick card: no differences
    it:[P("Lei","s"),P("è","v"),P("alta","o")],
    es:[P("Ella","s"),P("es","v"),P("alta","o")],
    en:[P("She","s"),P("is","v"),P("tall","o")] },
  { n:1, emoji:"🙂",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("sto","v","In italiano qui si usa il verbo 'stare': 'sto bene'. In inglese si usa 'to be' (essere).",0,2),P("bene","o")],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("estoy","v","In spagnolo qui si usa il verbo 'estar' (stare): 'estoy bien'. In inglese si usa 'to be' (essere).",0,2),P("bien","o")],
    en:[P("I","s",subjEn("I","io"),0,1),P("am","v","In inglese si usa il verbo 'to be' (essere), non 'stare': 'I am fine'. In inglese non esiste un verbo 'stare'.",0,2),P("fine","o")] },
  { n:2, emoji:"👫",
    it:[P("(noi)","s",SUBJ_DROP_IT,1,1),P("siamo","v"),P("amici","o")],
    es:[P("(nosotros)","s",SUBJ_DROP_ES,1,1),P("somos","v"),P("amigos","o")],
    en:[P("We","s",subjEn("we","noi"),0,1),P("are","v"),P("friends","o")] },
  { n:7, emoji:"🎂",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("ho","v",ageIt("ho undici anni"),0,2),P("undici anni","o")],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("tengo","v",ageEs("tengo once años"),0,2),P("once años","o")],
    en:[P("I","s",subjEn("I","io"),0,1),P("am","v",ageEn("I am eleven"),0,2),P("eleven","o")] },
  { n:8, emoji:"🧒",
    it:[P("Mia","p"),P("sorella","o"),P("ha","v",ageIt("ha undici anni"),0,1),P("undici anni","o")],
    es:[P("Mi","p"),P("hermana","o"),P("tiene","v",ageEs("tiene once años"),0,1),P("once años","o")],
    en:[P("My","p"),P("sister","o"),P("is","v",ageEn("my sister is eleven"),0,1),P("eleven","o")] },
  { n:9, emoji:"😋",
    it:[P("(lui)","s",SUBJ_DROP_IT,1,1),P("ha","v","In italiano si dice 'ha fame': verbo 'avere'.",0,2),P("fame","o")],
    es:[P("(él)","s",SUBJ_DROP_ES,1,1),P("tiene","v","In spagnolo si dice 'tiene hambre': verbo 'tener' (avere).",0,2),P("hambre","o")],
    en:[P("He","s",subjEn("he","lui"),0,1),P("is","v","Con 'hungry' (fame), 'thirsty' (sete), 'cold' (freddo), 'hot' (caldo) si usa 'to be' (essere), non 'to have' (avere).",0,2),P("hungry","o")] },
  { n:14, emoji:"🗣️",
    it:[P("(lei)","s",SUBJ_DROP_IT,1,1),P("parla","v","In italiano il verbo cambia con ogni persona: 'parlo', 'parli', 'parla'.",0,2),P("inglese","o")],
    es:[P("(ella)","s",SUBJ_DROP_ES,1,1),P("habla","v","In spagnolo il verbo cambia con ogni persona: 'hablo', 'hablas', 'habla'.",0,2),P("inglés","o")],
    en:[P("She","s",subjEn("she","lei"),0,1),P("speaks","v","In inglese con 'he', 'she', 'it' il verbo prende la '-s': 'she speaks' (lei parla).",0,2),P("English","o")] }
  ],

  modes: {
  verb:{ emoji:"🧩", title:"Manca il verbo?", sub:"Non dimenticare il verbo",
    q:[
      {p:"Quale frase è giusta?", a:"My brother is very tall.", w:["My brother very tall."], why:"Non dimenticare il verbo! Qui manca 'is' (è)."},
      {p:"Quale frase è giusta?", a:"She likes pizza.", w:["She pizza."], why:"Manca il verbo: 'likes' (le piace)."},
      {p:"Quale frase è giusta?", a:"We play in the park.", w:["We in the park."], why:"Manca il verbo: 'play' (giochiamo)."},
      {p:"Quale frase è giusta?", a:"The cat is under the table.", w:["The cat under the table."], why:"Anche con 'under' (sotto) serve il verbo: 'is' (è)."},
      {p:"Quale frase è giusta?", a:"He has a red bike.", w:["He a red bike."], why:"Manca il verbo: 'has' (ha)."},
      {p:"Quale frase è giusta?", a:"I live in London.", w:["I in London."], why:"Manca il verbo: 'live' (vivo)."},
      {p:"Quale frase è giusta?", a:"My mother is a teacher.", w:["My mother a teacher."], why:"Manca il verbo: 'is' (è)."},
      {p:"Quale frase è giusta?", a:"They like music.", w:["They music."], why:"Manca il verbo: 'like' (piace)."},
      {p:"Quale frase è giusta?", a:"The dog is in the garden.", w:["The dog in the garden."], why:"Manca il verbo: 'is' (è)."},
      {p:"Quale frase è giusta?", a:"I have a sister.", w:["I a sister."], why:"Manca il verbo: 'have' (ho)."}
    ]},
  tobe:{ emoji:"🪄", title:"Am, is, are", sub:"Il verbo 'to be'",
    q:[
      {p:"I ___ eleven.", a:"am", w:["is","are"], why:"Con 'I' (io) si usa sempre 'am'."},
      {p:"She ___ my sister.", a:"is", w:["am","are"], why:"Con 'she', 'he', 'it' si usa 'is'."},
      {p:"We ___ friends.", a:"are", w:["am","is"], why:"Con 'we', 'you', 'they' si usa 'are'."},
      {p:"The book ___ on the table.", a:"is", w:["am","are"], why:"'The book' (il libro) è una cosa sola: come 'it', si usa 'is'."},
      {p:"My parents ___ at home.", a:"are", w:["am","is"], why:"'My parents' (i miei genitori) sono più di uno: come 'they', si usa 'are'."},
      {p:"You ___ my best friend.", a:"are", w:["am","is"], why:"Con 'you' (tu) si usa sempre 'are'."},
      {p:"My sister ___ ten.", a:"is", w:["am","are"], why:"'My sister' (mia sorella) è una persona sola: come 'she', si usa 'is'."},
      {p:"They ___ at school.", a:"are", w:["am","is"], why:"Con 'they' (loro) si usa 'are'."},
      {p:"It ___ a cat.", a:"is", w:["am","are"], why:"Con 'it' (una cosa o un animale) si usa 'is'."},
      {p:"Marco and I ___ friends.", a:"are", w:["am","is"], why:"'Marco and I' (Marco e io) sono più persone: come 'we' (noi), si usa 'are'."}
    ]}
  }
});
