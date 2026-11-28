const lessonTitle = "Lesson 34";
const currentVideoId = "_ZufzbEnHD0";

const timeRanges = [
  { start: 10, end: 42 }, //0
  { start: 42, end: 72 }, //1
  { start: 143 , end: 185 }, //Conversation in Trio 1
  { start: 185 , end: 231 }, //Conversation in Trio 2
  { start: 231, end: 362 }, //Conversation in Trio 3
  { start: 362, end: 413 }, ///Conversation in Trio 1
  { start: 413, end: 535 }, ///Conversation in Trio 2
  { start: 535, end: 589 },  //Conversation in Trio 3
  { start: 589, end: 708 },  //Practice
  { start: 708, end: 760 },  //Questions in Trio
  { start: 760, end: 866 },  //Questions in Trio
  { start: 866, end: 913 },  //Questions in Trio
  { start: 913, end: 1123 },  //Questions in Trio
  { start: 1123, end: 1222 },  //Questions in Trio
  { start: 1222, end: 1269 }
];

const lessonCards = [
{
  "title": "Speak Right Now",
  "type": "speak",
  "columns": [
    [
    ]  
  ]
},
{
  "title": "Make your own Senteces",
  "columns": [
  ]
},
{
  "title": "Conversation in Trio",
  "type": "conversation",
  "columns": [
    [
      ["Does he need to study English?", ""],
      ["Do you need to study English?", ""],
      ["Yes, I do. I need to study English.", ""],
      ["Yes, he does. He  needs to study English.", ""],

      ["", " "],

      ["Doesn't she play the guitar?", ""],
      ["Don't you play the guitar?", ""],
      ["No, I don't. I don't play the guitar.", ""],
      ["No, she doesn't. She doesn't play the guitar.", ""],

      ["", " "],

      ["What does he eat in the morning?", ""],
      ["What do you eat in the morning?", ""],
      ["I eat fruit and toast in the morning.", ""],
      ["He eats fruit and toast in the morning.", ""]
    ]
  ]
},
{
  "title": "Conversation",
  "type": "conversation",
  "columns": [

  ]
},
{
   title: "Practice - 1",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Passe para o Negativo - 6",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Practice - 11",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Passe para o Afirmativo - 16",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Practice - 31",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Passe para o Interrogativo - 26",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Practice - 21",
    columns: [
      [ 
      ]
    ]
},
{
   title: "Responda as Perguntas - 36",
    columns: [
      [ 
      ]
    ]
},
{
  "title": "Questions in Trio",
  "columns": [
    [
      ["Does he like to study English?", ""],
      ["Does she like to drink juice in the morning?", ""],
      ["Does he speak French?", ""],
      ["Where does she eat on Sundays?", ""],
      ["Doesn't he like to play soccer?", ""],
      ["Does she like hot chocolate?", ""],
      ["When does he need to study English?", ""],
      ["Doesn't she like to go to the movies on Saturdays?", ""],
      ["Where does he like to go on weekends?", ""],
      ["Does she like to eat meat or fish?", ""]
    ]
  ]
},
{
  "title": "Responda",
  "columns": [
    [
      
    ]
  ]
},

{
  "title": "Listening - Change into negative",
  "type": "listening",
  "segments": [
    {
      "start": 1236,
      "end": 1240
    },
    {
       "start": 1240,
      "end": 1247
    },
    {
       "start": 1247,
      "end": 1252
    },
    {
       "start": 1252,
      "end": 1261
    },
    {
       "start": 1261,
      "end": 1269
    }
  ]
}

  
];





function loadLessonContent() {
  document.getElementById("lessonTitle").textContent = lessonTitle;
  const stack = document.querySelector(".card-stack");
  stack.innerHTML = "";

  lessonCards.forEach((card, index) => {
    const div = document.createElement("div");
    div.className = "card";
    if (index === 0) div.classList.add("active");

    // Título
    if (card.title) {
      const h2 = document.createElement("h2");
      h2.className = "section-title";
      h2.textContent = card.title;
      div.appendChild(h2);
    }

    // Se for card de Listening
    if (card.type === "listening" && Array.isArray(card.segments)) {
      const row = document.createElement("div");
      row.className = "listening-row";

      card.segments.forEach((segment) => {
        const cardDiv = document.createElement("div");
        cardDiv.className = "listening-card";

        const playBtn = document.createElement("button");
        playBtn.textContent = "▶️ Ouvir";
        playBtn.onclick = () => playSegment(segment.start, segment.end);

        const toggleBtn = document.createElement("button");
        toggleBtn.textContent = "👁️ Exibir";
        toggleBtn.onclick = function () {
          toggleText(this);
        };

        const span = document.createElement("span");
        span.className = "hidden-text";
        span.textContent = segment.text;

        cardDiv.appendChild(playBtn);
        cardDiv.appendChild(toggleBtn);
        cardDiv.appendChild(span);
        row.appendChild(cardDiv);
      });

      div.appendChild(row);
      stack.appendChild(div);
      return; // evita processar abaixo
    }

    // Cards normais
    const grid = document.createElement("div");
    grid.className = "grid2";

    card.columns.forEach(colData => {
      const col = document.createElement("div");
      col.className = "vocab-col";

      colData.forEach(([en, pt]) => {
        const p = document.createElement("p");
        p.innerHTML = `<span class="text-blue">${en}</span><br><span class="text-white">${pt}</span>`;
        col.appendChild(p);
      });

      grid.appendChild(col);
    });

    div.appendChild(grid);
    stack.appendChild(div);
  });
}

// 🔸 ESSENCIAL PARA FUNCIONAR:
window.onload = () => {
  loadLessonContent();
};

function toggleText(button) {
  const card = button.closest(".listening-card");
  const isNowVisible = card.classList.toggle("show-text");
  button.textContent = isNowVisible ? "🙈 Ocultar" : "👁️ Exibir";
}
