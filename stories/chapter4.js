(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c4: {
    id: "c4",
    title: "Letters in a Bottle",
    titleZh: "瓶中信",
    emoji: "🐚",
    level: "初中级",
    words: [
      { word: "lighthouse", phonetic: "/ˈlaɪthaʊs/",    zh: "灯塔",              example: "The lighthouse guides ships home at night." },
      { word: "wave",       phonetic: "/weɪv/",         zh: "海浪",              example: "The waves carried the bottle to the shore." },
      { word: "bottle",     phonetic: "/ˈbɑːtl/",       zh: "瓶子",              example: "Inside the bottle there was a rolled letter." },
      { word: "letter",     phonetic: "/ˈletər/",       zh: "信",                example: "She read the old letter three times." },
      { word: "shore",      phonetic: "/ʃɔːr/",         zh: "海岸，岸边",        example: "The bottle washed up on the shore." },
      { word: "tide",       phonetic: "/taɪd/",         zh: "潮汐",              example: "The tide goes out and leaves wet sand." },
      { word: "drift",      phonetic: "/drɪft/",        zh: "漂流，漂",          example: "The letters drifted across the sea for years." },
      { word: "island",     phonetic: "/ˈaɪlənd/",      zh: "岛屿",              example: "The lighthouse stands on a small island." },
      { word: "storm",      phonetic: "/stɔːrm/",       zh: "暴风雨",            example: "His ship was caught in a terrible storm." },
      { word: "calm",       phonetic: "/kɑːm/",         zh: "平静的，平静",      example: "The sea looked calm and blue in the morning." },
      { word: "voyage",     phonetic: "/ˈvɔɪɪdʒ/",      zh: "航行，旅程",        example: "It has been a long voyage, Mom." },
      { word: "anchor",     phonetic: "/ˈæŋkər/",       zh: "锚；抛锚",          example: "The boat dropped its anchor near the island." },
      { word: "sunset",     phonetic: "/ˈsʌnset/",      zh: "日落",              example: "They watched the sunset from the shore." },
      { word: "return",     phonetic: "/rɪˈtɜːrn/",     zh: "返回，回来",        example: "Tom promised to return home every spring." },
      { word: "finally",    phonetic: "/ˈfaɪnəli/",     zh: "终于",              example: "He finally came home after twenty years." },
      { word: "disappear",  phonetic: "/ˌdɪsəˈpɪr/",    zh: "消失",              example: "The boat disappeared behind the grey waves." },
      { word: "wet",        phonetic: "/wet/",          zh: "湿的",              example: "The sand was wet from the morning tide." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Bottle on the Beach",
        titleZh: "沙滩上的瓶子",
        flow: [
          { type: "text", en: "Emma and her mom spent the summer by the sea, in a small white house called the Gull's Nest. Every morning, Emma walked on the beach to look for shells.", zh: "艾玛和妈妈在海边度过夏天，住在一栋叫“海鸥巢”的白色小房子里。每天早上，艾玛都在沙滩上捡贝壳。" },
          { type: "fill", before: "One morning, she saw something round and ", after: " at the water's edge — a glass bottle, covered in seaweed.", options: ["shiny", "hungry", "angry", "quiet"], answer: "shiny", zh: "一天早上，她在水边看到一样圆圆的、闪闪发光的东西——一只玻璃瓶，上面缠满海草。" },
          { type: "text", en: "Inside the bottle, there was a rolled piece of paper. It was dry and old, like it had traveled very far.", zh: "瓶子里有一卷纸。纸又干又旧，仿佛走了很远很远的路。" },
          { type: "fill", before: "Emma's hands ", after: " as she opened it. A letter. A real letter in a bottle — she had only read about those in stories.", options: ["shook", "cooked", "laughed", "sang"], answer: "shook", zh: "艾玛打开纸时手在发抖。一封信。真正的瓶中信——她只在故事里读到过这种东西。" },
          { type: "spell", word: "bottle", phonetic: "/ˈbɑːtl/", zh: "瓶子", hint: "她在水边发现的那个缠满海草的东西" },
          { type: "quiz", question: { en: "What did Emma find on the beach?", zh: "艾玛在沙滩上发现了什么？" }, options: ["A glass bottle with a letter inside.", "A sea turtle.", "A bag of gold."], answer: 0, explain: "At the water's edge, Emma found a glass bottle covered in seaweed — with a rolled letter inside." }
        ]
      },
      {
        id: "s2",
        title: "The Old Letter",
        titleZh: "旧信",
        flow: [
          { type: "text", en: "The letter was written in careful handwriting. \"My dearest Ada,\" it began. \"It has been twenty years. I think of you every night, under the lighthouse light.\"", zh: "信是用工整的笔迹写成的。“我最亲爱的艾达，”信的开头写道，“二十年了。每个夜晚，在灯塔的光下，我都会想起你。”" },
          { type: "fill", before: "\"Mom!\" Emma called. \"Who is Ada? And who wrote this ", after: "?\" Mom read it and shook her head. \"I do not know. But we should ask the old woman at the Gull's Nest — she owns this house.\"", options: ["letter", "button", "window", "basket"], answer: "letter", zh: "“妈妈！”艾玛喊道，“艾达是谁？这封信是谁写的？”妈妈读了一遍，摇摇头。“我不知道。但我们可以问问海鸥巢的那位老奶奶——这栋房子是她的。”" },
          { type: "text", en: "At the bottom of the letter, there was a small drawing: a ship, a lighthouse, and a single star. Under the drawing: \"From your son, Tom.\"", zh: "信的底部有一幅小画：一艘船、一座灯塔和一颗孤星。画下面写着：“你的儿子，汤姆。”" },
          { type: "fill", before: "\"Your son,\" Emma read again. \"So Ada's son wrote this ", after: " ago and never...\" She stopped. Mom's face went soft and sad.", options: ["years", "minutes", "seconds", "hours"], answer: "years", zh: "“你的儿子，”艾玛又读了一遍，“所以艾达的儿子在很多年前写了这封信，然后……”她停住了。妈妈的脸变得温柔而悲伤。" },
          { type: "spell", word: "letter", phonetic: "/ˈletər/", zh: "信", hint: "瓶子里装的那张卷起来的纸" },
          { type: "quiz", question: { en: "Who wrote the letter in the bottle?", zh: "瓶中信是谁写的？" }, options: ["Ada's son, Tom.", "Emma's mom.", "A sea captain Emma did not know."], answer: 0, explain: "At the bottom of the letter it said: \"From your son, Tom.\" — Ada's son wrote it." }
        ]
      },
      {
        id: "s3",
        title: "Grandma Ada",
        titleZh: "老奶奶艾达",
        flow: [
          { type: "text", en: "Mrs. Ada was an old woman with white hair and warm eyes. She kept the little house clean and made the best fish soup in the town.", zh: "艾达奶奶是一位白发慈祥的老人。她把小房子收拾得干干净净，还会做全镇最好喝的鱼汤。" },
          { type: "fill", before: "When Emma gave her the bottle, Ada's hands began to ", after: ". She held the letter like it was made of gold.", options: ["tremble", "fly", "burn", "ring"], answer: "tremble", zh: "当艾玛把瓶子递给艾达奶奶时，她的手开始发抖。她捧着那封信，像捧着金子一样。" },
          { type: "text", en: "\"My Tom,\" she whispered. \"My Tom wrote this twenty years ago... and I never got it. The sea kept it all this time.\"", zh: "“我的汤姆，”她低语道，“我的汤姆二十年前写了这封信……而我从未收到。大海一直替我保管着它。”" },
          { type: "choice", speaker: "Ada", speakerZh: "艾达奶奶", prompt: { en: "\"Who is Tom?\" Emma asked gently. Ada sat down slowly. \"He is my son. He sailed away when he was twenty-two and never came back.\"", zh: "“汤姆是谁？”艾玛轻声问。艾达奶奶慢慢坐下。“他是我儿子。他二十二岁出海，再也没有回来。”" }, options: [
            { text: "\"Can you tell me about him?\"", zh: "“你能跟我讲讲他吗？”" },
            { text: "\"I am sorry. Do you want the letter back?\"", zh: "“对不起。你想收回这封信吗？”" },
            { text: "\"Maybe he is still alive somewhere.\"", zh: "“也许他还在某个地方活着。”" }
          ], branches: [
            [ { type: "text", en: "Ada smiled a sad smile. \"He loved the sea. He could name every star from our porch.\"", zh: "艾达奶奶露出悲伤的微笑。“他热爱大海。他能从门廊上叫出每一颗星星的名字。”" } ],
            [ { type: "text", en: "\"Keep it a little longer,\" she said. \"I have not finished reading it yet. I may never finish.\"", zh: "“你再拿一会儿吧，”她说，“我还没读完呢。也许我永远也读不完。”" } ],
            [ { type: "text", en: "Ada looked out at the sea. \"Twenty years,\" she said. \"I have hoped that every single day.\"", zh: "艾达奶奶望着大海。“二十年了，”她说，“每一天我都在这样希望。”" } ]
          ] },
          { type: "text", en: "Outside, the waves came in and out, soft and slow, like they were listening.", zh: "窗外，海浪一进一出，温柔而缓慢，仿佛在倾听。" },
          { type: "spell", word: "wave", phonetic: "/weɪv/", zh: "海浪", hint: "窗外一进一出的那些" },
          { type: "quiz", question: { en: "How did Ada feel when she got the letter?", zh: "收到信时，艾达奶奶有什么感受？" }, options: ["Her hands trembled and she held it like gold.", "She threw it away.", "She laughed loudly."], answer: 0, explain: "When Emma gave her the bottle, Ada's hands began to tremble — she held the letter like it was made of gold." }
        ]
      },
      {
        id: "s4",
        title: "The Story of Tom",
        titleZh: "汤姆的故事",
        flow: [
          { type: "text", en: "Ada told them the story. \"Tom worked on a big ship. He sent me a letter every month. Then, one year, the letters stopped.\"", zh: "艾达奶奶讲起了往事。“汤姆在一艘大船上工作。他每个月给我寄一封信。然后有一年，信断了。”" },
          { type: "fill", before: "\"The ", after: " came,\" Ada said quietly. \"His ship was caught in it, near the Grey Islands. They searched for weeks. They found the lifeboat — empty.\"", options: ["storm", "sunset", "summer", "sugar"], answer: "storm", zh: "“暴风雨来了，”艾达奶奶轻声说，“他的船在灰岛附近被卷了进去。他们搜寻了好几周。他们找到了救生艇——是空的。”" },
          { type: "text", en: "\"The sea took my son,\" Ada said. \"Or so they told me. For twenty years, I have watched the horizon and waited.\"", zh: "“大海带走了我的儿子，”艾达奶奶说，“或者说，他们是这么告诉我的。二十年来，我一直望着海平线等待。”" },
          { type: "fill", before: "Emma looked out of the window. The sea looked so ", after: " today — it was hard to believe it had taken anyone.", options: ["calm", "angry", "dark", "cold"], answer: "calm", zh: "艾玛望向窗外。今天的海看起来那么平静——很难相信它曾带走任何人。" },
          { type: "text", en: "\"But if his letters were in bottles,\" Emma said slowly, \"maybe they never reached the shore... until today.\"", zh: "“但如果他的信装在瓶子里，”艾玛慢慢说，“也许它们一直没有到过岸边……直到今天。”" },
          { type: "spell", word: "shore", phonetic: "/ʃɔːr/", zh: "海岸，岸边", hint: "瓶子漂到的地方" },
          { type: "quiz", question: { en: "What did people believe happened to Tom?", zh: "人们相信汤姆遭遇了什么？" }, options: ["His ship was caught in a storm and he was lost at sea.", "He moved to the city.", "He became a singer."], answer: 0, explain: "Ada said: \"His ship was caught in the storm, near the Grey Islands. They found the lifeboat — empty.\"" }
        ]
      },
      {
        id: "s5",
        title: "The Second Bottle",
        titleZh: "第二封信",
        flow: [
          { type: "text", en: "A week later, Emma found a second bottle — washed up right in front of the Gull's Nest. This letter was newer. \"Dear Ada, I am still here. I watch your light from my island. — Tom\"", zh: "一周后，艾玛发现了第二个瓶子——正好冲到了“海鸥巢”门前。这封信更新。“亲爱的艾达，我还在这里。我在我的岛上望着你的灯光。——汤姆”" },
          { type: "fill", before: "Emma ran all the way to Ada's house, the bottle ", after: " in her hands. \"Ada! Another one! Tom wrote it — he is ALIVE!\"", options: ["wet", "dry", "clean", "warm"], answer: "wet", zh: "艾玛一路跑回艾达奶奶家，湿漉漉的瓶子握在手里。“艾达奶奶！又一封！汤姆写的——他还活着！”" },
          { type: "text", en: "Ada read the letter three times. Her eyes were full of tears and light. \"Twenty years,\" she said. \"He was alive all this time. He was out there, watching my light.\"", zh: "艾达奶奶把信读了三遍。她的眼里满是泪水和光芒。“二十年，”她说，“他一直活着。他就在那里，望着我的灯光。”" },
          { type: "text", en: "At the bottom of the new letter: a small map — a dot on the sea, next to a tiny lighthouse. \"The Gull Light,\" Ada said. \"The lighthouse on Gull Island.\"", zh: "新信的底部：一幅小地图——海上的一个小点，旁边画着一座小小的灯塔。“海鸥之光，”艾达奶奶说，“海鸥岛上的灯塔。”" },
          { type: "fill", before: "\"He is the ", after: " of that lighthouse,\" Ada whispered. \"My son... has been keeping ships safe all these years.\"", options: ["guard", "cook", "driver", "teacher"], answer: "guard", zh: "“他是那座灯塔的守护者，”艾达奶奶低语道，“我的儿子……这些年一直在守护船只的安全。”" },
          { type: "text", en: "Emma looked at the map. \"Can we visit the island?\" she asked. \"If we take a boat, we can reach Gull Island tomorrow.\"", zh: "艾玛看着地图。“我们能去那座岛吗？”她问，“如果我们坐船，明天就能到海鸥岛。”" },
          { type: "spell", word: "island", phonetic: "/ˈaɪlənd/", zh: "岛屿", hint: "灯塔所在的那座岛" },
          { type: "quiz", question: { en: "What was the second letter about?", zh: "第二封信说了什么？" }, options: ["Tom is alive and he keeps the lighthouse on Gull Island.", "Tom is coming home tomorrow.", "Tom lost the lighthouse."], answer: 0, explain: "The new letter said: \"I am still here. I watch your light from my island.\" — with a map showing the Gull Light on Gull Island." }
        ]
      },
      {
        id: "s6",
        title: "The Lighthouse Keeper",
        titleZh: "灯塔守望员",
        flow: [
          { type: "text", en: "In the morning, the sea was calm and the sky was clear. Ada, Emma, and Mom took a small boat across the blue water. Gull Island was small and green, with one white lighthouse on top.", zh: "清晨，海面平静，天空晴朗。艾达奶奶、艾玛和妈妈坐小船穿过碧蓝的海面。海鸥岛又小又绿，岛顶立着一座白色灯塔。" },
          { type: "fill", before: "They climbed the rocky path. At the top of the lighthouse, a man in a grey coat was ", after: " the light for the night.", options: ["polishing", "eating", "sleeping", "counting"], answer: "polishing", zh: "他们爬上石头小路。灯塔顶上，一个穿灰色外套的男人正在擦拭夜里用的灯光。" },
          { type: "text", en: "The man turned around. He had Ada's eyes. For a long moment, nobody spoke. Then Ada said, \"Tom.\"", zh: "男人转过身来。他有一双艾达奶奶的眼睛。很长一段时间，没人说话。然后艾达奶奶说：“汤姆。”" },
          { type: "choice", speaker: "Tom", speakerZh: "汤姆", prompt: { en: "\"Mom...\" Tom's voice broke. \"I am so sorry. I lost the family boat in the storm, and I was too ashamed to come home. So I stayed here, and I wrote to you every year — and threw the letters into the sea.\"", zh: "“妈……”汤姆的声音哽咽了。“对不起。我在暴风雨中弄丢了家里的船，羞于回家。所以我留在了这里，每年给你写信——然后把信扔进海里。”" }, options: [
            { text: "\"I forgive you, my son. Come home.\"", zh: "“我原谅你，我的儿子。回家吧。”" },
            { text: "\"Why did you never tell me you were alive?\"", zh: "“你为什么从不告诉我你还活着？”" },
            { text: "\"You can start again. The sea can wait.\"", zh: "“你可以重新开始。大海可以等。”" }
          ], branches: [
            [ { type: "text", en: "Tom fell to his knees and held her hands. \"Thank you, Mom. I have waited twenty years to hear that.\"", zh: "汤姆跪下来，握住她的手。“谢谢你，妈。这句话我等了二十年。”" } ],
            [ { type: "text", en: "\"I wrote to you every year,\" Tom said. \"But I never sent them. I was afraid you would see what I had become.\"", zh: "“我每年都给你写信，”汤姆说，“但我从没寄出过。我怕你看到我现在的样子。”" } ],
            [ { type: "text", en: "\"The sea took our boat,\" Tom said. \"But it also brought your letters home. Now I know — the sea has forgiven me.\"", zh: "“大海带走了我们的船，”汤姆说，“但它也把信送回了家。现在我知道——大海已经原谅我了。”" } ]
          ] },
          { type: "text", en: "\"It has been a long voyage, Mom,\" Tom said. \"But every night, I watched your light from the Gull's Nest — and it guided me home.\"", zh: "“这是一段漫长的航行，妈，”汤姆说，“但每个夜晚，我都从海鸥巢望着你的灯光——是它指引我回家。”" },
          { type: "spell", word: "voyage", phonetic: "/ˈvɔɪɪdʒ/", zh: "航行，旅程", hint: "汤姆这二十年走过的漫长旅程" },
          { type: "quiz", question: { en: "Why did Tom stay on the island?", zh: "汤姆为什么留在了岛上？" }, options: ["He lost the family boat in the storm and was too ashamed to come home.", "He liked fishing too much.", "He forgot the way home."], answer: 0, explain: "Tom said: \"I lost the family boat in the storm, and I was too ashamed to come home. So I stayed here.\"" }
        ]
      },
      {
        id: "s7",
        title: "The Answer",
        titleZh: "回信",
        flow: [
          { type: "text", en: "Tom took them up the lighthouse stairs. Inside, the walls were covered with letters — hundreds of them, dry and yellow. \"Every year, one more,\" he said. \"For you, Mom.\"", zh: "汤姆带他们登上灯塔的楼梯。里面，墙上贴满了信——成百上千封，又干又黄。“每年多一封，”他说，“都是给你的，妈。”" },
          { type: "fill", before: "Ada touched the letters with her ", after: " hand. \"Twenty years of letters,\" she said. \"And I never heard a single one.\"", options: ["old", "new", "wet", "soft"], answer: "old", zh: "艾达奶奶用苍老的手抚摸着那些信。“二十年的信，”她说，“我竟一封都没听到。”" },
          { type: "text", en: "\"No more bottles,\" Tom said. \"This year, I will bring the letters home myself.\"", zh: "“不再用瓶子了，”汤姆说，“今年，我要亲自把信带回家。”" },
          { type: "fill", before: "That night, they sat on the ", after: " and watched the sun go down — the orange light touching the water like paint.", options: ["shore", "mountain", "desert", "street"], answer: "shore", zh: "那天晚上，他们坐在岸边看太阳落山——橙色的光像颜料一样染在水面上。" },
          { type: "text", en: "Tom looked at his mother. \"I will return to Gull Island to keep the light,\" he said. \"But every spring, I will come home for your birthday.\"", zh: "汤姆看着母亲。“我会回到海鸥岛继续守灯，”他说，“但每年春天，我都会回家为你过生日。”" },
          { type: "spell", word: "return", phonetic: "/rɪˈtɜːrn/", zh: "返回，回来", hint: "汤姆每年春天对母亲做的事" },
          { type: "quiz", question: { en: "What did Tom promise?", zh: "汤姆承诺了什么？" }, options: ["To come home every spring for his mother's birthday.", "To stop writing letters.", "To sell the lighthouse."], answer: 0, explain: "Tom said: \"Every spring, I will come home for your birthday.\"" }
        ]
      },
      {
        id: "s8",
        title: "When the Tide is Bright",
        titleZh: "潮水最亮时",
        flow: [
          { type: "text", en: "On the last day of summer, Emma walked to the beach one more time. The tide was going out, leaving wet sand and tiny shells.", zh: "夏天最后一天，艾玛又走了一次海滩。潮水正在退去，留下湿漉漉的沙子和细小的贝壳。" },
          { type: "fill", before: "She found one more bottle — but this one was new and dry, with no ", after: " on it. Inside: a white paper flower and two words: \"Thank you.\"", options: ["water", "sand", "clouds", "glass"], answer: "water", zh: "她又找到一个瓶子——但这个是新的、干的，上面没有水痕。里面：一朵白纸花和两个字：“谢谢你。”" },
          { type: "text", en: "Ada watched from the window. She waved — and beside her, in the golden light of the sunset, stood Tom. He was home.", zh: "艾达奶奶从窗口望着。她挥手——在她身边，在金色夕阳的光里，站着汤姆。他回家了。" },
          { type: "fill", before: "\"The sea kept his letters for twenty years,\" Ada said to Emma. \"And then it sent you to bring them home. Thank you, ", after: ".\"", options: ["sailor", "chef", "farmer", "builder"], answer: "sailor", zh: "“大海替汤姆保存了二十年的信，”艾达奶奶对艾玛说，“然后它派你把信带回了家。谢谢你，小水手。”" },
          { type: "text", en: "Emma smiled. \"So he finally came home,\" she said. \"The sea gave him back.\"", zh: "艾玛笑了。“所以他终于回家了，”她说，“大海把他还回来了。”" },
          { type: "spell", word: "finally", phonetic: "/ˈfaɪnəli/", zh: "终于", hint: "汤姆在漂泊二十年后做的事——回家了" },
          { type: "quiz", question: { en: "What happened at the end of the story?", zh: "故事结尾发生了什么？" }, options: ["Tom finally came home to Ada.", "Emma found treasure.", "They moved away from the sea."], answer: 0, explain: "Ada waved from the window — and beside her, in the sunset light, stood Tom. He was finally home." },
          { type: "text", en: "That night, Emma found a small drawing under her door: a ship with one glowing window, and a note: \"The Dawn will return when the tide is brightest. Wait for me — T.\"", zh: "那天晚上，艾玛在门下发现一幅小画：一艘亮着一扇窗的船，还有一张字条：“潮水最亮的时候，‘黎明号’会归来。等我。——T”" },
          { type: "text", en: "Far out at sea, a light blinked once — and this time, the letter was not for Ada.", zh: "远处的海面上，一盏灯闪了一下——而这一次，这封信不是写给艾达的。" }
        ]
      }
    ]
  }
  });
})();
