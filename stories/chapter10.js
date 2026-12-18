(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c10: {
    id: "c10",
    title: "The Lighthouse of Dreams",
    titleZh: "梦想灯塔",
    emoji: "💡",
    level: "初中级",
    words: [
      { word: "gather",     phonetic: "/ˈɡæðər/",     zh: "聚集，集合",        example: "The children gather at the lighthouse door." },
      { word: "together",   phonetic: "/təˈɡeðər/",   zh: "一起，共同",        example: "We came together to fix the light." },
      { word: "protect",    phonetic: "/prəˈtekt/",   zh: "保护",              example: "The light will protect the ships in the dark." },
      { word: "beacon",     phonetic: "/ˈbiːkən/",    zh: "灯塔的光，信标",    example: "The beacon of the lighthouse turned across the sea." },
      { word: "friend",     phonetic: "/frend/",      zh: "朋友",              example: "Every friend of the lighthouse came that night." },
      { word: "hope",       phonetic: "/hoʊp/",       zh: "希望",              example: "The lighthouse gave the town hope." },
      { word: "journey",    phonetic: "/ˈdʒɜːrni/",   zh: "旅程，旅途",        example: "The heart came home after a long journey." },
      { word: "beginning",  phonetic: "/bɪˈɡɪnɪŋ/",   zh: "开始，起点",        example: "This is not the end — it is a new beginning." },
      { word: "connect",    phonetic: "/kəˈnekt/",    zh: "连接，联系",        example: "My key will connect the bell tower to the lighthouse." },
      { word: "celebrate",  phonetic: "/ˈselɪbreɪt/", zh: "庆祝",              example: "The island began to celebrate with music." },
      { word: "grateful",   phonetic: "/ˈɡreɪtfl/",   zh: "感激的",            example: "Tom was grateful for the children." },
      { word: "kindness",   phonetic: "/ˈkaɪndnəs/",  zh: "善良，好意",        example: "Mr. Clough built his machines with kindness." },
      { word: "star",       phonetic: "/stɑːr/",      zh: "星星",              example: "The first star came out in the evening sky." },
      { word: "sparkle",    phonetic: "/ˈspɑːrkl/",   zh: "闪烁，闪光",        example: "The sea began to sparkle under the beam." },
      { word: "heart",      phonetic: "/hɑːrt/",      zh: "心，心脏",          example: "The brass heart beats inside the machine." },
      { word: "town",       phonetic: "/taʊn/",       zh: "小镇",              example: "The light swept over the whole town." },
      { word: "unite",      phonetic: "/juˈnaɪt/",    zh: "联合，统一",        example: "The tiny key will unite the map's secret with the lighthouse." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Island",
        titleZh: "小岛",
        flow: [
          { type: "text", en: "Everyone came to the island: Mia, Leo, Amy, Ben, and Emma. Tom stood at the door of the lighthouse and smiled.", zh: "所有人都来到了小岛：米娅、利奥、艾米、本和艾玛。汤姆站在灯塔门口微笑。" },
          { type: "fill", before: "The children gather ", after: " the lighthouse door, full of excitement.", options: ["at", "in", "on", "near"], answer: "at", zh: "孩子们聚集在灯塔门口，兴奋极了。" },
          { type: "text", en: "\"Mr. Clough built this lighthouse a long time ago,\" Tom said. \"But its heart was taken away. Today, we bring it home.\"", zh: "“很久以前，克劳先生建了这座灯塔，”汤姆说，“但它的心脏被取走了。今天，我们带它回家。”" },
          { type: "fill", before: "Emma put the box on the table. \"We came ", after: " to fix the light,\" she said.", options: ["together", "alone", "quietly", "slowly"], answer: "together", zh: "艾玛把箱子放在桌上。“我们一起来修好这盏灯，”她说。" },
          { type: "spell", word: "together", phonetic: "/təˈɡeðər/", zh: "一起，共同", hint: "孩子们共同做的事" },
          { type: "quiz", question: { en: "Why did everyone come to the island?", zh: "为什么所有人都来到了小岛？" }, options: ["To fix the lighthouse with the brass heart.", "To have a picnic.", "To catch fish."], answer: 0, explain: "Emma said: \"We came together to fix the light\" — with the brass heart." }
        ]
      },
      {
        id: "s2",
        title: "The Engine Room",
        titleZh: "机房",
        flow: [
          { type: "text", en: "Inside the tower, a narrow stair led down to the engine room. The big machine stood cold and dark, like a sleeping giant.", zh: "塔内，一道狭窄的楼梯通向机房。大机器冰冷而黑暗地立着，像沉睡的巨人。" },
          { type: "fill", before: "Tom opened the front of the machine. \"This is where the ", after: " belongs,\" he said.", options: ["heart", "cookie", "hat", "map"], answer: "heart", zh: "汤姆打开机器前盖。“这就是心脏该待的地方，”他说。" },
          { type: "text", en: "But the machine was not ready. \"The heart needs two more parts,\" Tom said. \"A gear and a spring. They were hidden a long time ago.\"", zh: "但机器还没准备好。“心脏还缺两个零件，”汤姆说，“一个齿轮和一个弹簧。它们是很久以前藏起来的。”" },
          { type: "fill", before: "\"It was a long journey ", after: " bring the heart here,\" Emma said. \"But now we are all together.\"", options: ["to", "for", "with", "from"], answer: "to", zh: "“把心脏送到这里是一段漫长的旅程，”艾玛说，“但现在我们都在这里了。”" },
          { type: "spell", word: "heart", phonetic: "/hɑːrt/", zh: "心，心脏", hint: "机器里缺的那个黄铜零件" },
          { type: "quiz", question: { en: "What did the machine need besides the heart?", zh: "除了心脏，机器还需要什么？" }, options: ["A gear and a spring.", "New paint.", "A bigger window."], answer: 0, explain: "Tom said: \"The heart needs two more parts — a gear and a spring.\"" }
        ]
      },
      {
        id: "s3",
        title: "The Silver Key",
        titleZh: "银钥匙",
        flow: [
          { type: "text", en: "Mia stepped forward. \"My key is from the bell tower. The note said it opens the room of the lighthouse dream.\"", zh: "米娅走上前。“我的钥匙来自钟楼。字条上说它打开灯塔之梦的房间。”" },
          { type: "fill", before: "Mia put her key into a small lock on the machine. \"My key will connect the ", after: " tower to the lighthouse!\" she said.", options: ["bell", "school", "clock", "wind"], answer: "bell", zh: "米娅把钥匙插进机器上的小锁孔。“我的钥匙会把钟楼和灯塔连接起来！”她说。" },
          { type: "text", en: "The lock turned with a soft click. A door in the machine opened. Inside lay a shining gear — the last gear of the bell tower wind machine.", zh: "锁孔轻轻咔哒一声转动了。机器上的一扇小门打开了。里面躺着一枚闪亮的齿轮——风之机关的最后一片齿轮。" },
          { type: "choice", speaker: "Mia", speakerZh: "米娅", prompt: { en: "\"The gear is home,\" Mia said. \"What should we do with it?\"", zh: "“齿轮回家了，”米娅说，“我们拿它怎么办？”" }, options: [
            { text: "Put the gear into the machine.", zh: "把齿轮装进机器里。" },
            { text: "Show it to everyone first.", zh: "先给大家看看。" },
            { text: "Keep it safe in the box.", zh: "先把它安全地放回箱子里。" }
          ], branches: [
            [ { type: "text", en: "The gear fit perfectly, like it had been waiting for sixty years.", zh: "齿轮严丝合缝地装好了，仿佛已经等了六十年。" } ],
            [ { type: "text", en: "\"Look!\" Amy said. \"It shines!\" The gear sparkled like a small golden sun.", zh: "“看！”艾米说，“它在发光！”齿轮像一轮小小的金色太阳一样闪耀。" } ],
            [ { type: "text", en: "\"The machine is not ready yet,\" Tom said. \"We need the spring too.\"", zh: "“机器还没准备好，”汤姆说，“我们还差弹簧。”" } ]
          ] },
          { type: "spell", word: "connect", phonetic: "/kəˈnekt/", zh: "连接，联系", hint: "银钥匙把钟楼和灯塔……起来" },
          { type: "quiz", question: { en: "What did Mia's key open?", zh: "米娅的钥匙打开了什么？" }, options: ["A door in the machine with the missing gear.", "A box of old letters.", "The school gate."], answer: 0, explain: "A door in the machine opened — inside lay the last gear of the bell tower wind machine." }
        ]
      },
      {
        id: "s4",
        title: "The Tiny Key",
        titleZh: "小钥匙",
        flow: [
          { type: "text", en: "Amy stepped forward with the tiny key from the library trophy. \"The map led us to this key,\" she said. \"Maybe it fits here too.\"", zh: "艾米拿着从图书馆奖杯下找到的小钥匙走上前。“地图把我们引到了这把钥匙，”她说，“也许它也能用在这里。”" },
          { type: "fill", before: "Amy put the tiny key into the second lock. \"This key will unite the ", after: "'s secret with the lighthouse!\" she said.", options: ["map", "river", "town", "book"], answer: "map", zh: "艾米把小钥匙插进第二个锁孔。“这把钥匙会把藏宝图的秘密和灯塔联合起来！”她说。" },
          { type: "text", en: "The second box opened. Inside: a bright spring. The machine now had every part.", zh: "第二个盒子打开了。里面：一枚明亮的弹簧。机器现在零件齐全了。" },
          { type: "fill", before: "Tom smiled. \"All the parts ", after: " at last — and all of us with them.\"", options: ["gather", "sleep", "fly", "cook"], answer: "gather", zh: "汤姆笑了。“所有零件终于聚齐了——我们所有人也在一起。”" },
          { type: "spell", word: "unite", phonetic: "/juˈnaɪt/", zh: "联合，统一", hint: "小钥匙把藏宝图的秘密和灯塔……起来" },
          { type: "quiz", question: { en: "What did the tiny key open?", zh: "小钥匙打开了什么？" }, options: ["A box with the missing spring.", "A door to the beach.", "A box of cookies."], answer: 0, explain: "The second box opened — inside was a bright spring, the last part the machine needed." }
        ]
      },
      {
        id: "s5",
        title: "The Heart Beats",
        titleZh: "心脏跳动",
        flow: [
          { type: "text", en: "They put the gear and the spring into the machine. Emma placed the brass heart in the middle.", zh: "他们把齿轮和弹簧装进机器。艾玛把黄铜心脏放到正中央。" },
          { type: "fill", before: "Leo turned the valve. The heart filled with ", after: ", and the machine woke up.", options: ["power", "cookie", "river", "ticket"], answer: "power", zh: "利奥转动阀门。心脏充满了能量，机器苏醒了。" },
          { type: "text", en: "Lights came on, one by one. The old engine sang like a giant clock.", zh: "灯一盏接一盏地亮起。老引擎像一座巨大的时钟一样歌唱起来。" },
          { type: "sort", pieces: ["The brass heart", "began to beat", "inside the machine"], zh: "黄铜心脏开始在机器里跳动。" },
          { type: "spell", word: "power", phonetic: "/ˈpaʊər/", zh: "动力，能量", hint: "心脏充满的东西" },
          { type: "quiz", question: { en: "What happened when Leo turned the valve?", zh: "利奥转动阀门后发生了什么？" }, options: ["The heart filled with power and the machine woke up.", "The machine fell apart.", "The lights went out."], answer: 0, explain: "The heart filled with power, and the machine woke up. Lights came on, one by one." }
        ]
      },
      {
        id: "s6",
        title: "The Beacon",
        titleZh: "光柱",
        flow: [
          { type: "text", en: "Tom pulled the big switch. The old lamp at the top of the tower began to turn, slowly at first.", zh: "汤姆拉下大开关。塔顶的老灯开始转动，起初很慢。" },
          { type: "fill", before: "The ", after: " of the lighthouse swept across the sea, bright and strong.", options: ["beacon", "cookie", "pillow", "ticket"], answer: "beacon", zh: "灯塔的光柱扫过海面，明亮而有力。" },
          { type: "text", en: "\"The light will protect the ships in the dark,\" Tom said softly. \"This is what Mr. Clough dreamed of.\"", zh: "“这束光会在黑暗中保护船只，”汤姆轻声说，“这就是克劳先生的梦想。”" },
          { type: "fill", before: "The light swept over the whole ", after: ", waking every window.", options: ["town", "garden", "kitchen", "river"], answer: "town", zh: "光芒扫过整座小镇，唤醒了每一扇窗户。" },
          { type: "fill", before: "\"Now it will ", after: " every ship that sails at night,\" Emma said.", options: ["protect", "paint", "sing", "hide"], answer: "protect", zh: "“现在它会保护每一艘夜航的船，”艾玛说。" },
          { type: "spell", word: "beacon", phonetic: "/ˈbiːkən/", zh: "灯塔的光，信标", hint: "从塔顶扫过海面的东西" },
          { type: "quiz", question: { en: "What did the beacon do?", zh: "光柱做了什么？" }, options: ["It swept across the sea and over the whole town.", "It closed the factory.", "It made the bell ring."], answer: 0, explain: "The beacon swept across the sea, bright and strong, and over the whole town." }
        ]
      },
      {
        id: "s7",
        title: "The Celebration",
        titleZh: "庆典",
        flow: [
          { type: "text", en: "The people of the town saw the light and came running. The island began to fill with music and laughter.", zh: "镇上的人们看到光，都跑了过来。小岛上开始充满音乐和欢笑。" },
          { type: "fill", before: "Every friend of the ", after: " was there that night.", options: ["lighthouse", "town", "school", "garden"], answer: "lighthouse", zh: "那一夜，灯塔的每一位朋友都来了。" },
          { type: "fill", before: "They began to celebrate with ", after: ", dancing, and hot cocoa.", options: ["music", "water", "paper", "rain"], answer: "music", zh: "他们开始庆祝——音乐、舞蹈，还有热可可。" },
          { type: "text", en: "Tom was grateful for the children. \"Mr. Clough built his machines with kindness,\" he said. \"And kindness always comes home.\" The first star came out in the evening sky.", zh: "汤姆对孩子们满怀感激。“克劳先生用善良造他的机器，”他说，“而善良总会回家。”傍晚的天空中，第一颗星星出现了。" },
          { type: "fill", before: "Tom was ", after: " for every hand that helped that night.", options: ["grateful", "hungry", "sleepy", "muddy"], answer: "grateful", zh: "汤姆感激那一夜每一双帮忙的手。" },
          { type: "spell", word: "celebrate", phonetic: "/ˈselɪbreɪt/", zh: "庆祝", hint: "小镇的人们看到光后做的事" },
          { type: "quiz", question: { en: "How did Mr. Clough build his machines?", zh: "克劳先生是怎样造他的机器的？" }, options: ["With kindness.", "With gold.", "With magic spells."], answer: 0, explain: "Tom said: \"Mr. Clough built his machines with kindness. And kindness always comes home.\"" }
        ]
      },
      {
        id: "s8",
        title: "The Promise",
        titleZh: "诺言",
        flow: [
          { type: "text", en: "Later, they stood on the hill and watched the light turn. The sea began to sparkle under the beam, like a thousand silver stars.", zh: "后来，他们站在小山上看着光转动。海水在光束下开始闪烁，像一千颗银色的星星。" },
          { type: "fill", before: "\"This light will give the town hope ", after: " a hundred more years,\" Tom said.", options: ["for", "in", "on", "at"], answer: "for", zh: "“这束光会给小镇再带来一百年的希望，”汤姆说。" },
          { type: "text", en: "Mia smiled. \"This is not the end. This is the beginning of something new.\"", zh: "米娅笑了。“这不是结束。这是新事物的开始。”" },
          { type: "fill", before: "\"This is not the end — it is a new ", after: ",\" Mia said.", options: ["beginning", "dinner", "window", "hammer"], answer: "beginning", zh: "“这不是结束——而是一个新的开始，”米娅说。" },
          { type: "text", en: "The children joined hands. The lighthouse of dreams shone over the sea, the town, and the far green forest where a blue light answered, once, twice.", zh: "孩子们手牵着手。梦想灯塔的光芒照亮了大海、小镇，以及远方绿色的森林——森林里，一道蓝光回应了它，一次，两次。" },
          { type: "spell", word: "hope", phonetic: "/hoʊp/", zh: "希望", hint: "灯塔给小镇带来的东西" },
          { type: "quiz", question: { en: "What did the children promise at the end?", zh: "最后，孩子们承诺了什么？" }, options: ["To keep the lighthouse light alive and visit it together.", "To close the lighthouse forever.", "To move to another island."], answer: 0, explain: "The lighthouse of dreams shone over the sea and the town — the children joined hands and promised to keep the light alive." },
          { type: "text", en: "And far away, in the forest, a small blue butterfly opened its wings in the light of the beam. Every story in the world was connected — and this was only the beginning.", zh: "在很远的地方，森林里，一只小小的蓝色蝴蝶在光束中展开了翅膀。世界上的每一个故事都是相连的——而这，只是一个开始。" }
        ]
      }
    ]
  }
  });
})();
