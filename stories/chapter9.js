(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c9: {
    id: "c9",
    title: "The Dawn Returns",
    titleZh: "黎明号归来",
    emoji: "⛵",
    level: "初中级",
    words: [
      { word: "sail",      phonetic: "/seɪl/",        zh: "航行，帆",          example: "They learned to sail on the first morning." },
      { word: "deck",      phonetic: "/dek/",         zh: "甲板",              example: "Every sailor must know the deck like his own room." },
      { word: "rope",      phonetic: "/roʊp/",        zh: "绳子",              example: "Emma tied a thick rope to the side of the deck." },
      { word: "compass",   phonetic: "/ˈkʌmpəs/",     zh: "指南针，罗盘",      example: "The compass showed them the way across the water." },
      { word: "cargo",     phonetic: "/ˈkɑːrɡoʊ/",    zh: "货物",              example: "The cargo was heavy, but the crew carried it with care." },
      { word: "fog",       phonetic: "/fɔːɡ/",        zh: "雾",                example: "The fog was so thick that the sea disappeared." },
      { word: "captain",   phonetic: "/ˈkæptɪn/",     zh: "船长",              example: "Tom was the captain of the Dawn." },
      { word: "harbor",    phonetic: "/ˈhɑːrbər/",    zh: "港口",              example: "The harbor was full of ships and noise." },
      { word: "whistle",   phonetic: "/ˈwɪsl/",       zh: "口哨，哨声",        example: "A small whistle cried in the fog." },
      { word: "rescue",    phonetic: "/ˈreskjuː/",    zh: "营救，救援",        example: "We must rescue them!" },
      { word: "navigate",  phonetic: "/ˈnævɪɡeɪt/",   zh: "导航，航行",        example: "Tom began to navigate through the fog." },
      { word: "crew",      phonetic: "/kruː/",        zh: "船员，全体人员",    example: "The crew of the Dawn gave the fishermen hot tea." },
      { word: "dock",      phonetic: "/dɑːk/",        zh: "码头，靠岸",        example: "Tom let the Dawn dock at the end of the harbor." },
      { word: "ocean",     phonetic: "/ˈoʊʃn/",       zh: "海洋，大海",        example: "Emma looked out at the wide ocean." },
      { word: "lantern",   phonetic: "/ˈlæntərn/",    zh: "灯笼，提灯",        example: "A bright lantern hung at the front of the ship." },
      { word: "current",   phonetic: "/ˈkɜːrənt/",    zh: "水流，洋流",        example: "A strong current pushed the ship off its path." },
      { word: "signal",    phonetic: "/ˈsɪɡnəl/",     zh: "信号",              example: "Emma flashed a small signal with her phone." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Ship",
        titleZh: "黎明号",
        flow: [
          { type: "text", en: "Emma stood on the deck of the Dawn and looked out at the ocean. Tom, the lighthouse keeper, smiled at her.", zh: "艾玛站在黎明号的甲板上，眺望着大海。灯塔守望员汤姆对她微笑。" },
          { type: "fill", before: "Emma's uncle Tom was the ", after: " of the Dawn now.", options: ["captain", "teacher", "baker", "doctor"], answer: "captain", zh: "艾玛的叔叔汤姆现在是黎明号的船长。" },
          { type: "text", en: "The ship was old, but Tom loved it like a friend. \"She brought me home,\" he said. \"And now she will carry the heart.\"", zh: "船虽然旧了，但汤姆像爱朋友一样爱它。“是它把我带回了家，”他说，“现在它要载着那颗心远航。”" },
          { type: "fill", before: "Emma learned to ", after: " on the first morning — the wind filled the white sails.", options: ["sail", "cook", "paint", "hide"], answer: "sail", zh: "第一天早上，艾玛学会了航行——风鼓起了白色的船帆。" },
          { type: "spell", word: "sail", phonetic: "/seɪl/", zh: "航行，帆", hint: "风让白帆鼓起，船就……" },
          { type: "quiz", question: { en: "Who was the captain of the Dawn?", zh: "黎明号的船长是谁？" }, options: ["Tom, the lighthouse keeper.", "Emma's mother.", "An old fisherman."], answer: 0, explain: "Tom, the lighthouse keeper, was the captain of the Dawn." }
        ]
      },
      {
        id: "s2",
        title: "The Deck",
        titleZh: "甲板",
        flow: [
          { type: "text", en: "Tom taught Emma everything about the ship: the ropes, the compass, the knots.", zh: "汤姆教艾玛关于船的一切：绳子、罗盘、绳结。" },
          { type: "fill", before: "Emma tied a thick ", after: " to the side of the deck.", options: ["rope", "cookie", "candle", "river"], answer: "rope", zh: "艾玛把一根粗绳系在甲板边上。" },
          { type: "fill", before: "The ", after: " showed them the way across the open water.", options: ["compass", "hat", "window", "spoon"], answer: "compass", zh: "罗盘为他们指明穿过开阔水面的方向。" },
          { type: "text", en: "\"Every sailor must know the deck like his own room,\" Tom said. Emma nodded and wrote it all down.", zh: "“每个水手都要像熟悉自己的房间一样熟悉甲板，”汤姆说。艾玛点点头，把一切都记了下来。" },
          { type: "sort", pieces: ["Every sailor", "must know", "the deck"], zh: "每个水手都必须熟悉甲板。" },
          { type: "spell", word: "deck", phonetic: "/dek/", zh: "甲板", hint: "船上的地板" },
          { type: "quiz", question: { en: "What did Tom teach Emma?", zh: "汤姆教了艾玛什么？" }, options: ["How to use ropes and a compass.", "How to bake bread.", "How to sing songs."], answer: 0, explain: "Tom taught Emma about the ship: the ropes, the compass, the knots." }
        ]
      },
      {
        id: "s3",
        title: "The Harbor",
        titleZh: "港口",
        flow: [
          { type: "text", en: "After two days, they saw the big harbor. Ships of every size stood at the docks, like sleeping birds.", zh: "两天后，他们看到了大港口。大大小小的船停在码头上，像沉睡的鸟儿。" },
          { type: "fill", before: "Tom turned the Dawn carefully and let it ", after: " at the end of the harbor.", options: ["dock", "fly", "dig", "run"], answer: "dock", zh: "汤姆小心地转动黎明号，让它停在港口的尽头。" },
          { type: "fill", before: "The ", after: " was full of ships and noise and the smell of salt.", options: ["harbor", "kitchen", "garden", "school"], answer: "harbor", zh: "港口里满是船只、喧嚣和咸咸的海风。" },
          { type: "text", en: "On the dock, Leo was waiting, with the brass heart in a wooden box.", zh: "码头上，利奥正等着他们，黄铜心脏就装在一只木箱里。" },
          { type: "spell", word: "harbor", phonetic: "/ˈhɑːrbər/", zh: "港口", hint: "停满大船、满是盐味的地方" },
          { type: "quiz", question: { en: "Where did the Dawn stop?", zh: "黎明号停在哪里？" }, options: ["At the big harbor, next to many ships.", "In the middle of the ocean.", "At a small river."], answer: 0, explain: "Tom let the Dawn dock at the end of the big harbor, full of ships." }
        ]
      },
      {
        id: "s4",
        title: "The Cargo",
        titleZh: "货物",
        flow: [
          { type: "text", en: "The men from the factory carried the box onto the ship. Emma wrote \"THE HEART — FRAGILE\" on the side.", zh: "工厂的人把木箱搬上船。艾玛在箱子侧面写上“心脏——易碎”。" },
          { type: "fill", before: "The crew carried the heavy cargo ", after: " the ship.", options: ["onto", "into", "near", "over"], answer: "onto", zh: "船员们把沉重的货物搬上船。" },
          { type: "text", en: "Leo stayed on the dock and waved. \"Take care of the heart!\" he called.", zh: "利奥留在码头上挥手。“照顾好那颗心！”他喊道。" },
          { type: "fill", before: "Emma waved back. \"We will! The ", after: " of the Dawn will guard it all the way home.\"", options: ["crew", "garden", "lamp", "song"], answer: "crew", zh: "艾玛挥手回应。“会的！黎明号的船员会一路守护它回家。”" },
          { type: "spell", word: "cargo", phonetic: "/ˈkɑːrɡoʊ/", zh: "货物", hint: "船上运载的货物" },
          { type: "quiz", question: { en: "What did they load onto the Dawn?", zh: "他们往黎明号上装了什么东西？" }, options: ["The heavy box with the brass heart.", "A big bag of flour.", "A new engine for the ship."], answer: 0, explain: "The men from the factory carried the box with the brass heart onto the ship." }
        ]
      },
      {
        id: "s5",
        title: "The Fog",
        titleZh: "大雾",
        flow: [
          { type: "text", en: "On the way home, gray fog came down like a soft curtain. Tom could not see the island anymore.", zh: "回家的路上，灰蒙蒙的大雾像柔软的帘子一样压下来。汤姆再也看不见小岛了。" },
          { type: "fill", before: "The ", after: " was so thick that the sea disappeared.", options: ["fog", "snow", "sugar", "smoke"], answer: "fog", zh: "雾太浓了，大海都消失了。" },
          { type: "fill", before: "The ", after: " turned slowly on the table, but the needle would not stop moving.", options: ["compass", "candle", "hammer", "clock"], answer: "compass", zh: "桌上的罗盘慢慢转动，指针却停不下来。" },
          { type: "text", en: "Tom listened to the waves. \"A good captain can navigate by sound and memory,\" he said.", zh: "汤姆倾听着海浪。“一个好船长可以靠声音和记忆导航，”他说。" },
          { type: "fill", before: "Emma held her breath as Tom began to ", after: " through the fog.", options: ["navigate", "bake", "dance", "sleep"], answer: "navigate", zh: "艾玛屏住呼吸，看着汤姆开始在雾中导航。" },
          { type: "spell", word: "fog", phonetic: "/fɔːɡ/", zh: "雾", hint: "让大海消失的灰色大雾" },
          { type: "quiz", question: { en: "Why could Tom not see the island?", zh: "汤姆为什么看不见小岛了？" }, options: ["Thick fog covered the sea.", "The sun had not risen.", "His glasses were broken."], answer: 0, explain: "Gray fog came down like a soft curtain — Tom could not see the island anymore." }
        ]
      },
      {
        id: "s6",
        title: "The Rescue",
        titleZh: "营救",
        flow: [
          { type: "text", en: "Then they heard it — a small whistle, crying in the fog. \"A boat is lost!\" Tom said. \"Bring the rope!\"", zh: "然后他们听到了——一声小小的哨响，在雾中呼救。“有船迷路了！”汤姆说，“拿绳子来！”" },
          { type: "fill", before: "A small fishing boat was calling for help. Its ", after: " cried again and again.", options: ["whistle", "cookie", "river", "window"], answer: "whistle", zh: "一艘小渔船在求救。它的哨声一遍又一遍地响起。" },
          { type: "fill", before: "\"We must rescue ", after: "!\" Emma cried. Tom turned the ship toward the sound.", options: ["them", "him", "us", "it"], answer: "them", zh: "“我们必须营救他们！”艾玛喊道。汤姆把船转向声音传来的方向。" },
          { type: "text", en: "They found the boat and pulled the fishermen onto the Dawn. The little boat had lost its way in the fog.", zh: "他们找到了那艘小船，把渔民们拉上黎明号。小船在雾中迷失了方向。" },
          { type: "fill", before: "The ", after: " of the Dawn gave the fishermen hot tea and warm blankets.", options: ["crew", "garden", "school", "kitchen"], answer: "crew", zh: "黎明号的船员给渔民们端上热茶和暖和的毯子。" },
          { type: "spell", word: "rescue", phonetic: "/ˈreskjuː/", zh: "营救，救援", hint: "艾玛喊出的话：我们必须……他们" },
          { type: "quiz", question: { en: "Who did they find in the fog?", zh: "他们在雾中找到了谁？" }, options: ["Fishermen in a small lost boat.", "A whale near the ship.", "Another big ship."], answer: 0, explain: "A small fishing boat was calling for help — they found the fishermen and pulled them onto the Dawn." }
        ]
      },
      {
        id: "s7",
        title: "The Current",
        titleZh: "洋流",
        flow: [
          { type: "text", en: "The fishermen said the sea was angry today. A strong current pushed the Dawn away from the island.", zh: "渔民们说，今天的大海很生气。一股强劲的洋流把黎明号推离了小岛。" },
          { type: "fill", before: "The strong ", after: " pushed the ship off its path.", options: ["current", "cookie", "ladder", "ticket"], answer: "current", zh: "强劲的洋流把船推出了航线。" },
          { type: "text", en: "Tom turned the engine on. The Dawn fought the water, step by step.", zh: "汤姆启动了引擎。黎明号一步一步地与海水搏斗。" },
          { type: "fill", before: "At night, Emma hung a bright lantern at the ", after: " of the ship, so the island could see them coming.", options: ["front", "back", "side", "top"], answer: "front", zh: "夜里，艾玛在船头挂起一盏明亮的提灯，好让小岛能看到他们归来。" },
          { type: "spell", word: "current", phonetic: "/ˈkɜːrənt/", zh: "水流，洋流", hint: "把船推离航线的海水流动" },
          { type: "quiz", question: { en: "What pushed the Dawn off its path?", zh: "什么把黎明号推出了航线？" }, options: ["A strong ocean current.", "A big storm of snow.", "A giant fish."], answer: 0, explain: "A strong current pushed the Dawn away from the island." }
        ]
      },
      {
        id: "s8",
        title: "Home at Last",
        titleZh: "终于回家",
        flow: [
          { type: "text", en: "At last, the island appeared through the fog. The old lighthouse stood on the hill — dark, silent, waiting.", zh: "终于，小岛透过雾气出现了。老灯塔立在山上——黑黢黢的，安安静静，等待着。" },
          { type: "fill", before: "Emma flashed a small ", after: " with her phone — two short lights, their secret signal.", options: ["signal", "cookie", "pillow", "ticket"], answer: "signal", zh: "艾玛用手机闪出一个信号——两短两长的光，是他们之间的秘密信号。" },
          { type: "text", en: "Tom smiled. \"Emma, you were born for the sea. Tomorrow, we fix the lighthouse — together.\"", zh: "汤姆笑了。“艾玛，你就是为大海而生的。明天，我们一起修好灯塔。”" },
          { type: "choice", speaker: "Tom", speakerZh: "汤姆", prompt: { en: "\"Tomorrow is the big day,\" Tom said. \"What should we do first?\"", zh: "“明天就是大日子了，”汤姆说，“我们第一步做什么？”" }, options: [
            { text: "Rest tonight and wake up early.", zh: "今晚好好休息，明早早起。" },
            { text: "Open the box and check the heart.", zh: "打开箱子检查一下心脏。" },
            { text: "Call the town for help.", zh: "打电话请镇上的人来帮忙。" }
          ], branches: [
            [ { type: "text", en: "Emma slept like a stone. In her dream, the lighthouse light swept over the whole sea.", zh: "艾玛睡得又香又沉。梦里，灯塔的光芒扫过整片大海。" } ],
            [ { type: "text", en: "They opened the box and checked the brass heart. It beat softly, ready to work.", zh: "他们打开箱子检查了黄铜心脏。它轻轻地跳动着，随时准备工作。" } ],
            [ { type: "text", en: "Tom called the town. \"We need strong hands tomorrow,\" he said. \"Many hands make light work.\"", zh: "汤姆给镇上打了电话。“明天我们需要有力的帮手，”他说，“人多力量大。”" } ]
          ] },
          { type: "spell", word: "signal", phonetic: "/ˈsɪɡnəl/", zh: "信号", hint: "艾玛用手机闪出的两短两长的光" },
          { type: "quiz", question: { en: "What will happen tomorrow?", zh: "明天会发生什么？" }, options: ["They will fix the lighthouse with the brass heart.", "They will sail to another country.", "They will close the island."], answer: 0, explain: "Tom said: \"Tomorrow, we fix the lighthouse — together.\"" },
          { type: "text", en: "The next morning, a small boat crossed the water to the island. On it: Mia with her silver key, Amy and Ben with the tiny key, and Leo with the brass heart. The lighthouse of dreams was waiting for them all.", zh: "第二天早上，一只小船划过水面，驶向小岛。船上：米娅带着她的银钥匙，艾米和本带着那把小小的钥匙，利奥带着黄铜心脏。梦想灯塔正等着他们所有人。" }
        ]
      }
    ]
  }
  });
})();
