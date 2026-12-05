const lessonTitle = "Lesson 35";
const currentVideoId = "Tu6tAwgFZlY";

const timeRanges = [
  { start: 10, end: 166 },
  { start: 166 + 10, end: 415 },
  { start: 415 + 10, end: 659 },
  { start: 659 + 10, end: 937 },
  { start: 937 + 10, end: 1093 },
  { start: 1093 + 10, end: 1286 },
  { start: 1286 + 10, end: 1526 },
  { start: 1526 + 10, end: 2262 },
  { start: 2262 + 10, end: 2519 },
  { start: 2519 + 10, end: 2584 },
  { start: 2584 , end: 2688 },
  { start: 2688 , end: 2738 },
  { start: 3133 , end: 3431 },
  { start: 3431 , end: 3476 }
];

const lessonCards = [

{
  "title": "Input 35",
  "columns": [
    [
      ["I have.", "Eu tenho."],
      ["I understand.", "Eu entendo."],
      ["I buy.", "Eu compro."],
      ["I sell.", "Eu vendo."]
    ],
    [
      ["She has.", "Ela tem."],
      ["She understands.", "Ela entende."],
      ["She buys.", "Ela compra."],
      ["She sells.", "Ela vende."]
    ]
  ]
},
{
  "title": "Input 35",
  "columns": [
    [
      ["I have a big house.", "Eu tenho uma casa grande."],
      ["I don't have an old car.", "Eu não tenho um carro velho."],
      ["Do you have time now?", "Você tem tempo agora?"],
      ["Don't you have cash?", "Você não tem dinheiro?"]
    ],
    [
      ["He understands Spanish.", "Ele entende espanhol."],
      ["He doesn't understand you.", "Ele não entende você."],
      ["Does he understand Italian?", "Ele entende italiano?"],
      ["Doesn't she understand Japanese?", "Ela não entende japonês?"]
    ]
  ]
},
{
  "title": "Input 35",
  "columns": [
    [
      ["I have to go now.", "Eu tenho que ir agora."],
      ["I don't have to work tomorrow.", "Eu não tenho que trabalhar amanhã."],
      ["Do you want to sell your car?", "Você quer vender seu carro?"],
      ["Don't you want to study German?", "Você não quer estudar alemão?"]
    ],
    [
      ["She needs to understand English.", "Ela precisa entender inglês."],
      ["She doesn't have the password.", "Ela não tem a senha."],
      ["Does she have enough credit?", "Ela tem crédito suficiente?"],
      ["Doesn't she need to go now?", "Ela não precisa ir agora?"]
    ]
  ]
},
{
  "title": "Input 35",
  "columns": [
    [
      ["How many siblings do you have?", "Quantos irmãos você tem?"],
      ["I have two brothers and one sister.", "Eu tenho dois irmãos e uma irmã."],
      ["How many CDs does he have at home?", "Quantos CDs ele tem em casa?"],
      ["He has about thirty CDs.", "Ele tem aproximadamente trinta CDs."]
    ],
    [
      ["How many dollars does she need?", "De quantos dólares ela precisa?"],
      ["She only needs fifty dollars.", "Ela só precisa de cinquenta dólares."],
      ["How many books do you have?", "Quantos livros você tem?"],
      ["I have about thirty books.", "Eu tenho aproximadamente 30 livros."]
    ]
  ]
},
{
  "title": "Input 35",
  "columns": [
    [
      ["How much money does he have?", "Quanto dinheiro ele tem?"],
      ["He doesn't have much money.", "Ele não tem muito dinheiro."]
    ],
    [
      ["How much water does she drink every day?", "Quanta água ela bebe todos os dias?"],
      ["She drinks eight glasses of water every day.", "Ela bebe oito copos de água todos os dias."]
    ]
  ]
},
{
  "title": "Input 35",
  "columns": [
    [
      ["I have an apple a day.", "Eu como uma maçã por dia."],
      ["She has chicken for lunch.", "Ela come frango no almoço."],
      ["He doesn't have cereal for breakfast.", "Ele não come cereal no café da manhã."]
    ],
    [
      ["I have a cup of tea after lunch.", "Eu bebo uma xícara de chá depois do almoço."],
      ["She has a glass of juice every morning.", "Ela bebe um copo de suco toda manhã."],
      ["He doesn't have soup for supper.", "Ele não toma sopa na ceia."]
    ]
  ]
},
{
  "title": "Verbs",
  "columns": [
    [
      ["to have", "ter"],
      ["to understand", "entender"]
    ],
    [
      ["to buy", "comprar"],
      ["to sell", "vender"]
    ]
  ]
},
{
  "title": "Vocabulary",
  "columns": [
    [
      ["this", "este, esta, esse, essa, isto, isso"],
      ["that", "aquele, aquela, aquilo"],
      ["these", "estes, estas, esses, essas"],
      ["those", "aqueles, aquelas"],
      ["book", "livro"],
      ["bank", "banco"],
      ["work", "trabalho"],
      ["time", "tempo"],
      ["car", "carro"]
    ],
    [
      ["big", "grande"],
      ["small", "pequeno"],
      ["large", "grande"],
      ["little", "pequeno"],
      ["new", "novo"],
      ["old", "velho"],
      ["money", "dinheiro"],
      ["cash", "dinheiro"],
      ["dollar", "dólar"]
    ],
    [
      ["change", "troco"],
      ["credit", "crédito"],
      ["coupon", "cupom"],
      ["some", "algum"],
      ["much", "muito"],
      ["many", "muitos"],
      ["enough", "suficiente"],
      ["husband", "marido"],
      ["wife", "esposa"]
    ],
    [
      ["family", "família"],
      ["soup", "sopa"],
      ["for", "para, por"],
      ["brunch", "brunch"],
      ["lunch", "almoço"],
      ["dinner", "jantar"],
      ["supper", "ceia"],
      ["USA", "EUA"],
      ["computer", "computador"]
    ]
  ]
},

{
  "title": "Expressions",
  "columns": [
    [
      ["for breakfast", "no café da manhã"],
      ["for brunch", "no brunch"],
      ["for lunch", "no almoço"]
    ],
    [
      ["for dinner", "no jantar"],
      ["how much", "quanto"],
      ["how many", "quantos"]
    ],
    [
      ["about", "aproximadamente, mais ou menos, sobre"],
      ["password", "senha"]
    ],
    [
      ["bucks", "dólares"],
      ["money order", "ordem de pagamento"]
    ]
  ]
},

{
  "title": "Grammar",
  "columns": [
    [
      ["He has a car.", "Ele tem um carro."],
      ["He wants to buy a book for you.", "Ele quer comprar um livro para você."],
      ["How much money does he need?", "Quanto dinheiro ele precisa?"],
      ["I want to go to the USA (States).", "Eu quero ir aos Estados Unidos."]
    ],
    [
      ["She has to study.", "Ela tem que estudar."],
      ["She wants to sell a car to my sister.", "Ela quer vender um carro à minha irmã."],
      ["How many siblings does she have?", "Quantos irmãos e irmãs ela tem?"]
    ]
  ]
},
{
  "title": "Grammar - Numbers",
  "columns": [
    [
      ["0 - zero", "zero"],
      ["1 - one", "um"],
      ["2 - two", "dois"],
      ["3 - three", "três"],
      ["4 - four", "quatro"],
      ["5 - five", "cinco"],
      ["6 - six", "seis"],
      ["7 - seven", "sete"],
      ["8 - eight", "oito"],
      ["9 - nine", "nove"]
    ],
    [
      ["10 - ten", "dez"],
      ["11 - eleven", "onze"],
      ["12 - twelve", "doze"],
      ["13 - thirteen", "treze"],
      ["14 - fourteen", "quatorze"],
      ["15 - fifteen", "quinze"],
      ["16 - sixteen", "dezesseis"],
      ["17 - seventeen", "dezessete"],
      ["18 - eighteen", "dezoito"],
      ["19 - nineteen", "dezenove"]
    ],
    [
      ["20 - twenty", "vinte"],
      ["21 - twenty-one", "vinte e um"],
      ["22 - twenty-two", "vinte e dois"],
      ["30 - thirty", "trinta"],
      ["40 - forty", "quarenta"],
      ["50 - fifty", "cinquenta"],
      ["60 - sixty", "sessenta"],
      ["70 - seventy", "setenta"],
      ["80 - eighty", "oitenta"],
      ["90 - ninety", "noventa"]
    ],
    [
      ["100 - one hundred", "cem"],
      ["200 - two hundred", "duzentos"],
      ["1,000 - one thousand", "mil"],
      ["2,000 - two thousand", "dois mil"],
      ["10,000 - ten thousand", "dez mil"],
      ["", ""],
      ["1820 - eighteen twenty", "1820"],
      ["1987 - nineteen eighty-seven", "1987"]
    ]
  ]
},
{
  "title": "Grammar",
  "columns": [
    [
      ["He has a car.", "Ele tem um carro."],
      ["He wants to buy a book for you.", "Ele quer comprar um livro para você."],
      ["How much money does he need?", "Quanto dinheiro ele precisa?"],
      ["I want to go to the USA (States).", "Eu quero ir aos Estados Unidos."]
    ],
    [
      ["She has to study.", "Ela tem que estudar."],
      ["She wants to sell a car to my sister.", "Ela quer vender um carro à minha irmã."],
      ["How many siblings does she have?", "Quantos irmãos e irmãs ela tem?"]
    ]
  ]
},
{
  "title": "Practice",
  "columns": [
    [
     
    ]
  ]
},


  {
    title: "Listening",
    type: "listening: Answer de question",
    segments: [
      { text: "", start: 3447, end: 3450 },
      { text: "", start: 3450, end: 3455 },
      { text: "", start: 3455, end: 3461 },
      { text: "", start: 3461, end: 3469 },
      { text: "", start: 3469, end: 3476 }
    ]
  }  
];