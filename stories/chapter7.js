(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c7: {
    id: "c7",
    title: "The Lighthouse Dream",
    titleZh: "灯塔之梦",
    emoji: "🔑",
    level: "初中级",
    words: [
      { word: "silver",     phonetic: "/ˈsɪlvər/",     zh: "银色的，银",        example: "The silver key was cool and heavy in her hand." },
      { word: "door",       phonetic: "/dɔːr/",        zh: "门",                example: "A tiny door was hidden behind the old shelf." },
      { word: "diary",      phonetic: "/ˈdaɪəri/",     zh: "日记",              example: "Mr. Clough's diary was full of careful writing." },
      { word: "model",      phonetic: "/ˈmɑːdl/",      zh: "模型",              example: "The room was full of model ships." },
      { word: "lamp",       phonetic: "/læmp/",        zh: "灯，台灯",          example: "A dusty lamp stood on the wooden table." },
      { word: "dream",      phonetic: "/driːm/",       zh: "梦，梦想",          example: "His dream was to build a lighthouse." },
      { word: "plan",       phonetic: "/plæn/",        zh: "计划，图纸",        example: "The big plan on the wall showed a lighthouse." },
      { word: "wind",       phonetic: "/wɪnd/",        zh: "风",                example: "The wind machine made the bell sing at midnight." },
      { word: "shelf",      phonetic: "/ʃelf/",        zh: "书架，架子",        example: "The tiny door was hidden behind an old shelf." },
      { word: "photo",      phonetic: "/ˈfoʊtoʊ/",     zh: "照片",              example: "The photo showed Mr. Clough at the factory." },
      { word: "hide",       phonetic: "/haɪd/",        zh: "藏，躲藏",          example: "Why did someone hide this door behind the shelf?" },
      { word: "room",       phonetic: "/ruːm/",        zh: "房间",              example: "The secret room was full of old things." },
      { word: "invent",     phonetic: "/ɪnˈvent/",     zh: "发明，创造",        example: "Mr. Clough wanted to invent a machine that lights the sea." },
      { word: "staircase",  phonetic: "/ˈsterkeɪs/",   zh: "楼梯",              example: "They climbed the narrow staircase to the top of the tower." },
      { word: "candle",     phonetic: "/ˈkændl/",      zh: "蜡烛",              example: "A candle and a box of matches stood on the shelf." },
      { word: "shadow",     phonetic: "/ˈʃædoʊ/",      zh: "影子，阴影",        example: "The shadow on the wall was only the curtain." },
      { word: "view",       phonetic: "/vjuː/",        zh: "景色，视野",        example: "From the top of the tower, the view was beautiful." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Silver Key",
        titleZh: "银钥匙",
        flow: [
          { type: "text", en: "Mia held the silver key up to the moonlight. Old Mr. Gomez, the school caretaker, smiled. \"That key has waited sixty years,\" he said.", zh: "米娅把银钥匙举到月光下。老校工戈麦斯先生笑了。“这把钥匙等了六十年，”他说。" },
          { type: "fill", before: "The note from the attic said: \"It opens the room of the lighthouse ", after: ".\"", options: ["dream", "dinner", "garden", "ticket"], answer: "dream", zh: "阁楼里的字条写着：“它打开灯塔之梦的房间。”" },
          { type: "text", en: "\"A room of dreams? Where is it?\" Mia asked. Mr. Gomez pointed to the top of the bell tower.", zh: "“一间装满梦的房间？在哪里？”米娅问。戈麦斯先生指向钟楼的顶端。" },
          { type: "fill", before: "The ", after: " key was cool and heavy in her hand.", options: ["silver", "muddy", "golden", "broken"], answer: "silver", zh: "银钥匙在她手里，凉凉的，沉沉的。" },
          { type: "spell", word: "silver", phonetic: "/ˈsɪlvər/", zh: "银色的", hint: "这把钥匙的颜色" },
          { type: "quiz", question: { en: "What did the note say the key opens?", zh: "字条上说这把钥匙打开什么？" }, options: ["The room of the lighthouse dream.", "A box of gold.", "The school door."], answer: 0, explain: "The note said: \"It opens the room of the lighthouse dream.\"" }
        ]
      },
      {
        id: "s2",
        title: "The Tiny Door",
        titleZh: "小门",
        flow: [
          { type: "text", en: "Behind an old shelf, there was a tiny door in the wall. Nobody had seen it for years.", zh: "在一个旧书架后面，墙上有一扇小门。许多年没有人发现过它。" },
          { type: "fill", before: "They climbed the narrow staircase to the ", after: " of the tower.", options: ["top", "bottom", "door", "floor"], answer: "top", zh: "他们沿着狭窄的楼梯爬到钟楼顶端。" },
          { type: "text", en: "Mia put the key into the lock. The door opened with a long, slow sound.", zh: "米娅把钥匙插进锁孔。门缓缓打开，发出悠长的声响。" },
          { type: "fill", before: "\"Why would someone hide a door ", after: " the shelf?\" Mia wondered.", options: ["behind", "under", "near", "above"], answer: "behind", zh: "“为什么有人把这扇门藏在书架后面？”米娅感到奇怪。" },
          { type: "spell", word: "door", phonetic: "/dɔːr/", zh: "门", hint: "藏在书架后面的那扇小门" },
          { type: "quiz", question: { en: "Where was the tiny door?", zh: "那扇小门在哪里？" }, options: ["Behind an old shelf in the wall.", "In the garden.", "Under the floor."], answer: 0, explain: "Behind an old shelf, there was a tiny door in the wall." }
        ]
      },
      {
        id: "s3",
        title: "The Secret Room",
        titleZh: "秘密房间",
        flow: [
          { type: "text", en: "The room was full of old things: model ships, dusty books, and a big model lighthouse with a lamp that did not shine.", zh: "房间里满是旧物：模型船、落灰的书，还有一座大大的灯塔模型，上面的灯已经不亮了。" },
          { type: "fill", before: "A dusty ", after: " stood on a wooden table.", options: ["lamp", "cookie", "bottle", "hat"], answer: "lamp", zh: "木桌上立着一盏落满灰尘的灯。" },
          { type: "text", en: "Suddenly, a shadow moved across the wall. Mia jumped. But it was only the curtains in the wind.", zh: "突然，一个影子在墙上移动。米娅吓了一跳。但那只是风中的窗帘。" },
          { type: "fill", before: "The ", after: " on the wall was only the curtain.", options: ["shadow", "sugar", "mirror", "letter"], answer: "shadow", zh: "墙上的影子只是窗帘。" },
          { type: "spell", word: "model", phonetic: "/ˈmɑːdl/", zh: "模型", hint: "房间里那些小船和灯塔都是……" },
          { type: "quiz", question: { en: "What filled the secret room?", zh: "秘密房间里有什么？" }, options: ["Model ships, books, and a model lighthouse.", "A kitchen and a bed.", "Only empty boxes."], answer: 0, explain: "The room was full of old things: model ships, dusty books, and a big model lighthouse." }
        ]
      },
      {
        id: "s4",
        title: "The Old Diary",
        titleZh: "旧日记",
        flow: [
          { type: "text", en: "On the shelf, Mia found a brown diary. It belonged to Mr. Clough, the old headmaster from sixty years ago.", zh: "在书架上，米娅发现了一本棕色的日记。它属于六十年前的老校长克劳先生。" },
          { type: "fill", before: "The ", after: " was full of small, careful writing.", options: ["diary", "towel", "window", "spoon"], answer: "diary", zh: "日记里满是细小而工整的字迹。" },
          { type: "text", en: "Mia read: \"Today I lit a candle in the empty tower. I dreamed of a lighthouse that guides ships home — and readers to their books.\"", zh: "米娅读道：“今天我在空荡荡的钟楼里点了一支蜡烛。我梦想着一座灯塔，为船只指引回家的路——也为读书人照亮他们的书。”" },
          { type: "fill", before: "A ", after: " and a box of matches stood on the shelf.", options: ["candle", "hammer", "stone", "key"], answer: "candle", zh: "书架上立着一支蜡烛和一盒火柴。" },
          { type: "spell", word: "diary", phonetic: "/ˈdaɪəri/", zh: "日记", hint: "属于克劳先生的棕色本子" },
          { type: "quiz", question: { en: "What did Mr. Clough dream about?", zh: "克劳先生梦想着什么？" }, options: ["Building a lighthouse that guides ships and readers.", "Winning a baking contest.", "Sailing around the world."], answer: 0, explain: "His diary said: \"I dreamed of a lighthouse that guides ships home — and readers to their books.\"" }
        ]
      },
      {
        id: "s5",
        title: "The Big Plan",
        titleZh: "大计划",
        flow: [
          { type: "text", en: "A big paper plan hung on the wall. It showed a lighthouse with a beam of light, and many small drawings around it.", zh: "墙上挂着一张大大的图纸。上面画着一座灯塔，射出一道光芒，四周还有许多小图。" },
          { type: "fill", before: "The ", after: " on the wall showed the lighthouse of his dreams.", options: ["plan", "cake", "song", "hat"], answer: "plan", zh: "墙上的图纸画着他梦想中的灯塔。" },
          { type: "text", en: "At the bottom, Mr. Clough had written: \"The heart of the machine must be made at the factory. Only there can it be built strong enough.\"", zh: "图纸底部，克劳先生写着：“机器的心脏必须在工厂里打造。只有那里才能把它造得足够坚固。”" },
          { type: "text", en: "\"A factory...\" Mia thought. \"The robot story! Leo's robot saw a factory called Clough Machine Factory.\"", zh: "“工厂……”米娅想，“机器人故事！利奥的机器人见过一家叫克劳机器厂的工厂。”" },
          { type: "fill", before: "\"Maybe the heart is in a secret ", after: " in the factory,\" Mia said. \"We should call Leo!\"", options: ["room", "wall", "hat", "key"], answer: "room", zh: "“也许那颗心脏就在工厂的一个秘密房间里，”米娅说，“我们应该给利奥打电话！”" },
          { type: "spell", word: "plan", phonetic: "/plæn/", zh: "计划，图纸", hint: "墙上挂着的那张大图纸" },
          { type: "quiz", question: { en: "What did the plan show?", zh: "图纸上画着什么？" }, options: ["A lighthouse with a beam of light.", "A school with a bell.", "A ship on the ocean."], answer: 0, explain: "The plan showed a lighthouse with a beam of light, and many small drawings around it." }
        ]
      },
      {
        id: "s6",
        title: "The Old Photo",
        titleZh: "老照片",
        flow: [
          { type: "text", en: "In the diary, Mia found a photo. It showed young Mr. Clough standing with workers in front of a big factory.", zh: "在日记里，米娅发现了一张照片。照片上，年轻的克劳先生和工人们站在一座大工厂前面。" },
          { type: "fill", before: "The ", after: " showed Mr. Clough at the factory, smiling.", options: ["photo", "river", "door", "lamp"], answer: "photo", zh: "照片上，克劳先生在工厂前微笑着。" },
          { type: "text", en: "The sign above the factory said: \"Clough Machine Factory\". Mia's heart beat faster.", zh: "工厂上方的招牌写着：“克劳机器厂”。米娅的心跳加快了。" },
          { type: "fill", before: "\"This is the factory from Leo's story!\" she said. \"And the factory is closing ", after: " week.\"", options: ["next", "last", "first", "every"], answer: "next", zh: "“这就是利奥故事里的那家工厂！”她说，“而且工厂下周就要关门了。”" },
          { type: "spell", word: "photo", phonetic: "/ˈfoʊtoʊ/", zh: "照片", hint: "日记里夹着的那张" },
          { type: "quiz", question: { en: "Who was in the photo?", zh: "照片里是谁？" }, options: ["Young Mr. Clough with factory workers.", "Mia's grandfather.", "The school cook."], answer: 0, explain: "The photo showed young Mr. Clough standing with workers in front of the factory." }
        ]
      },
      {
        id: "s7",
        title: "The Wind Machine",
        titleZh: "风之机关",
        flow: [
          { type: "text", en: "The last pages of the diary explained everything. The bell machine — the \"wind machine\" — was only the first step.", zh: "日记的最后几页解释了一切。钟的机关——“风之机关”——只是第一步。" },
          { type: "fill", before: "The ", after: " machine made the bell sing for readers at midnight.", options: ["wind", "water", "fire", "rain"], answer: "wind", zh: "风之机关让钟在午夜为读书人歌唱。" },
          { type: "text", en: "\"The real dream was always the lighthouse,\" Mr. Gomez said softly. \"The bell was his way to practice.\"", zh: "“真正的梦想一直是灯塔，”戈麦斯先生轻声说，“钟是他练习的方式。”" },
          { type: "fill", before: "\"Mr. Clough wanted to invent a ", after: " that would light the whole sea,\" Mia read.", options: ["machine", "garden", "cookie", "ticket"], answer: "machine", zh: "“克劳先生想发明一台能照亮整片大海的机器，”米娅念道。" },
          { type: "spell", word: "wind", phonetic: "/wɪnd/", zh: "风", hint: "让钟在午夜歌唱的机关" },
          { type: "quiz", question: { en: "What was the real dream behind the bell machine?", zh: "钟的机关背后真正的梦想是什么？" }, options: ["The lighthouse.", "A new school.", "A bakery."], answer: 0, explain: "\"The real dream was always the lighthouse,\" Mr. Gomez said." }
        ]
      },
      {
        id: "s8",
        title: "The Letter",
        titleZh: "信",
        flow: [
          { type: "text", en: "At the bottom of the diary box, there was a letter addressed to the factory. Mia opened it carefully.", zh: "在装日记的盒子底部，有一封写给工厂的信。米娅小心地打开它。" },
          { type: "fill", before: "The letter said: \"The heart will find its tower. Keep it safe until the children come.\" Then Mia walked to the window. The view from the top of the ", after: " was beautiful — she could see the whole town.", options: ["tower", "kitchen", "pillow", "shoe"], answer: "tower", zh: "信上说：“机器的心脏会找到它的塔。保管好它，直到孩子们到来。”然后米娅走到窗边。从塔顶望去，景色美极了——她能看到整座小镇。" },
          { type: "text", en: "Mia looked out over the town. \"We need the heart from the factory,\" she said. \"And Leo is the one who can find it.\"", zh: "米娅眺望着小镇。“我们需要工厂里的那颗心脏，”她说，“而能找到它的，是利奥。”" },
          { type: "choice", speaker: "Mia", speakerZh: "米娅", prompt: { en: "\"What should we do first?\" Mia asked Mr. Gomez.", zh: "“我们第一步该做什么？”米娅问戈麦斯先生。" }, options: [
            { text: "Call Leo and tell him about the factory.", zh: "给利奥打电话，告诉他工厂的事。" },
            { text: "Take the letter to the library.", zh: "把信送到图书馆去。" },
            { text: "Ask the school for help.", zh: "向学校求助。" }
          ], branches: [
            [ { type: "text", en: "Leo's voice was full of surprise. \"Clough Machine Factory? Oliver saw it in his memory!\"", zh: "利奥的声音里满是惊讶。“克劳机器厂？奥利弗在记忆里见过它！”" } ],
            [ { type: "text", en: "The librarian wrote down the story. \"This belongs in the town museum,\" she said.", zh: "图书管理员记下了这个故事。“这应该放进镇博物馆，”她说。" } ],
            [ { type: "text", en: "The new headmaster listened carefully. \"The factory closes on Friday. You have four days.\"", zh: "新任校长听得很仔细。“工厂周五关门。你们还有四天。”" } ]
          ] },
          { type: "spell", word: "dream", phonetic: "/driːm/", zh: "梦，梦想", hint: "钥匙打开的房间里藏着谁的梦想" },
          { type: "quiz", question: { en: "What must Mia and Leo do next?", zh: "米娅和利奥接下来必须做什么？" }, options: ["Find the machine heart at the factory.", "Bake cookies for the town.", "Clean the bell tower."], answer: 0, explain: "The letter said the heart must be kept safe until the children come — and the heart is at the factory." },
          { type: "text", en: "Far away, at the Clough Machine Factory, a crane stood still above the silent machines. A brass heart was waiting inside, in the dark.", zh: "在很远的地方，克劳机器厂里，一架起重机静静悬在无声的机器上方。一颗黄铜心脏正在黑暗中等待着。" }
        ]
      }
    ]
  }
  });
})();
