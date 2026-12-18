(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c6: {
    id: "c6",
    title: "The River Map",
    titleZh: "河畔寻宝",
    emoji: "🗺️",
    level: "初中级",
    words: [
      { word: "river",     phonetic: "/ˈrɪvər/",      zh: "河，河流",          example: "A small river runs behind our house." },
      { word: "bridge",    phonetic: "/brɪdʒ/",       zh: "桥",                example: "The old wooden bridge crosses the river." },
      { word: "map",       phonetic: "/mæp/",         zh: "地图",              example: "The map showed a river, a bridge, and an X." },
      { word: "dig",       phonetic: "/dɪɡ/",         zh: "挖，挖掘",          example: "Why did someone dig this tunnel?" },
      { word: "hole",      phonetic: "/hoʊl/",        zh: "洞，坑",            example: "There was a big hole in the old wall." },
      { word: "chest",     phonetic: "/tʃest/",       zh: "箱子，胸",          example: "The wooden chest was locked with a small lock." },
      { word: "key",       phonetic: "/kiː/",         zh: "钥匙",              example: "The tiny key opened the treasure chest." },
      { word: "muddy",     phonetic: "/ˈmʌdi/",       zh: "泥泞的",            example: "The path was muddy after the rain." },
      { word: "tunnel",    phonetic: "/ˈtʌnl/",       zh: "隧道，地道",        example: "The dark tunnel went under the mill." },
      { word: "stone",     phonetic: "/stoʊn/",       zh: "石头",              example: "The tunnel walls were made of cold stone." },
      { word: "mill",      phonetic: "/mɪl/",         zh: "磨坊，磨粉厂",      example: "The old water mill stood by the river." },
      { word: "water",     phonetic: "/ˈwɔːtər/",     zh: "水",                example: "Water dripped from the stones above." },
      { word: "treasure",  phonetic: "/ˈtreʒər/",     zh: "宝藏，珍宝",        example: "The real treasure was not gold — it was a promise." },
      { word: "climb",     phonetic: "/klaɪm/",       zh: "爬，攀登",          example: "We can climb the hill and look down at the mill." },
      { word: "search",    phonetic: "/sɜːrtʃ/",      zh: "搜寻，寻找",        example: "Let us search every corner of the town." },
      { word: "gate",      phonetic: "/ɡeɪt/",        zh: "门，大门，闸门",    example: "Ben found a wooden gate in the floor." },
      { word: "cellar",    phonetic: "/ˈselər/",      zh: "地窖，地下室",      example: "The cellar under the mill was cold and dark." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Burnt Corner",
        titleZh: "烧焦的角落",
        flow: [
          { type: "text", en: "The map on the back of Grandma's recipe paper showed a river, a bridge, and an X. \"She left us a treasure map!\" Amy said.", zh: "奶奶配方纸背面的地图上画着一条河、一座桥和一个叉号。“她给我们留了一张藏宝图！”艾米说。" },
          { type: "fill", before: "The ", after: " on the map ran through the town, and an old bridge crossed it.", options: ["river", "garden", "kitchen", "mountain"], answer: "river", zh: "地图上的河穿过小镇，一座老桥横跨其上。" },
          { type: "text", en: "Ben turned the paper in his hands. \"The X is near the old water mill. But how do we start?\"", zh: "本把纸在手里翻来转去。“叉号在老水磨坊附近。但我们从哪开始？”" },
          { type: "fill", before: "Amy smiled. \"We ", after: " every corner of the town until we find it!\"", options: ["search", "sleep", "cook", "paint"], answer: "search", zh: "艾米笑了。“我们把小镇的每个角落都找一遍，直到找到它！”" },
          { type: "spell", word: "map", phonetic: "/mæp/", zh: "地图", hint: "奶奶留在配方纸背面的东西" },
          { type: "quiz", question: { en: "What did Grandma leave on the back of the recipe paper?", zh: "奶奶在配方纸背面留了什么？" }, options: ["A treasure map with a river, a bridge, and an X.", "A shopping list.", "A new recipe for bread."], answer: 0, explain: "Amy said: \"She left us a treasure map!\" — it showed a river, a bridge, and an X." }
        ]
      },
      {
        id: "s2",
        title: "The Tiny Key",
        titleZh: "小钥匙",
        flow: [
          { type: "text", en: "First, they went to the old library. Amy remembered the trophy that glowed in the dark.", zh: "首先，他们去了旧图书馆。艾米记得那座在黑暗中发光的奖杯。" },
          { type: "fill", before: "Under the trophy's base, they found a tiny ", after: ".", options: ["key", "bell", "coin", "feather"], answer: "key", zh: "在奖杯底座下面，他们发现了一把小小的钥匙。" },
          { type: "text", en: "\"What does this key open?\" Ben asked. \"Maybe it opens the treasure chest.\"", zh: "“这把钥匙开什么？”本问，“也许它开的就是藏宝箱。”" },
          { type: "choice", speaker: "Amy", speakerZh: "艾米", prompt: { en: "\"The map points to the mill,\" Amy said. \"Should we look for the chest first, or follow the map?\"", zh: "“地图指向磨坊，”艾米说，“我们是先找箱子，还是先顺着地图走？”" }, options: [
            { text: "Follow the map to the mill first.", zh: "先顺着地图去磨坊。" },
            { text: "Search the library for more clues.", zh: "先在图书馆里找更多线索。" },
            { text: "Ask the librarian about the trophy.", zh: "向图书管理员打听奖杯的事。" }
          ], branches: [
            [ { type: "text", en: "\"Good idea,\" Ben nodded. \"The map is the clue, and the key is the answer.\"", zh: "“好主意，”本点点头，“地图是线索，钥匙是答案。”" } ],
            [ { type: "text", en: "\"Maybe Grandma hid something here too,\" Ben said. They looked between the shelves, but found nothing.", zh: "“也许奶奶也在这里藏了东西，”本说。他们在书架之间找了一圈，什么也没发现。" } ],
            [ { type: "text", en: "The librarian smiled. \"That trophy is fifty years old. Nobody knows who put it there.\"", zh: "图书管理员笑了。“那座奖杯有五十年历史了。没人知道是谁放上去的。”" } ]
          ] },
          { type: "fill", before: "They put the key in their pocket and followed the ", after: " out of town.", options: ["map", "rain", "music", "noise"], answer: "map", zh: "他们把钥匙放进口袋，顺着地图走出了小镇。" },
          { type: "spell", word: "key", phonetic: "/kiː/", zh: "钥匙", hint: "奖杯底座下找到的东西" },
          { type: "quiz", question: { en: "What did they find under the trophy?", zh: "他们在奖杯下面找到了什么？" }, options: ["A tiny key.", "A silver coin.", "An old map."], answer: 0, explain: "Under the trophy's base, they found a tiny key." }
        ]
      },
      {
        id: "s3",
        title: "The Muddy Path",
        titleZh: "泥泞的小路",
        flow: [
          { type: "text", en: "The path to the river was muddy after the rain. They crossed the old wooden bridge carefully.", zh: "雨后，通往河边的小路泥泞不堪。他们小心地走过那座老木桥。" },
          { type: "fill", before: "They crossed the old ", after: " one by one, holding hands.", options: ["bridge", "wall", "roof", "fence"], answer: "bridge", zh: "他们手拉手，一个接一个地走过那座老桥。" },
          { type: "text", en: "On the other side, the mill stood by the water, quiet and gray. Its big wheel did not turn anymore.", zh: "在河对岸，磨坊静静地立在水中，灰扑扑的。它的大轮子再也不转了。" },
          { type: "fill", before: "\"The X is close,\" Amy said. \"We can climb ", after: " and look down at the mill.\"", options: ["up", "down", "in", "out"], answer: "up", zh: "“叉号就在附近，”艾米说，“我们可以爬上去，从上面看磨坊。”" },
          { type: "sort", pieces: ["The old mill", "stood by", "the quiet water"], zh: "老磨坊静静地立在安静的水边。" },
          { type: "spell", word: "muddy", phonetic: "/ˈmʌdi/", zh: "泥泞的", hint: "雨后小路的样子" },
          { type: "quiz", question: { en: "What stood on the other side of the bridge?", zh: "桥对岸有什么？" }, options: ["The old water mill.", "A new house.", "A tall tower."], answer: 0, explain: "On the other side, the mill stood by the water, quiet and gray." }
        ]
      },
      {
        id: "s4",
        title: "The Old Water Mill",
        titleZh: "老水磨坊",
        flow: [
          { type: "text", en: "The mill had not worked for fifty years. The door was open, and the floor was covered with old leaves.", zh: "磨坊已经五十年没有运转了。门开着，地板上落满了旧树叶。" },
          { type: "fill", before: "Inside, Ben found a wooden ", after: " in the floor. \"There is something under the mill!\"", options: ["gate", "window", "chimney", "roof"], answer: "gate", zh: "在里面，本发现地板上有一扇木门。“磨坊下面有东西！”" },
          { type: "text", en: "Under the gate, stone stairs went down into the dark cellar. It smelled like old wood and rain.", zh: "木门下面，石头台阶通向黑暗的地窖。空气里有旧木头和雨水的气味。" },
          { type: "fill", before: "\"This must be the ", after: ",\" Ben said. \"The X is right under the mill!\"", options: ["cellar", "garden", "kitchen", "attic"], answer: "cellar", zh: "“这一定是地窖，”本说，“叉号就在磨坊正下方！”" },
          { type: "choice", speaker: "Ben", speakerZh: "本", prompt: { en: "\"It is very dark down there,\" Ben said. \"What should we do?\"", zh: "“下面太黑了，”本说，“我们该怎么办？”" }, options: [
            { text: "Go down now with our phones as lights.", zh: "现在就用手机当手电筒下去。" },
            { text: "Call Mom and tell her where we are.", zh: "先给妈妈打电话，告诉她我们在哪。" },
            { text: "Wait until tomorrow morning.", zh: "等到明天早上再说。" }
          ], branches: [
            [ { type: "text", en: "Amy turned on her phone. \"Come on. Grandma would not send us into danger.\"", zh: "艾米打开手机。“走吧。奶奶不会把我们带进危险的。”" } ],
            [ { type: "text", en: "Amy called Mom. \"We are at the old mill,\" she said. \"We will be home for dinner!\"", zh: "艾米给妈妈打了电话。“我们在老磨坊，”她说，“晚饭前就回家！”" } ],
            [ { type: "text", en: "\"The light is better in the morning,\" Ben said. But Amy shook her head. \"The treasure is waiting!\"", zh: "“早上的光线更好，”本说。但艾米摇摇头。“宝藏可等不及！”" } ]
          ] },
          { type: "spell", word: "mill", phonetic: "/mɪl/", zh: "磨坊", hint: "地图上叉号附近的建筑" },
          { type: "quiz", question: { en: "What did they find inside the mill?", zh: "他们在磨坊里发现了什么？" }, options: ["A wooden gate in the floor.", "A sleeping cat.", "A box of cookies."], answer: 0, explain: "Ben found a wooden gate in the floor — there was something under the mill." }
        ]
      },
      {
        id: "s5",
        title: "The Dark Tunnel",
        titleZh: "黑暗的隧道",
        flow: [
          { type: "text", en: "The stairs ended in a long tunnel. The walls were made of cold stone.", zh: "台阶的尽头是一条长长的隧道。墙壁由冰冷的石头砌成。" },
          { type: "fill", before: "Ben held up his phone. \"I cannot see the end of this ", after: ".\"", options: ["tunnel", "garden", "river", "window"], answer: "tunnel", zh: "本举起手机。“我看不到这条隧道的尽头。”" },
          { type: "text", en: "Water dripped from the stones above them. They walked slowly, side by side.", zh: "水从头顶的石头上滴落。他们肩并肩，慢慢地走着。" },
          { type: "fill", before: "\"Who would dig a tunnel like this?\" Ben asked. \"Maybe they used it to ", after: " under the mill.\"", options: ["go", "run", "walk", "jump"], answer: "go", zh: "“谁会挖这样一条隧道？”本问，“也许他们用它通往磨坊下面。”" },
          { type: "fill", before: "In the corner, the old stones had a big hole where the ", after: " came in.", options: ["water", "sugar", "paper", "music"], answer: "water", zh: "在角落里，古老的石头上有一个大洞，水从那里流进来。" },
          { type: "sort", pieces: ["The tunnel", "was long", "and very dark"], zh: "隧道很长，而且非常黑暗。" },
          { type: "spell", word: "tunnel", phonetic: "/ˈtʌnl/", zh: "隧道", hint: "磨坊地下的通道" },
          { type: "quiz", question: { en: "What were the tunnel walls made of?", zh: "隧道墙壁是用什么砌成的？" }, options: ["Cold stone.", "Warm wood.", "Soft sand."], answer: 0, explain: "The walls were made of cold stone." }
        ]
      },
      {
        id: "s6",
        title: "The Locked Chest",
        titleZh: "上锁的箱子",
        flow: [
          { type: "text", en: "At the end of the tunnel, they found a wooden chest. A small lock hung on its front.", zh: "隧道尽头，他们发现了一只木箱。箱子正面挂着一把小锁。" },
          { type: "fill", before: "Amy took out the tiny key. \"The chest has a ", after: "!\" She put the key into it.", options: ["lock", "lamp", "map", "bell"], answer: "lock", zh: "艾米拿出小钥匙。“箱子上有锁！”她把钥匙插了进去。" },
          { type: "text", en: "The key turned with a soft click. Ben held his breath.", zh: "钥匙轻轻咔哒一声转动了。本屏住了呼吸。" },
          { type: "fill", before: "The ", after: " opened. Inside, there was no gold — only an old photo and a letter.", options: ["chest", "gate", "mill", "shelf"], answer: "chest", zh: "箱子打开了。里面没有金子——只有一张旧照片和一封信。" },
          { type: "spell", word: "chest", phonetic: "/tʃest/", zh: "箱子", hint: "隧道尽头找到的木箱" },
          { type: "quiz", question: { en: "What was inside the chest?", zh: "箱子里有什么？" }, options: ["An old photo and a letter.", "Gold coins.", "Grandma's cookies."], answer: 0, explain: "Inside, there was no gold — only an old photo and a letter." }
        ]
      },
      {
        id: "s7",
        title: "The Photo",
        titleZh: "老照片",
        flow: [
          { type: "text", en: "The photo showed a young woman by the sea. \"That is Grandma!\" Amy said. \"And behind her — a lighthouse.\"", zh: "照片上是一位在海边的年轻女子。“那是奶奶！”艾米说，“她身后——是一座灯塔。”" },
          { type: "fill", before: "On the back, in small letters: \"To my dearest Anna — the ", after: " is not gold. It is a promise. — C. Clough\"", options: ["treasure", "garden", "river", "mountain"], answer: "treasure", zh: "照片背面用小字写着：“给我最亲爱的安娜——宝藏不是金子，而是一个诺言。—— C. 克劳”" },
          { type: "text", en: "Ben read the name again. \"C. Clough... Grandma knew him?\" Amy opened the letter from the chest. The letter said: \"Dear Anna, I will build a light that never goes out. That is my promise to you.\"", zh: "本又读了一遍那个名字。“C. 克劳……奶奶认识他？”艾米打开了箱子里的信。信上写着：“亲爱的安娜，我要造一盏永不熄灭的光。这是我给你的承诺。”" },
          { type: "fill", before: "\"A light above the ", after: " — that is what a lighthouse is,\" Amy said softly.", options: ["water", "sugar", "paper", "music"], answer: "water", zh: "“一盏亮在水上的光——这就是灯塔，”艾米轻声说。" },
          { type: "spell", word: "treasure", phonetic: "/ˈtreʒər/", zh: "宝藏", hint: "奶奶说真正的宝藏不是金子" },
          { type: "quiz", question: { en: "What was behind Grandma in the photo?", zh: "照片里奶奶身后是什么？" }, options: ["A lighthouse.", "A forest.", "A tall tower."], answer: 0, explain: "\"That is Grandma! And behind her — a lighthouse.\"" }
        ]
      },
      {
        id: "s8",
        title: "The Promise",
        titleZh: "诺言",
        flow: [
          { type: "text", en: "The letter told a strange story. Old Mr. Clough promised to build a lighthouse — a dream he called \"the lighthouse dream\". But he built the bell tower machine first, and the dream waited.", zh: "这封信讲述了一个奇怪的故事。老克劳先生承诺要造一座灯塔——一个他称为“灯塔之梦”的梦想。但他先造了钟楼的机关，而梦想一直在等待。" },
          { type: "fill", before: "Amy read the last line: \"The real treasure is in a room. Only a silver ", after: " can open it. — C. Clough\"", options: ["key", "map", "bell", "book"], answer: "key", zh: "艾米读了最后一行：“真正的宝藏在一个房间里。只有一把银钥匙能打开它。—— C. 克劳”" },
          { type: "text", en: "\"A silver key...\" Ben thought. \"The bell tower story! A girl found a silver key in the attic. It was in the newspaper.\"", zh: "“银钥匙……”本想了想，“钟楼的故事！有个女孩在阁楼里找到一把银钥匙。报纸上都登了。”" },
          { type: "fill", before: "\"We must ", after: " for the girl with the silver key,\" Amy said. \"Her name is Mia, from the bell tower school.\"", options: ["search", "sleep", "cook", "paint"], answer: "search", zh: "“我们必须找到那个拿着银钥匙的女孩，”艾米说，“她叫米娅，是钟楼学校的学生。”" },
          { type: "text", en: "That night, far away, Mia held the silver key in her hand. She looked up at the tiny door at the top of the bell tower. \"The room of the lighthouse dream...\" she whispered. \"Maybe tonight is the night.\"", zh: "那天夜里，在很远的地方，米娅把银钥匙握在手里。她抬头望向钟楼顶端那扇小门。“灯塔之梦的房间……”她轻声说，“也许就是今晚。”" },
          { type: "spell", word: "search", phonetic: "/sɜːrtʃ/", zh: "搜寻，寻找", hint: "他们需要做的事：找到拿银钥匙的女孩" },
          { type: "quiz", question: { en: "Who must Amy and Ben find?", zh: "艾米和本需要找到谁？" }, options: ["Mia, the girl with the silver key.", "The old librarian.", "Mr. Crunch the baker."], answer: 0, explain: "The letter said only a silver key can open the room — and Mia found a silver key in the bell tower." }
        ]
      }
    ]
  }
  });
})();
