(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c3: {
    id: "c3",
    title: "The Robot's Last Dance",
    titleZh: "机器人的最后一支舞",
    emoji: "🤖",
    level: "初中级",
    words: [
      { word: "robot",      phonetic: "/ˈroʊbɑːt/",     zh: "机器人",            example: "The little robot has two wheels for feet." },
      { word: "battery",    phonetic: "/ˈbætəri/",      zh: "电池",              example: "The old battery is completely empty." },
      { word: "charge",     phonetic: "/tʃɑːrdʒ/",      zh: "给……充电",          example: "We need to charge the robot's battery." },
      { word: "repair",     phonetic: "/rɪˈper/",       zh: "修理，修复",        example: "Grandpa can repair almost anything." },
      { word: "wheel",      phonetic: "/wiːl/",         zh: "轮子",              example: "The robot rolled on his little wheels." },
      { word: "metal",      phonetic: "/ˈmetl/",        zh: "金属",              example: "His hand was cold, like metal from the garage." },
      { word: "oil",        phonetic: "/ɔɪl/",          zh: "机油，油",          example: "A little oil makes the old wheels turn again." },
      { word: "spark",      phonetic: "/spɑːrk/",       zh: "火花",              example: "A tiny spark blinked inside his glass eye." },
      { word: "dance",      phonetic: "/dæns/",         zh: "跳舞",              example: "Oliver can dance a slow waltz." },
      { word: "melody",     phonetic: "/ˈmelədi/",      zh: "旋律，曲调",        example: "Grandma's melody played for the first time in ten years." },
      { word: "record",     phonetic: "/ˈrekərd/",      zh: "唱片；录制",        example: "The old record player is full of dust." },
      { word: "screw",      phonetic: "/skruː/",        zh: "螺丝",              example: "He gave away a screw from his own body." },
      { word: "switch",     phonetic: "/swɪtʃ/",        zh: "开关",              example: "Grandpa turned the small switch on his back." },
      { word: "glow",       phonetic: "/ɡloʊ/",         zh: "发光，微光",        example: "Oliver's eye glowed a soft blue." },
      { word: "proud",      phonetic: "/praʊd/",        zh: "自豪的",            example: "Grandpa was proud of the robot he built." },
      { word: "gentle",     phonetic: "/ˈdʒentl/",      zh: "温柔的",            example: "Oliver's voice was gentle and slow." },
      { word: "tear",       phonetic: "/tɪr/",          zh: "眼泪",              example: "Tears filled Grandpa's eyes." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Box in the Garage",
        titleZh: "车库里的箱子",
        flow: [
          { type: "text", en: "Leo lived with his grandpa in a small house with a big, messy garage. Leo's parents worked far away and came home twice a year.", zh: "利奥和爷爷住在一栋有着大而凌乱车库的小房子里。利奥的父母在很远的地方工作，一年回家两次。" },
          { type: "text", en: "One Saturday, Leo was looking for an old bicycle in the garage. Behind a pile of boxes, he found a wooden box with a metal star on top.", zh: "一个星期六，利奥在车库里找一辆旧自行车。在一堆箱子后面，他发现了一个顶上带着金属星星的木箱。" },
          { type: "fill", before: "\"Grandpa! What is in this box?\" Leo called. Grandpa smiled. \"That is a very old ", after: " of mine. Open it carefully.\"", options: ["friend", "pencil", "cookie", "sock"], answer: "friend", zh: "“爷爷！这箱子里是什么？”利奥喊道。爷爷笑了。“那是我的一位老朋友。小心地打开它。”" },
          { type: "text", en: "Inside the box, under a soft grey blanket, lay a small robot. It had round metal ears, a round glass eye, and two little wheels for feet.", zh: "箱子里，一条柔软的灰毯子下面，躺着一个小机器人。它有圆圆的金属耳朵、一只圆玻璃眼睛，和两只小轮子做的脚。" },
          { type: "fill", before: "Leo touched its ", after: " hand. It was cold — but in his heart, Leo felt a tiny, warm spark.", options: ["metal", "water", "grass", "cloud"], answer: "metal", zh: "利奥摸了摸它金属的手。手是冰冷的——但利奥心里感到一丝温暖的小火花。" },
          { type: "text", en: "\"What is his name?\" Leo asked. \"His name is Oliver,\" Grandpa said. \"I built him when I was nineteen.\"", zh: "“他叫什么名字？”利奥问。“他叫奥利弗，”爷爷说，“我十九岁那年造了他。”" },
          { type: "spell", word: "robot", phonetic: "/ˈroʊbɑːt/", zh: "机器人", hint: "箱子里躺着的那位爷爷的老朋友" },
          { type: "quiz", question: { en: "Where did Leo find the wooden box?", zh: "利奥在哪里找到了木箱？" }, options: ["In the garage, behind a pile of boxes.", "In the kitchen.", "At school."], answer: 0, explain: "Leo was looking for an old bicycle in the garage and found the box behind a pile of boxes." }
        ]
      },
      {
        id: "s2",
        title: "A Metal Friend",
        titleZh: "铁皮朋友",
        flow: [
          { type: "text", en: "Grandpa placed Oliver on the table and turned a small switch on his back. ZZZZ. The robot's glass eye glowed a soft blue.", zh: "爷爷把奥利弗放在桌上，转动了他背上的小开关。嗡嗡嗡。机器人的玻璃眼睛发出柔和的蓝光。" },
          { type: "fill", before: "Oliver moved his head slowly. \"Hel...lo,\" he said. His voice was like a tiny ", after: " — warm and a little crackly.", options: ["radio", "river", "apple", "stairs"], answer: "radio", zh: "奥利弗慢慢转动脑袋。“你……你好，”他说。他的声音像一台小收音机——温暖又有点沙沙的。" },
          { type: "text", en: "\"Oliver, this is Leo,\" Grandpa said. \"Leo, this is Oliver. He was my best friend when I was young.\"", zh: "“奥利弗，这是利奥，”爷爷说，“利奥，这是奥利弗。我年轻时他是我最好的朋友。”" },
          { type: "choice", speaker: "Oliver", speakerZh: "奥利弗", prompt: { en: "\"Can you really talk?\" Leo asked. \"And what else can you do?\" Oliver's eye glowed brighter.", zh: "“你真的会说话吗？”利奥问，“你还会做什么？”奥利弗的眼睛更亮了。" }, options: [
            { text: "\"I can talk, dance, and tell stories about the old days.\"", zh: "“我会说话、跳舞，还会讲过去的故事。”" },
            { text: "\"I am a little rusty. But I remember everything.\"", zh: "“我有点生锈了。但我什么都记得。”" },
            { text: "\"I can do anything a good friend can do.\"", zh: "“好朋友能做到的事，我都能做。”" }
          ], branches: [
            [ { type: "text", en: "\"Dance?\" Leo laughed. \"Then tonight you will dance for us!\" Oliver's eye blinked. \"I would love to.\"", zh: "“跳舞？”利奥笑了，“那今晚你为我们跳一支！”奥利弗眨眨眼。“我很乐意。”" } ],
            [ { type: "text", en: "Oliver turned his wheels slowly. \"I remember every story of this house,\" he said. \"And every person who lived in it.\"", zh: "奥利弗慢慢转动轮子。“我记得这栋房子的每一个故事，”他说，“和每一个住过这里的人。”" } ],
            [ { type: "text", en: "\"Then be my friend,\" Leo said. Oliver's eye glowed warm. \"I already am,\" he said. \"Since the day you were born.\"", zh: "“那做我的朋友吧，”利奥说。奥利弗的眼睛发出温暖的光。“我早就是了，”他说，“从你出生的那天起。”" } ]
          ] },
          { type: "text", en: "Oliver turned his wheels and moved toward Leo. \"I know every story of this house,\" he said. \"Would you like to hear one?\"", zh: "奥利弗转动轮子，朝利奥移动。“我知道这栋房子的每一个故事，”他说，“你想听一个吗？”" },
          { type: "spell", word: "switch", phonetic: "/swɪtʃ/", zh: "开关", hint: "爷爷在奥利弗背上转动的东西" },
          { type: "quiz", question: { en: "What happened when Grandpa turned the switch?", zh: "爷爷转动开关后发生了什么？" }, options: ["Oliver woke up and said hello.", "Oliver broke into pieces.", "Oliver flew away."], answer: 0, explain: "ZZZZ — the robot's eye glowed, he moved his head, and he said: \"Hel...lo.\"" }
        ]
      },
      {
        id: "s3",
        title: "Stories from Grandpa",
        titleZh: "爷爷的故事",
        flow: [
          { type: "text", en: "Every evening after dinner, Leo and Grandpa sat with Oliver. Oliver told old stories — about a young man who worked in a factory that made clocks and machines.", zh: "每天晚饭后，利奥和爷爷都和奥利弗坐在一起。奥利弗讲老故事——关于一个在制造钟表和机器的工厂里工作的年轻人。" },
          { type: "fill", before: "\"That young man was me,\" Grandpa laughed. \"I worked there for twenty years. I built ", after: " with my own hands.\"", options: ["machines", "forests", "ships", "schools"], answer: "machines", zh: "“那个年轻人就是我，”爷爷笑了，“我在那里工作了二十年。那些机器都是我用双手造出来的。”" },
          { type: "text", en: "\"One day, the factory closed,\" Grandpa said quietly. \"I was sad. So I took the smallest pieces home — and I built Oliver.\"", zh: "“有一天，工厂关门了，”爷爷轻声说，“我很难过。于是我把最小的零件带回家——造出了奥利弗。”" },
          { type: "fill", before: "Leo touched Oliver's round ear. \"You are made of ", after: ",\" he said. \"But you feel like family.\"", options: ["metal", "sugar", "clouds", "water"], answer: "metal", zh: "利奥摸了摸奥利弗的圆耳朵。“你是金属做的，”他说，“但你感觉像家人。”" },
          { type: "text", en: "Oliver's voice was gentle and slow. \"I was made with love,\" he said. \"And love never gets old.\"", zh: "奥利弗的声音温柔而缓慢。“我是用爱造出来的，”他说，“而爱永远不会变老。”" },
          { type: "spell", word: "gentle", phonetic: "/ˈdʒentl/", zh: "温柔的", hint: "奥利弗说话时的语气" },
          { type: "quiz", question: { en: "Who built Oliver, and how?", zh: "奥利弗是谁造的，怎么造的？" }, options: ["Grandpa built him from pieces of the old factory.", "Leo's father built him.", "The factory manager built him."], answer: 0, explain: "Grandpa said: \"I took the smallest pieces home — and I built Oliver.\"" }
        ]
      },
      {
        id: "s4",
        title: "The Broken Tape",
        titleZh: "卡住的磁带",
        flow: [
          { type: "text", en: "In the corner of the garage stood a small shelf with an old music box. One evening, Grandpa took it down and sighed. \"This was Grandma's,\" he said.", zh: "车库角落有个小架子，上面放着一台旧音乐盒。一天傍晚，爷爷把它拿下来，叹了口气。“这是奶奶的，”他说。" },
          { type: "fill", before: "\"She loved one song above all,\" Grandpa said. \"But the tape inside is ", after: ". It has been stuck for ten years.\"", options: ["broken", "shiny", "full", "warm"], answer: "broken", zh: "“她最爱一首歌，”爷爷说，“但里面的磁带坏了，卡了十年。”" },
          { type: "text", en: "Oliver's eye glowed. \"I have a memory of that song,\" he said. \"She sang it to me once, when you were not home.\"", zh: "奥利弗的眼睛亮了。“我记得那首歌，”他说，“你不在家的时候，她对我唱过一次。”" },
          { type: "text", en: "Grandpa laughed a little. \"Then you are the only one who remembers her song now.\"", zh: "爷爷轻轻笑了笑。“那现在你是唯一记得她这首歌的人了。”" },
          { type: "text", en: "Leo asked: \"Can you play it, Oliver?\" Oliver shook his head. \"My record player is too small. But I will not forget it.\"", zh: "利奥问：“你能把它放出来吗，奥利弗？”奥利弗摇摇头。“我的唱片机太小了。但我不会忘记它。”" },
          { type: "spell", word: "record", phonetic: "/ˈrekərd/", zh: "唱片；录制", hint: "奥利弗的播放器，它太小放不了那首歌" },
          { type: "quiz", question: { en: "Why was Grandpa sad about the music box?", zh: "爷爷为什么对着音乐盒难过？" }, options: ["The tape inside was broken and would not play.", "He lost the music box.", "Grandma took it away."], answer: 0, explain: "Grandpa said: \"The tape inside is broken. It has been stuck for ten years.\"" }
        ]
      },
      {
        id: "s5",
        title: "The Still Robot",
        titleZh: "停下的机器人",
        flow: [
          { type: "text", en: "One morning, Oliver did not wake up. His eye was dark. His wheels were still. Leo pushed the switch — nothing.", zh: "一天早上，奥利弗没有醒来。他的眼睛是暗的，轮子纹丝不动。利奥按下开关——没有反应。" },
          { type: "fill", before: "\"Maybe the ", after: " is empty,\" Grandpa said. He opened the little door on Oliver's chest. The battery was old and grey — completely empty.", options: ["battery", "bottle", "bucket", "blanket"], answer: "battery", zh: "“也许是电池没电了，”爷爷说。他打开奥利弗胸前的小门。电池又旧又灰——完全空了。" },
          { type: "text", en: "\"Can we charge him?\" Leo asked. Grandpa shook his head. \"This battery was made in 1978. Nobody makes them anymore.\"", zh: "“我们能给他充电吗？”利奥问。爷爷摇摇头。“这块电池是 1978 年造的，现在没人造这种电池了。”" },
          { type: "text", en: "Leo sat on the floor and held Oliver's cold hand. \"Please wake up,\" he whispered. \"You are my friend too.\"", zh: "利奥坐在地板上，握住奥利弗冰冷的手。“请醒过来吧，”他轻声说，“你也是我的朋友。”" },
          { type: "choice", speaker: "Grandpa", speakerZh: "爷爷", prompt: { en: "\"What can we do?\" Grandpa asked softly. \"We can repair him as much as we can. Or we can say goodbye.\" What does Leo choose?", zh: "“我们该怎么办？”爷爷轻声问，“我们可以尽力修好他。或者我们和他道别。”利奥会怎么选？" }, options: [
            { text: "\"Let's try to repair him.\"", zh: "“我们试试修好他吧。”" },
            { text: "\"Ask the old factory for a battery.\"", zh: "“去老工厂问问有没有电池。”" },
            { text: "\"Keep him on the shelf and talk to him every day.\"", zh: "“把他放在架子上，每天和他说话。”" }
          ], branches: [
            [ { type: "text", en: "Grandpa nodded. \"Then we start today. Screws, oil, and a little patience — we have all of it.\"", zh: "爷爷点点头。“那我们今天就开始。螺丝、机油和一点耐心——我们都有。”" } ],
            [ { type: "text", en: "\"The factory closed long ago,\" Grandpa said. \"But maybe the old manager kept some boxes. I will make some calls tomorrow.\"", zh: "“工厂早就关门了，”爷爷说，“但也许老厂长留了些箱子。我明天打几个电话问问。”" } ],
            [ { type: "text", en: "Leo carried Oliver to the shelf and kissed his metal head. \"Sleep well, my friend. I will tell you about my day.\"", zh: "利奥把奥利弗抱到架子上，亲了亲他金属的脑袋。“好好睡吧，朋友。我会跟你讲我的一天。”" } ]
          ] },
          { type: "text", en: "Leo wiped his eyes. \"Let us try to repair him,\" he said. \"Grandpa, you built him once. You can fix him again.\"", zh: "利奥擦了擦眼睛。“我们试试修好他吧，”他说，“爷爷，你曾经造出过他，你也能再次修好他。”" },
          { type: "spell", word: "repair", phonetic: "/rɪˈper/", zh: "修理，修复", hint: "利奥和爷爷决定对奥利弗做的事" },
          { type: "quiz", question: { en: "Why would Oliver not wake up?", zh: "奥利弗为什么醒不过来？" }, options: ["His battery was completely empty.", "He was angry.", "He fell asleep after dinner."], answer: 0, explain: "Grandpa opened the little door on Oliver's chest — the old battery was completely empty." }
        ]
      },
      {
        id: "s6",
        title: "The Last Spark",
        titleZh: "最后一丝火花",
        flow: [
          { type: "text", en: "For three days, Grandpa and Leo tried everything. New screws, clean metal, a little oil. Oliver stayed dark and quiet.", zh: "一连三天，爷爷和利奥试了所有办法。新螺丝、擦亮的金属、一点机油。奥利弗依旧黑暗而安静。" },
          { type: "fill", before: "Then, on the third night, Leo saw a tiny ", after: " inside Oliver's glass eye. It blinked once — like a small star saying hello.", options: ["spark", "storm", "song", "smell"], answer: "spark", zh: "然后，在第三个夜晚，利奥看到奥利弗玻璃眼睛里有一点微小的火花。它闪了一下——像一颗小星星在打招呼。" },
          { type: "text", en: "Oliver's voice came out in whispers. \"Leo... I am not broken. I am saving my power. One battery... one last dance...\"", zh: "奥利弗的声音断断续续。“利奥……我没有坏。我在省电。一格电……最后一支舞……”" },
          { type: "fill", before: "\"For what?\" Leo asked. Oliver's eye ", after: " for a second. \"For her song. For Grandpa. Tonight is the night I have been waiting for.\"", options: ["glowed", "swam", "jumped", "slept"], answer: "glowed", zh: "“为了什么？”利奥问。奥利弗的眼睛亮了一瞬。“为了她的歌。为了爷爷。今晚是我一直在等的夜晚。”" },
          { type: "text", en: "Leo ran to tell Grandpa. Together they understood: Oliver had been keeping his last energy — not for himself, but for a gift.", zh: "利奥跑去告诉爷爷。他们一起明白了：奥利弗一直留着最后的电量——不是为了自己，而是为了一份礼物。" },
          { type: "text", en: "\"Oliver,\" Grandpa said, \"you cannot charge your battery anymore. Please save your power. There is no need for a gift.\"", zh: "“奥利弗，”爷爷说，“你的电池再也没法充电了。请省着电吧。不需要什么礼物。”" },
          { type: "spell", word: "charge", phonetic: "/tʃɑːrdʒ/", zh: "给……充电", hint: "奥利弗的电池再也无法做的事" },
          { type: "quiz", question: { en: "Why did Oliver seem broken?", zh: "奥利弗为什么看起来像坏了？" }, options: ["He was saving his power for a gift.", "He was too cold.", "He did not like Leo."], answer: 0, explain: "Oliver whispered: \"I am not broken. I am saving my power. One battery... one last dance...\"" }
        ]
      },
      {
        id: "s7",
        title: "The Dance",
        titleZh: "最后一支舞",
        flow: [
          { type: "text", en: "That night was Leo's birthday. Grandpa was quiet at the table. Then Oliver's eye glowed — bright and warm — and he began to move.", zh: "那天晚上是利奥的生日。爷爷在桌边沉默不语。然后奥利弗的眼睛亮了——明亮而温暖——他开始动了。" },
          { type: "text", en: "Oliver rolled to the old music box and touched it with his metal hand. A song came out — Grandma's song, playing for the first time in ten years.", zh: "奥利弗滚到旧音乐盒前，用金属的手碰了碰它。歌声响了起来——是奶奶的歌，十年来第一次响起。" },
          { type: "fill", before: "Oliver had repaired the music box with a small ", after: " from his own body. \"A machine can give away its parts,\" he said. \"But a friend gives away his heart.\"", options: ["screw", "cookie", "pencil", "ticket"], answer: "screw", zh: "奥利弗用自己身上的一个小螺丝修好了音乐盒。“机器可以送出零件，”他说，“但朋友送出的是他的心。”" },
          { type: "text", en: "Grandpa's eyes filled with tears. He held Oliver's hand and danced with him, slowly, around the kitchen table. Leo watched and felt his heart glow.", zh: "爷爷眼里涌满泪水。他握着奥利弗的手，和他一起在厨房桌边缓缓起舞。利奥看着，感到自己的心在发光。" },
          { type: "text", en: "When the song ended, Oliver's eye went dark. \"Happy birthday, Leo,\" he whispered. \"And thank you, my old friend.\"", zh: "歌声结束时，奥利弗的眼睛暗了下去。“生日快乐，利奥，”他轻声说，“谢谢你，我的老朋友。”" },
          { type: "text", en: "\"I will remember this dance forever,\" Grandpa said, holding Oliver close.", zh: "“我会永远记住这支舞，”爷爷说着，把奥利弗紧紧抱在怀里。" },
          { type: "spell", word: "dance", phonetic: "/dæns/", zh: "跳舞", hint: "爷爷和奥利弗在厨房桌边做的事" },
          { type: "quiz", question: { en: "What was Oliver's gift?", zh: "奥利弗的礼物是什么？" }, options: ["He fixed the music box so Grandma's song could play.", "He found Leo's lost bicycle.", "He cooked the birthday dinner."], answer: 0, explain: "Oliver repaired the music box with a screw from his own body, so Grandma's song played for the first time in ten years." }
        ]
      },
      {
        id: "s8",
        title: "A Promise in the Dark",
        titleZh: "黑暗中的承诺",
        flow: [
          { type: "text", en: "They placed Oliver back in his wooden box, under the soft grey blanket. His eye was dark — but his metal body was warm for a long, long time.", zh: "他们把奥利弗放回木箱，盖好柔软的灰毯子。他的眼睛是暗的——但他的金属身体温热了很久很久。" },
          { type: "fill", before: "Grandpa put a new note in the box: \"My best friend. Built with love, ", after: " alive by hands that remembered her.\"", options: ["kept", "eaten", "hidden", "sold"], answer: "kept", zh: "爷爷在箱子里放了一张新纸条：“我最好的朋友。用爱造就，被记得她的人们守护着。”" },
          { type: "text", en: "Leo visits the garage every day. He turns the switch, just in case. And every time, for one small second, Oliver's eye glows the softest blue.", zh: "利奥每天都会去车库。他转动开关，以防万一。而每一次，有一小瞬间，奥利弗的眼睛都会亮起最柔和的蓝光。" },
          { type: "text", en: "\"You made him with your own hands, Grandpa,\" Leo said. \"I am so proud of you.\"", zh: "“你是用双手造出他的，爷爷，”利奥说，“我为你感到骄傲。”" },
          { type: "spell", word: "proud", phonetic: "/praʊd/", zh: "自豪的", hint: "利奥对爷爷造出奥利弗的心情" },
          { type: "fill", before: "Oliver may be ", after: " now, Leo thought. But he is not gone. Friends never really go away.", options: ["still", "angry", "frozen", "lost"], answer: "still", zh: "奥利弗现在也许静止不动了，利奥想。但他没有消失。朋友永远不会真正离开。" },
          { type: "text", en: "That night, Leo saw something in Oliver's eye — a tiny picture, like a photo: a grey factory with a sign that read \"Crow's Machines\". Grandpa's eyes went wide. \"That factory... there was something hidden inside it. Something Mr. Crow himself made.\"", zh: "那天晚上，利奥在奥利弗的眼睛里看到一样东西——一幅小小的画面，像一张照片：一座灰色工厂，招牌上写着“克劳机器厂”。爷爷睁大了眼睛。“那座工厂……里面藏着一样东西。是克劳先生亲手做的。”" },
          { type: "quiz", question: { en: "What did Leo do for Oliver in the end?", zh: "最后利奥为奥利弗做了什么？" }, options: ["He visits him every day and keeps his memory alive.", "He threw the box away.", "He sold the music box."], answer: 0, explain: "Leo visits the garage every day, turns the switch, and keeps Oliver's memory and Grandpa's promise alive." },
          { type: "text", en: "Far away, in a dark factory office, a hidden box began to hum — as if it had been waiting for someone to remember it.", zh: "远处，在一间黑暗的工厂办公室里，一只藏起来的盒子开始发出嗡鸣——仿佛它一直在等有人想起它。" }
        ]
      }
    ]
  }
  });
})();
