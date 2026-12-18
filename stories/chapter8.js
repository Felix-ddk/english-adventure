(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c8: {
    id: "c8",
    title: "The Brass Heart",
    titleZh: "铜心",
    emoji: "🏭",
    level: "初中级",
    words: [
      { word: "factory",  phonetic: "/ˈfæktəri/",  zh: "工厂",              example: "The old factory will close next week." },
      { word: "machine",  phonetic: "/məˈʃiːn/",   zh: "机器",              example: "The big machine stood still, covered in dust." },
      { word: "brass",    phonetic: "/bræs/",      zh: "黄铜",              example: "The brass heart was warm in Leo's hands." },
      { word: "dust",     phonetic: "/dʌst/",      zh: "灰尘",              example: "Dust covered everything in the workshop." },
      { word: "clock",    phonetic: "/klɑːk/",     zh: "钟，时钟",          example: "The old clock on the wall had stopped." },
      { word: "hammer",   phonetic: "/ˈhæmər/",    zh: "锤子",              example: "Grandpa took an old hammer from the wall." },
      { word: "workshop", phonetic: "/ˈwɜːrkʃɑːp/", zh: "车间，工坊",        example: "The workshop was full of old machines." },
      { word: "bolt",     phonetic: "/boʊlt/",     zh: "螺栓，螺钉",        example: "A single bolt held the old paper to the wall." },
      { word: "steel",    phonetic: "/stiːl/",     zh: "钢",                example: "The long tube was made of strong steel." },
      { word: "chain",    phonetic: "/tʃeɪn/",     zh: "链条，链子",        example: "A heavy chain hung from the old crane." },
      { word: "power",    phonetic: "/ˈpaʊər/",    zh: "动力，能量",        example: "The heart holds the power to light the whole sea." },
      { word: "build",    phonetic: "/bɪld/",      zh: "建造，制造",        example: "Mr. Clough wanted to build a machine that never stops." },
      { word: "tool",     phonetic: "/tuːl/",      zh: "工具",              example: "Grandpa opened his old tool box and smiled." },
      { word: "smoke",    phonetic: "/smoʊk/",     zh: "烟",                example: "No smoke came from the factory chimneys anymore." },
      { word: "crane",    phonetic: "/kreɪn/",     zh: "起重机",            example: "A heavy chain hung from a crane above the machine." },
      { word: "piston",   phonetic: "/ˈpɪstən/",   zh: "活塞",              example: "The big piston moves up and down inside the machine." },
      { word: "valve",    phonetic: "/vælv/",      zh: "阀门",              example: "The valve must turn three times." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Closing Sign",
        titleZh: "关厂通告",
        flow: [
          { type: "text", en: "Leo saw the sign first: \"Clough Machine Factory — CLOSING NEXT WEEK.\" Black smoke no longer came from the chimneys.", zh: "利奥先看到了通告：“克劳机器厂——下周关闭。”烟囱里不再冒出黑烟。" },
          { type: "fill", before: "The ", after: " was closing, and nobody knew what would happen to the machines inside.", options: ["factory", "garden", "market", "school"], answer: "factory", zh: "工厂要关闭了，没人知道里面的机器会怎样。" },
          { type: "text", en: "Oliver's blue eyes flickered. \"Memory... factory...\" the old robot said softly.", zh: "奥利弗的蓝色眼睛闪了闪。“记忆……工厂……”老机器人轻声说。" },
          { type: "fill", before: "The chimneys were cold now. No ", after: " came from the factory anymore.", options: ["smoke", "snow", "milk", "paper"], answer: "smoke", zh: "烟囱已经冰冷。工厂再也不冒烟了。" },
          { type: "spell", word: "factory", phonetic: "/ˈfæktəri/", zh: "工厂", hint: "通告上写着“下周关闭”的地方" },
          { type: "quiz", question: { en: "What did the sign say?", zh: "通告上写着什么？" }, options: ["The factory is closing next week.", "The factory is opening a shop.", "The factory is moving to the sea."], answer: 0, explain: "The sign said: \"Clough Machine Factory — CLOSING NEXT WEEK.\"" }
        ]
      },
      {
        id: "s2",
        title: "The Workshop",
        titleZh: "车间",
        flow: [
          { type: "text", en: "The old guard let them in. \"Take what you can carry,\" he said. \"The machines leave on Friday.\"", zh: "老门卫放他们进去。“能带走的就带走，”他说，“周五机器就要运走了。”" },
          { type: "fill", before: "They walked into the big ", after: " where Mr. Clough had made his machines.", options: ["workshop", "kitchen", "bedroom", "garden"], answer: "workshop", zh: "他们走进克劳先生造机器的大车间。" },
          { type: "text", en: "Dust covered everything. Old machines stood like sleeping animals.", zh: "灰尘覆盖了一切。旧机器像沉睡的动物一样立着。" },
          { type: "fill", before: "Leo's grandpa took an old hammer from the ", after: ". \"I used one just like this in 1978.\"", options: ["wall", "table", "floor", "door"], answer: "wall", zh: "利奥的爷爷从墙上取下一把旧锤子。“1978 年我也用过一把一模一样的。”" },
          { type: "fill", before: "A big ", after: " on the wall had stopped at 9:47 — the day Mr. Clough left.", options: ["clock", "bottle", "window", "shoe"], answer: "clock", zh: "墙上的大钟停在 9:47——克劳先生离开的那一天。" },
          { type: "spell", word: "dust", phonetic: "/dʌst/", zh: "灰尘", hint: "车间里盖住一切的东西" },
          { type: "quiz", question: { en: "What had stopped on the wall?", zh: "墙上什么东西停了？" }, options: ["A big clock, stopped at 9:47.", "A water wheel.", "A small fan."], answer: 0, explain: "A big clock on the wall had stopped at 9:47 — the day Mr. Clough left." }
        ]
      },
      {
        id: "s3",
        title: "Oliver's Memory",
        titleZh: "奥利弗的记忆",
        flow: [
          { type: "text", en: "Oliver walked slowly between the machines. Suddenly, his eyes grew bright. \"Here,\" he said. \"The room with the brass heart.\"", zh: "奥利弗在机器之间慢慢走着。突然，他的眼睛亮了起来。“这里，”他说，“放着铜心的那个房间。”" },
          { type: "fill", before: "Oliver's ", after: " showed a small room full of shining parts.", options: ["memory", "pillow", "river", "ticket"], answer: "memory", zh: "奥利弗的记忆里出现了一间堆满闪亮零件的小房间。" },
          { type: "text", en: "In the memory, young Mr. Clough was working at a table. \"Build it strong,\" he said. \"One day it will light the sea.\"", zh: "在记忆里，年轻的克劳先生正在桌边工作。“把它造得坚固些，”他说，“总有一天它会照亮大海。”" },
          { type: "fill", before: "Leo's grandpa smiled. \"He wanted to ", after: " a machine that never stops,\" he said.", options: ["build", "sleep", "dance", "swim"], answer: "build", zh: "利奥的爷爷笑了。“他想造一台永不停止的机器，”他说。" },
          { type: "spell", word: "memory", phonetic: "/ˈmeməri/", zh: "记忆", hint: "奥利弗眼睛里闪出的东西" },
          { type: "quiz", question: { en: "What did Oliver remember?", zh: "奥利弗记起了什么？" }, options: ["A room with the brass heart.", "A big kitchen.", "A school bell."], answer: 0, explain: "Oliver said: \"Here. The room with the brass heart.\"" }
        ]
      },
      {
        id: "s4",
        title: "The Blueprint",
        titleZh: "图纸",
        flow: [
          { type: "text", en: "In the small room, they found a big paper on the wall. It showed a strange machine with a round heart in the middle.", zh: "在小房间里，他们发现墙上挂着一张大大的图纸。上面画着一台奇怪的机器，中央有一颗圆圆的心脏。" },
          { type: "fill", before: "A single bolt held the old paper to the ", after: ".", options: ["wall", "floor", "door", "window"], answer: "wall", zh: "一颗螺栓把旧图纸固定在墙上。" },
          { type: "text", en: "The drawing showed a brass heart with a valve and a long steel tube. At the bottom: \"For the lighthouse across the sea.\"", zh: "图纸上画着一颗黄铜心脏，带一个阀门和一根长长的钢管。底部写着：“献给大海彼岸的灯塔。”" },
          { type: "fill", before: "The long tube was made of strong ", after: ".", options: ["steel", "sugar", "butter", "paper"], answer: "steel", zh: "那根长管是用坚固的钢制成的。" },
          { type: "spell", word: "steel", phonetic: "/stiːl/", zh: "钢", hint: "图纸上那根长管的材料" },
          { type: "quiz", question: { en: "What did the drawing show?", zh: "图纸上画着什么？" }, options: ["The heart of the lighthouse machine.", "A new school building.", "A big ship."], answer: 0, explain: "The drawing showed a brass heart with a valve and a long steel tube — for the lighthouse across the sea." }
        ]
      },
      {
        id: "s5",
        title: "The Dusty Machine",
        titleZh: "蒙尘的机器",
        flow: [
          { type: "text", en: "Behind the workshop, they found the biggest machine of all. A heavy chain hung from a crane above it.", zh: "车间后面，他们发现了最大的一台机器。一架起重机吊着一根沉重的链条，悬在机器上方。" },
          { type: "fill", before: "A strong ", after: " hung from the old crane.", options: ["chain", "pillow", "cookie", "song"], answer: "chain", zh: "一根结实的链条挂在旧起重机上。" },
          { type: "fill", before: "The ", after: " stood still in the middle of the room, covered in dust.", options: ["machine", "garden", "kitchen", "river"], answer: "machine", zh: "机器立在房间中央，蒙着灰尘，一动不动。" },
          { type: "text", en: "Grandpa opened his old tool box and smiled. \"This is where Mr. Clough built the heart.\"", zh: "爷爷打开他的旧工具箱，笑了。“这就是克劳先生造心脏的地方。”" },
          { type: "fill", before: "Leo pointed at the piston ", after: " the machine. \"That part moves up and down,\" he said.", options: ["under", "over", "near", "behind"], answer: "under", zh: "利奥指着机器下面的大活塞。“那个零件上下移动，”他说。" },
          { type: "sort", pieces: ["The heavy chain", "hung from", "the old crane"], zh: "沉重的链条挂在旧起重机上。" },
          { type: "spell", word: "machine", phonetic: "/məˈʃiːn/", zh: "机器", hint: "房间中央蒙尘的大家伙" },
          { type: "quiz", question: { en: "What hung from the crane?", zh: "起重机上挂着什么？" }, options: ["A heavy chain.", "A silver key.", "A long rope."], answer: 0, explain: "A heavy chain hung from a crane above the biggest machine." }
        ]
      },
      {
        id: "s6",
        title: "The Brass Heart",
        titleZh: "铜心",
        flow: [
          { type: "text", en: "Grandpa opened the front of the machine. Inside, in the dark, something shone — a round heart made of brass.", zh: "爷爷打开机器前盖。黑暗中，有什么东西在发光——一颗用黄铜做成的心。" },
          { type: "fill", before: "The ", after: " heart was warm in Leo's hands.", options: ["brass", "muddy", "golden", "silver"], answer: "brass", zh: "黄铜心脏在利奥手里温温热热的。" },
          { type: "text", en: "\"It is the heart,\" Grandpa said quietly. \"Mr. Clough made it for the lighthouse. It holds the power to light the whole sea.\"", zh: "“这就是那颗心，”爷爷轻声说，“克劳先生为灯塔打造了它。它蕴含着照亮整片大海的力量。”" },
          { type: "fill", before: "Leo felt the ", after: " inside the heart — like a small, strong engine.", options: ["power", "pillow", "sugar", "ticket"], answer: "power", zh: "利奥感到心脏里涌动着能量——像一台小小的、强劲的引擎。" },
          { type: "spell", word: "brass", phonetic: "/bræs/", zh: "黄铜", hint: "那颗心脏的颜色和材料" },
          { type: "quiz", question: { en: "What was inside the big machine?", zh: "大机器里面有什么？" }, options: ["A round heart made of brass.", "A box of old toys.", "A sleeping cat."], answer: 0, explain: "Inside the machine, something shone — a round heart made of brass." }
        ]
      },
      {
        id: "s7",
        title: "The Valve",
        titleZh: "阀门",
        flow: [
          { type: "text", en: "Oliver looked at the heart for a long time. \"Valve...\" he said. \"The valve must turn three times.\"", zh: "奥利弗久久地看着那颗心。“阀门……”他说，“阀门必须转三圈。”" },
          { type: "fill", before: "Leo turned the small ", after: " on the heart — once, twice, three times.", options: ["valve", "cookie", "window", "leaf"], answer: "valve", zh: "利奥转动心脏上的小阀门——一圈，两圈，三圈。" },
          { type: "text", en: "The heart began to beat — soft at first, then stronger. The lights in the workshop came on, one by one.", zh: "心脏开始跳动——起初很轻，然后越来越有力。车间的灯一盏接一盏地亮了。" },
          { type: "fill", before: "The old ", after: " on the wall began to tick again.", options: ["clock", "hat", "stone", "lamp"], answer: "clock", zh: "墙上的老钟又开始滴答走动了。" },
          { type: "spell", word: "valve", phonetic: "/vælv/", zh: "阀门", hint: "奥利弗说要转三圈的东西" },
          { type: "quiz", question: { en: "What happened when Leo turned the valve?", zh: "利奥转动阀门后发生了什么？" }, options: ["The heart began to beat and the lights came on.", "The factory closed its doors.", "A bird flew out."], answer: 0, explain: "The heart began to beat — soft at first, then stronger — and the lights came on, one by one." }
        ]
      },
      {
        id: "s8",
        title: "The Promise",
        titleZh: "诺言",
        flow: [
          { type: "text", en: "They carried the brass heart out into the sun. The guard smiled. \"Take it home,\" he said. \"It belongs to the sea.\"", zh: "他们把黄铜心脏搬到阳光下。门卫笑了。“带它回家吧，”他说，“它属于大海。”" },
          { type: "fill", before: "Grandpa read the letter inside the machine: \"The heart belongs to the lighthouse across the sea.\" The old ", after: " was closed now, but its heart would live on.", options: ["factory", "garden", "kitchen", "school"], answer: "factory", zh: "爷爷读了机器里的信：“这颗心属于大海彼岸的灯塔。”老工厂如今关闭了，但它的心会继续活下去。" },
          { type: "text", en: "That night, Leo called Emma. \"We have the heart,\" he said. \"The lighthouse across the sea needs it.\"", zh: "那天晚上，利奥给艾玛打了电话。“我们拿到那颗心了，”他说，“大海彼岸的灯塔需要它。”" },
          { type: "choice", speaker: "Leo", speakerZh: "利奥", prompt: { en: "\"How should we get the heart to the island?\" Leo asked.", zh: "“我们怎么把心脏送到岛上去？”利奥问。" }, options: [
            { text: "Sail on Tom's ship, the Dawn.", zh: "坐汤姆的船——黎明号。" },
            { text: "Take the train to the coast.", zh: "坐火车去海边。" },
            { text: "Ask the guard to drive us.", zh: "请门卫开车送我们。" }
          ], branches: [
            [ { type: "text", en: "Emma laughed. \"The Dawn is a good ship. Tom will be the captain!\"", zh: "艾玛笑了。“黎明号是一艘好船。汤姆来当船长！”" } ],
            [ { type: "text", en: "Grandpa shook his head. \"The heart is heavy. The sea road is safer.\"", zh: "爷爷摇摇头。“心脏很重。走海路更稳妥。”" } ],
            [ { type: "text", en: "\"I cannot leave the factory,\" the guard said. \"But the road to the harbor is short.\"", zh: "“我不能离开工厂，”门卫说，“不过去港口的路不远。”" } ]
          ] },
          { type: "spell", word: "power", phonetic: "/ˈpaʊər/", zh: "动力，能量", hint: "铜心里像小引擎一样的东西" },
          { type: "quiz", question: { en: "Where must they bring the brass heart?", zh: "他们必须把黄铜心脏送到哪里？" }, options: ["To the lighthouse across the sea.", "To the town museum.", "To the school library."], answer: 0, explain: "The letter said: \"The heart belongs to the lighthouse across the sea.\"" },
          { type: "text", en: "In the harbor, the ship called Dawn rocked gently on the water. On the island beyond, the lighthouse stood dark and silent — waiting for its heart.", zh: "港口里，一艘名叫“黎明号”的船在水上轻轻晃动。远处的小岛上，灯塔立在黑暗中，安安静静——等待着它的心脏。" }
        ]
      }
    ]
  }
  });
})();
