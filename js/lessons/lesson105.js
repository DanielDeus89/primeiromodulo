const lessonTitle = "Lesson 105";
const currentVideoId = "Gf95eK4b0K4";

const timeRanges = [
  { start: 0, end: 31 }, //Verbs
  { start: 31 + 5, end: 88 }, //Vocabulary
  { start: 88 + 5, end: 125 }, //Expressions
  { start: 125 + 5, end: 163 }, //Grammar
  { start: 163, end: 177 }, //Frases 1
  { start: 177, end: 234 }, //Frases 1
  { start: 234, end: 286 }, //Fr2
  { start: 286, end: 336 }, //Fr2
  { start: 336, end: 377 }, //Fr3
  { start: 377, end: 621 }, //Fr3
  { start: 621 + 10 , end: 937 }, //Verbs
  { start: 937 + 10, end: 1052 }, //vac
  { start: 1052 + 10, end: 1094 }, //exp
  { start: 1094, end: 1293  }
];

const lessonCards = [

{
  "title": "Verbs",
  "columns": [
    [
      ["to cost, cost", "custar"],
      ["to trust, trusted", "confiar"]
    ],
    [
      ["to cough, coughed", "tossir"],
      ["to sneeze, sneezed", "espirrar"]
    ]
  ]
},

{
  "title": "Vocabulary",
  "columns": [
    [
      ["medicine", "remédio"],
      ["type", "tipo"],
      ["personal", "pessoal"],
      ["trustworthy", "fiel, confiável"]
    ],
    [
      ["certain", "certo"],
      ["available", "disponível"],
      ["supply", "suprimento"],
      ["dust", "poeira"]
    ],
    [
      ["dusty", "empoeirado"],
      ["proper", "apropriado"],
      ["properly", "adequadamente"],
      ["vacant", "vago"]
    ],
    [
      ["vacancy", "vaga"],
      ["cough", "tosse"],
      ["mirror", "espelho"]
    ]
  ]
},

{
  "title": "Expressions",
  "columns": [
    [
      ["long distance call", "chamada de longa distância"],
      ["collect call", "chamada a cobrar"],
      ["single room", "quarto simples"],
      ["double room", "quarto duplo"]
    ],
    [
      ["junk mail", "lixo eletrônico"],
      ["check in", "fazer check-in"],
      ["check out", "fazer check-out"],
      ["therefore", "portanto"]
    ]
  ]
},

{
  "title": "Grammar",
  "columns": [
    [
      ["I looked at myself in the mirror.", "Eu me olhei no espelho."],
      ["Did you cut yourself?", "Você se cortou?"],
      ["She dressed herself in five minutes.", "Ela se vestiu em cinco minutos."]
    ],
    [
      ["He talks to himself.", "Ele fala consigo mesmo."],
      ["We invited ourselves.", "Nós nos convidamos."],
      ["They protected themselves.", "Eles se protegeram."]
    ]
  ]
},
{
  "title": "Grammar",
  "columns": [
    [
      ["How long does it take you to arrive there?", "Quanto tempo você leva para chegar lá?"],
      ["It took him an hour to get here.", "Levou uma hora para ele chegar aqui."]
    ]
  ]
},

{
  "title": "Input 105",
  "columns": [
    [
      ["It cost her a lot.", "Isso custou muito a ela."],
      ["I didn't know it cost so much.", "Eu não sabia que custava tanto."],
      ["How much did it cost?", "Quanto custou?"],
      ["It cost a thousand dollars.", "Custou mil dólares."]
    ],
    [
      ["She's coughing a lot.", "Ela está tossindo muito."],
      ["I'm not coughing anymore.", "Eu não estou mais tossindo."],
      ["He didn't take his cough medicine.", "Ele não tomou seu remédio para tosse."],
      ["She coughs in dusty places.", "Ela tosse em lugares empoeirados."]
    ]
  ]
},

{
  "title": "Input 105",
  "columns": [
    [
      ["He trusted us to do it.", "Ele confiou em nós para fazer isso."],
      ["Do you trust him?", "Você confia nele?"],
      ["Should we trust her?", "Deveríamos confiar nela?"],
      ["We don't trust them.", "Nós não confiamos neles."]
    ],
    [
      ["It made me sneeze.", "Isso me fez espirrar."],
      ["Flowers make her sneeze.", "As flores a fazem espirrar."],
      ["He sneezed all night long.", "Ele espirrou a noite toda."],
      ["Why are you sneezing so much?", "Por que você está espirrando tanto?"]
    ]
  ]
},

{
  "title": "Input 105",
  "columns": [
    [
      ["Junk mail bothers me.", "O lixo eletrônico me incomoda."],
      ["Would you like a single room?", "Você gostaria de um quarto simples?"],
      ["What time must we check out?", "A que horas devemos fazer o check-out?"],
      ["Can I make a collect call?", "Posso fazer uma ligação a cobrar?"]
    ],
    [
      ["How long does it take to get there?", "Quanto tempo leva para chegar lá?"],
      ["How long will it take us to do it?", "Quanto tempo levaremos para fazer isso?"],
      ["It took us two hours to finish it.", "Levamos duas horas para terminar isso."],
      ["It wouldn't take a lot of time.", "Não levaria muito tempo."]
    ]
  ]
},

{
  "title": "Input 105",
  "columns": [
    [
      ["Are they going by themselves?", "Eles estão indo sozinhos?"],
      ["She shouldn't be by herself now.", "Ela não deveria estar sozinha agora."],
      ["He wants to be by himself now.", "Ele quer ficar sozinho agora."]
    ],
    [
      ["He must learn it by himself.", "Ele deve aprender isso sozinho."],
      ["We could go by ourselves.", "Nós poderíamos ir sozinhos."],
      ["She'll have to do it herself.", "Ela terá que fazer isso sozinha."]
    ]
  ]
},
{
  "title": "Verbs",
  "columns": [
    [
      ["to cost, cost", "custar"],
      ["to trust, trusted", "confiar"]
    ],
    [
      ["to cough, coughed", "tossir"],
      ["to sneeze, sneezed", "espirrar"]
    ]
  ]
},

{
  "title": "Vocabulary",
  "columns": [
    [
      ["medicine", "remédio"],
      ["type", "tipo"],
      ["personal", "pessoal"],
      ["trustworthy", "fiel, confiável"]
    ],
    [
      ["certain", "certo"],
      ["available", "disponível"],
      ["supply", "suprimento"],
      ["dust", "poeira"]
    ],
    [
      ["dusty", "empoeirado"],
      ["proper", "apropriado"],
      ["properly", "adequadamente"],
      ["vacant", "vago"]
    ],
    [
      ["vacancy", "vaga"],
      ["cough", "tosse"],
      ["mirror", "espelho"]
    ]
  ]
},

{
  "title": "Expressions",
  "columns": [
    [
      ["long distance call", "chamada de longa distância"],
      ["collect call", "chamada a cobrar"],
      ["single room", "quarto simples"],
      ["double room", "quarto duplo"]
    ],
    [
      ["junk mail", "lixo eletrônico"],
      ["check in", "fazer check-in"],
      ["check out", "fazer check-out"],
      ["therefore", "portanto"]
    ]
  ]
},

{
  "title": "Grammar",
  "columns": [
    [
      ["I looked at myself in the mirror.", "Eu me olhei no espelho."],
      ["Did you cut yourself?", "Você se cortou?"],
      ["She dressed herself in five minutes.", "Ela se vestiu em cinco minutos."]
    ],
    [
      ["He talks to himself.", "Ele fala consigo mesmo."],
      ["We invited ourselves.", "Nós nos convidamos."],
      ["They protected themselves.", "Eles se protegeram."]
    ]
  ]
},
{
  "title": "Grammar",
  "columns": [
    [
      ["How long does it take you to arrive there?", "Quanto tempo você leva para chegar lá?"],
      ["It took him an hour to get here.", "Levou uma hora para ele chegar aqui."]
    ]
  ]
},

];
