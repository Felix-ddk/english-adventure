(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c2: {
    id: "c2",
    title: "The Midnight Bell",
    titleZh: "午夜钟声",
    emoji: "🏫",
    level: "初中级",
    words: [
      { word: "midnight",   phonetic: "/ˈmɪdˌnaɪt/",   zh: "午夜，半夜十二点",  example: "The clock struck midnight, and the bell began to ring." },
      { word: "bell",        phonetic: "/bel/",          zh: "钟，铃铛",          example: "The old bell hangs in the tower." },
      { word: "tower",       phonetic: "/ˈtaʊər/",       zh: "塔，钟楼",          example: "There is a clock tower at the center of the school." },
      { word: "ghost",       phonetic: "/ɡoʊst/",        zh: "鬼魂，幽灵",        example: "The children said the tower was full of ghosts." },
      { word: "believe",     phonetic: "/bɪˈliːv/",      zh: "相信",              example: "Nobody believed Mia, but she was right." },
      { word: "brave",       phonetic: "/breɪv/",        zh: "勇敢的",            example: "It takes a brave person to climb a dark tower." },
      { word: "clue",        phonetic: "/kluː/",         zh: "线索",              example: "The footprint was the first clue." },
      { word: "attic",       phonetic: "/ˈætɪk/",        zh: "阁楼",              example: "The old box was hidden in the attic." },
      { word: "gear",        phonetic: "/ɡɪr/",          zh: "齿轮",              example: "The clock's gears are bigger than a dinner plate." },
      { word: "dusty",       phonetic: "/ˈdʌsti/",       zh: "布满灰尘的",        example: "The dusty stairs creaked under their feet." },
      { word: "frighten",    phonetic: "/ˈfraɪtn/",      zh: "使害怕，吓到",      example: "The loud bell used to frighten the small children." },
      { word: "shine",       phonetic: "/ʃaɪn/",         zh: "发光，闪耀",        example: "The moonlight made the old bell shine." },
      { word: "memory",      phonetic: "/ˈmeməri/",      zh: "记忆，回忆",        example: "This school is full of happy memories." },
      { word: "moment",      phonetic: "/ˈmoʊmənt/",     zh: "片刻，时刻",        example: "For a long moment, nobody spoke." },
      { word: "footprint",   phonetic: "/ˈfʊtˌprɪnt/",   zh: "脚印",              example: "They found a small footprint in the dust." },
      { word: "engine",      phonetic: "/ˈendʒɪn/",      zh: "发动机，机械",      example: "The wind engine makes the bell ring." },
      { word: "wonder",      phonetic: "/ˈwʌndər/",      zh: "想知道，感到好奇",  example: "I wonder who reads in the library at night." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The New School",
        titleZh: "新学校",
        flow: [
          { type: "text", en: "Mia's family moved to a new town. On her first day, she walked through the gates of Eastwood School, an old school with tall grey walls.", zh: "米娅一家搬到了新城镇。第一天，她穿过伊斯特伍德学校的大门——一所有着灰色高墙的老学校。" },
          { type: "text", en: "A huge clock tower stood at the center of the school. Its four white faces looked down at everyone like quiet eyes.", zh: "学校中央矗立着一座巨大的钟楼，四张白色钟面像安静的眼睛俯视着所有人。" },
          { type: "text", en: "\"The bell rings at midnight — all by itself,\" a girl whispered. \"Nobody knows why.\"", zh: "“钟会在午夜自己响起来，”一个女孩小声说，“没人知道为什么。”" },
          { type: "fill", before: "\"I don't ", after: " in ghosts,\" Mia said. \"But I do want to know the truth.\"", options: ["believe", "receive", "prepare", "divide"], answer: "believe", zh: "“我不信鬼，”米娅说，“但我确实想知道真相。”" },
          { type: "text", en: "That night, Mia could not sleep. She counted the hours on her small clock: ten... eleven... twelve.", zh: "那天晚上，米娅睡不着。她数着小闹钟上的时间：十点……十一点……十二点。" },
          { type: "spell", word: "midnight", phonetic: "/ˈmɪdˌnaɪt/", zh: "午夜，半夜十二点", hint: "钟自己响起来的那个时刻" },
          { type: "quiz", question: { en: "Why did the girl whisper about the bell?", zh: "女孩为什么悄悄说钟的事？" }, options: ["The bell rings at midnight all by itself.", "The bell is painted blue.", "The bell belongs to Mia."], answer: 0, explain: "The girl said: \"The bell rings at midnight — all by itself. Nobody knows why.\"" }
        ]
      },
      {
        id: "s2",
        title: "Nobody Believes",
        titleZh: "没人相信",
        flow: [
          { type: "text", en: "The next morning, Mia told her classmates about the midnight bell. The children laughed.", zh: "第二天早上，米娅告诉同学们午夜钟声的事。孩子们笑了。" },
          { type: "fill", before: "\"There is no ghost,\" Tom said. \"The bell is ", after: ". It has been silent for ten years.\"", options: ["broken", "clever", "golden", "tiny"], answer: "broken", zh: "“根本没有鬼，”汤姆说，“钟早就坏了，十年没响过了。”" },
          { type: "text", en: "Mia felt her face grow hot. But after school, a quiet voice stopped her at the gate. \"You heard it too, didn't you?\"", zh: "米娅觉得脸上发烫。但放学后，门口一个安静的声音叫住了她。“你也听到了，对吧？”" },
          { type: "text", en: "It was Mr. Gomez, the old janitor. \"I have worked here for forty years,\" he said. \"The bell rings at midnight every year — on the same day. And that day is tomorrow.\"", zh: "是老校工戈麦斯先生。“我在这儿工作四十年了，”他说，“钟每年午夜都会响——在同一天。而明天就是那一天。”" },
          { type: "choice", speaker: "Mr. Gomez", speakerZh: "戈麦斯先生", prompt: { en: "\"Do you want to find out the truth with me?\" he asked. \"Meet me at the tower tonight.\" What does Mia do?", zh: "“你愿意和我一起查明真相吗？”他问，“今晚到钟楼来见我。”米娅该怎么做？" }, options: [
            { text: "\"Yes, I will meet you at the tower.\"", zh: "“好，我今晚到钟楼见你。”" },
            { text: "\"Why do you care so much about the bell?\"", zh: "“你为什么这么在意这口钟？”" },
            { text: "\"Is it dangerous? I'm a little scared.\"", zh: "“危险吗？我有点害怕。”" }
          ], branches: [
            [ { type: "text", en: "Mr. Gomez smiled. \"Good. Bring your courage. The truth is worth a little fear.\"", zh: "戈麦斯先生笑了。“好。带上你的勇气。真相值得一点恐惧。”" } ],
            [ { type: "text", en: "Mr. Gomez looked at the tower. \"Because that bell was my teacher's gift to this school. I want to keep it alive.\"", zh: "戈麦斯先生望着钟楼。“因为那口钟是我老师的礼物。我想让它一直活下去。”" } ],
            [ { type: "text", en: "\"Dangerous? No,\" he said gently. \"The bell does not hurt anyone. It only sings. And tonight, we will learn why.\"", zh: "“危险？不，”他温和地说，“钟不会伤害任何人。它只是歌唱。今晚我们就知道为什么了。”" } ]
          ] },
          { type: "text", en: "Mia took a deep breath. \"I will be brave,\" she said to herself. \"And I will find out the truth.\"", zh: "米娅深吸一口气。“我会勇敢的，”她对自己说，“我要查明真相。”" },
          { type: "spell", word: "brave", phonetic: "/breɪv/", zh: "勇敢的", hint: "米娅决定今夜去钟楼时需要的品质" },
          { type: "quiz", question: { en: "Who believed Mia about the bell?", zh: "谁相信米娅关于钟的说法？" }, options: ["Mr. Gomez, the old janitor.", "Tom, her classmate.", "Her mother."], answer: 0, explain: "Mr. Gomez stopped her at the gate and said: \"You heard it too, didn't you?\" — he believed her." }
        ]
      },
      {
        id: "s3",
        title: "Into the Tower",
        titleZh: "探秘钟楼",
        flow: [
          { type: "text", en: "At eleven o'clock, Mia met Mr. Gomez at the tower door. He held a big old key. \"This key opens every door in this school,\" he smiled.", zh: "十一点，米娅在钟楼门口见到了戈麦斯先生。他握着一把大旧钥匙。“这把钥匙能打开这所学校所有的门，”他笑着说。" },
          { type: "fill", before: "The stairs were old and dark. Every step ", after: " like a small drum under their feet.", options: ["sounded", "tasted", "smelled", "flew"], answer: "sounded", zh: "楼梯又旧又暗，每一步都在他们脚下像小鼓一样作响。" },
          { type: "text", en: "At the top, they found a room full of giant metal wheels — the gears of the clock. Dust covered everything.", zh: "到了顶层，他们发现一个装满巨大金属轮的房间——那是钟的齿轮。灰尘覆盖了一切。" },
          { type: "fill", before: "Mia touched a giant ", after: ". It was cold, like frozen water.", options: ["gear", "apple", "pillow", "ticket"], answer: "gear", zh: "米娅摸了一个巨大的齿轮。它冰冷如冻水。" },
          { type: "spell", word: "tower", phonetic: "/ˈtaʊər/", zh: "塔，钟楼", hint: "他们半夜爬上去的这座建筑" },
          { type: "text", en: "And then they saw it — a footprint in the dust. A small footprint, as if a child had stood here. But no child had been in this tower for years.", zh: "然后他们看到了——灰尘里有一个脚印。一个小小的脚印，仿佛有个孩子站在这里。但多年以来，没有任何孩子进过这座钟楼。" },
          { type: "quiz", question: { en: "What did they find at the top of the tower?", zh: "他们在钟楼顶层发现了什么？" }, options: ["A room full of clock gears, dust, and a small footprint.", "A swimming pool.", "A secret garden."], answer: 0, explain: "They found the gears of the clock, dust — and a small footprint that no child could have left recently." }
        ]
      },
      {
        id: "s4",
        title: "The Wind Engine",
        titleZh: "风之机关",
        flow: [
          { type: "text", en: "Mr. Gomez lit his old lamp. The light fell on a strange machine made of pipes and wooden wheels. It looked like a giant music box.", zh: "戈麦斯先生点亮旧油灯。灯光落在一台由管道和木轮组成的奇怪机器上，它看起来像一只巨大的音乐盒。" },
          { type: "fill", before: "\"This must be the old wind ", after: ",\" Mr. Gomez said. \"I heard stories about it — a machine that makes the bell ring with wind.\"", options: ["engine", "garden", "kitchen", "suitcase"], answer: "engine", zh: "“这一定是老风之机关，”戈麦斯先生说，“我听过它的传说——一台用风让钟响起的机器。”" },
          { type: "text", en: "\"But why does it ring only at midnight?\" Mia asked. On the machine, they found a small door. Behind the door: a dusty notebook.", zh: "“可它为什么只在午夜响？”米娅问。他们在机器上发现一扇小门。门后：一本落满灰尘的笔记本。" },
          { type: "fill", before: "Mia opened it. The yellow pages were full of ", after: " from many years ago.", options: ["memories", "bananas", "windows", "pockets"], answer: "memories", zh: "米娅打开它。泛黄的纸页上写满了许多年前的回忆。" },
          { type: "text", en: "\"Look — it says here: THE WIND ENGINE, built by Headmaster Crow in 1965,\" Mia read.", zh: "“看——这里写着：风之机关，克劳校长 1965 年建造，”米娅念道。" },
          { type: "spell", word: "engine", phonetic: "/ˈendʒɪn/", zh: "发动机，机械", hint: "老校长造来让钟唱歌的机器" },
          { type: "quiz", question: { en: "What was the strange machine in the tower?", zh: "钟楼里的奇怪机器是什么？" }, options: ["A wind engine that makes the bell ring.", "A toy train.", "An old washing machine."], answer: 0, explain: "The notebook said: \"THE WIND ENGINE, built by Headmaster Crow in 1965.\"" }
        ]
      },
      {
        id: "s5",
        title: "The Old Manual",
        titleZh: "老校长的手册",
        flow: [
          { type: "text", en: "They sat in the dust and read the old notebook together. Headmaster Crow wrote in careful handwriting: \"A school is not a building. A school is a promise.\"", zh: "他们坐在灰尘里一起读旧笔记本。克劳校长用工整的字迹写道：“学校不是一座建筑。学校是一个承诺。”" },
          { type: "fill", before: "\"I promise: as long as the library light ", after: " at midnight, the bell will sing to keep the night company.\"", options: ["burns", "swims", "sleeps", "runs"], answer: "burns", zh: "“我承诺：只要午夜图书馆的灯还亮着，钟就会歌唱，为黑夜作伴。”" },
          { type: "text", en: "\"So the bell is not a ghost,\" Mia said slowly. \"It is... a lullaby?\" Mr. Gomez laughed. \"I think so. Mr. Crow built the engine so the bell could sing for everyone who studies late.\"", zh: "“所以钟不是鬼，”米娅慢慢说，“它是……一首摇篮曲？”戈麦斯先生笑了。“我想是的。克劳校长造这机关，是为了让钟为每个熬夜学习的人歌唱。”" },
          { type: "text", en: "\"But why did it ring every night this week?\" Mr. Gomez asked. Mia went quiet. Then she whispered: \"Because I am new here... and I read in the library until midnight. Every night.\"", zh: "“但这周它为什么每晚都响？”戈麦斯先生问。米娅沉默了。然后她轻声说：“因为我是新来的……而且我每天在图书馆读到午夜。每晚都读。”" },
          { type: "text", en: "There was a long, quiet moment. Then Mr. Gomez smiled. \"The bell sings for you, Mia.\"", zh: "长久的安静片刻。然后戈麦斯先生笑了。“钟在为你歌唱，米娅。”" },
          { type: "spell", word: "moment", phonetic: "/ˈmoʊmənt/", zh: "片刻，时刻", hint: "他们沉默的那个短暂瞬间" },
          { type: "choice", speaker: "Mr. Gomez", speakerZh: "戈麦斯先生", prompt: { en: "\"Should we tell everyone the truth about the bell?\" he asked. \"Or keep it our little secret?\" What does Mia choose?", zh: "“我们要把钟的真相告诉大家吗？”他问，“还是把它留作我们的小秘密？”米娅会怎么选？" }, options: [
            { text: "\"Let's tell everyone the truth.\"", zh: "“我们把真相告诉大家吧。”" },
            { text: "\"Keep it our secret for now.\"", zh: "“暂时保密吧。”" },
            { text: "\"Write a letter to the new headmaster first.\"", zh: "“先给新校长写封信吧。”" }
          ], branches: [
            [ { type: "text", en: "\"The truth is a good gift,\" Mr. Gomez nodded. \"The town has been afraid of this bell for too long.\"", zh: "“真相是一份好礼物，”戈麦斯先生点头，“全镇人怕这口钟太久了。”" } ],
            [ { type: "text", en: "\"Then the bell will sing just for us,\" Mia smiled. \"And we will be its two best friends.\"", zh: "“那钟就只为我们歌唱了，”米娅笑了，“我们会是它最好的两个朋友。”" } ],
            [ { type: "text", en: "\"A letter? Not a bad idea,\" he said. \"But letters take days. The bell rings tonight.\"", zh: "“写信？这主意不赖，”他说，“但信要走好几天。而钟今晚就要响了。”" } ]
          ] },
          { type: "quiz", question: { en: "Why did the bell ring every night that week?", zh: "为什么那周钟每晚都响？" }, options: ["Because Mia read in the library until midnight every night.", "Because it was broken.", "Because a ghost lived in the tower."], answer: 0, explain: "Mia whispered: \"I read in the library until midnight. Every night.\" — and the bell sings while the library light burns." }
        ]
      },
      {
        id: "s6",
        title: "The Kind Bell",
        titleZh: "温柔的钟",
        flow: [
          { type: "text", en: "That night, Mia left the library light burning and hid behind the gate with Mr. Gomez. At twelve o'clock — BONG. The bell rang. Once. Twice. A full midnight song.", zh: "那天晚上，米娅让图书馆的灯亮着，和戈麦斯先生躲在门后。十二点整——咚。钟响了。一声，两声。一曲完整的午夜之歌。" },
          { type: "fill", before: "Mia's heart jumped. \"It is real!\" she cried. \"The bell rings for the ", after: " that burns!\" Mr. Gomez nodded with wet eyes.", options: ["light", "mirror", "moon", "sun"], answer: "light", zh: "米娅心跳加速。“是真的！”她喊道，“钟是为亮着的灯歌唱的！”戈麦斯先生湿着眼眶点头。" },
          { type: "text", en: "But then — a soft THUMP came from the tower. A moment later, the old engine fell quiet. The bell stopped.", zh: "但这时——钟楼里传来一声轻响。片刻后，老机关安静下来。钟停了。" },
          { type: "fill", before: "Mia ran up the stairs. The ", after: " had stopped turning. One wooden wheel was cracked — the engine was tired after a hundred rings.", options: ["gears", "leaves", "eggs", "papers"], answer: "gears", zh: "米娅跑上楼。齿轮停转了。一个木轮裂开了——敲了一百次之后，机关累了。" },
          { type: "text", en: "\"We must repair it,\" Mia said. \"Mr. Crow promised the bell would sing. We must keep his promise.\"", zh: "“我们必须修好它，”米娅说，“克劳校长承诺过钟会歌唱。我们要守住他的承诺。”" },
          { type: "text", en: "\"It used to frighten people,\" Mr. Gomez said softly. \"Now I see — it only wanted to keep someone company.\"", zh: "“它曾经吓到过很多人，”戈麦斯先生轻声说，“现在我明白了——它只是想有人作伴。”" },
          { type: "spell", word: "frighten", phonetic: "/ˈfraɪtn/", zh: "使害怕，吓到", hint: "这口钟以前对人们做的事" },
          { type: "quiz", question: { en: "Why did the bell stop ringing?", zh: "钟为什么停了？" }, options: ["A wooden wheel cracked and the engine stopped.", "The moon went away.", "Mr. Gomez turned it off."], answer: 0, explain: "Mia saw: \"One wooden wheel was cracked — the engine was tired after a hundred rings.\"" }
        ]
      },
      {
        id: "s7",
        title: "The Library Light",
        titleZh: "图书馆的灯",
        flow: [
          { type: "text", en: "The next day, Mia and Mr. Gomez asked the headmaster for help. He laughed at first. But when he saw the old notebook, his face turned pale. \"Mr. Crow was my grandfather,\" he said.", zh: "第二天，米娅和戈麦斯先生找校长帮忙。他起初大笑。但看到旧笔记本时，他脸色发白。“克劳先生是我祖父，”他说。" },
          { type: "fill", before: "\"He built the engine ", after: " he could not sleep at night,\" the headmaster said. \"He was the kindest man I never met.\"", options: ["because", "although", "before", "unless"], answer: "because", zh: "“他造这机关是因为他夜里睡不着，”校长说，“他是我从未见过的最善良的人。”" },
          { type: "text", en: "The school fixed the wooden wheel. And that night, at midnight, the bell rang again — a long, warm song over the sleeping town.", zh: "学校修好了木轮。那天午夜，钟再次响起——一曲悠长温暖的歌，飘过沉睡的小镇。" },
          { type: "text", en: "Mia watched from her window. She was not afraid anymore. She felt like the bell was saying: \"I am still here. The promise is still alive.\"", zh: "米娅从窗口望着。她不再害怕了。她感觉钟在说：“我还在这里。承诺还活着。”" },
          { type: "fill", before: "\"From now on,\" Mia whispered, \"I will study in the library every night — so the bell has ", after: " to sing for.\"", options: ["someone", "nobody", "nothing", "somewhere"], answer: "someone", zh: "“从现在起，”米娅轻声说，“我每晚都在图书馆学习——让钟有人可以歌唱。”" },
          { type: "sort", sentence: "The bell rings for everyone who studies late at night.", pieces: ["The bell rings", "for everyone", "who studies late", "at night"], zh: "这口钟为每个深夜学习的人歌唱。" },
          { type: "text", en: "Mia smiled at the bell. \"I wonder who else is reading right now,\" she said.", zh: "米娅朝钟微笑。“我想知道此刻还有谁在读书，”她说。" },
          { type: "spell", word: "wonder", phonetic: "/ˈwʌndər/", zh: "想知道，感到好奇", hint: "米娅对此刻还有谁在读书的想法" },
          { type: "quiz", question: { en: "What did the headmaster discover about Mr. Crow?", zh: "校长发现了关于克劳先生的什么？" }, options: ["Mr. Crow was his grandfather.", "Mr. Crow was a ghost.", "Mr. Crow built a swimming pool."], answer: 0, explain: "The headmaster said: \"Mr. Crow was my grandfather. He was the kindest man I never met.\"" }
        ]
      },
      {
        id: "s8",
        title: "A Promise Kept",
        titleZh: "守约",
        flow: [
          { type: "text", en: "Two weeks later, the whole town knew about the kind bell. Children left little notes in the library: \"Dear Bell, thank you for singing.\"", zh: "两周后，全镇人都知道了温柔的钟。孩子们在图书馆留下小纸条：“亲爱的钟，谢谢你歌唱。”" },
          { type: "fill", before: "One night, Mia found an old box in the ", after: " under the clock — hidden behind the engine, covered in dust.", options: ["attic", "kitchen", "garage", "market"], answer: "attic", zh: "一天夜里，米娅在钟下的阁楼里发现一只旧箱子——藏在机关后面，覆满灰尘。" },
          { type: "text", en: "Inside: an old photo of Mr. Crow standing by the engine, and a small silver key. Under the key, one line in his handwriting: \"This opens the room of the lighthouse dream.\"", zh: "里面：一张克劳先生站在机关旁的旧照片，和一把小小的银钥匙。钥匙下面是他的一行字：“它打开灯塔之梦的房间。”" },
          { type: "text", en: "Mia turned the key in her hand. A lighthouse dream? There was no lighthouse in this town. \"But maybe,\" she thought, \"this key will open something far away.\"", zh: "米娅把钥匙在手里转了转。灯塔之梦？这个镇子没有灯塔。“但也许，”她想，“这把钥匙会打开远方某样东西。”" },
          { type: "fill", before: "Mia put the key in her pocket and made a ", after: " — one day, she would find what it opens.", options: ["wish", "ladder", "circle", "button"], answer: "wish", zh: "米娅把钥匙放进口袋，许下一个心愿——总有一天，她会找到它打开的东西。" },
          { type: "text", en: "She wrote in her little diary: \"Today I found a key and a memory of a man I never met. I will keep his promise alive.\"", zh: "她在小日记里写道：“今天我找到一把钥匙，和一段关于一个从未谋面之人的记忆。我会让他的承诺活下去。”" },
          { type: "spell", word: "memory", phonetic: "/ˈmeməri/", zh: "记忆，回忆", hint: "她在日记里保存的东西" },
          { type: "quiz", question: { en: "What did Mia find in the attic box?", zh: "米娅在阁楼的箱子里发现了什么？" }, options: ["A photo of Mr. Crow and a small silver key.", "A bag of cookies.", "An old bicycle."], answer: 0, explain: "The box held a photo of Mr. Crow and a silver key with the note: \"This opens the room of the lighthouse dream.\"" },
          { type: "text", en: "Far away, across the hills, a lighthouse beam turned three times — as if it were answering her.", zh: "远处，山的那一边，一道灯塔的光柱转了三次——仿佛在回应她。" }
        ]
      }
    ]
  }
  });
})();
