(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c5: {
    id: "c5",
    title: "The Secret Recipe",
    titleZh: "秘密配方",
    emoji: "🍪",
    level: "初中级",
    words: [
      { word: "recipe",     phonetic: "/ˈresəpi/",      zh: "食谱，配方",        example: "Grandma's cookie recipe is the best in town." },
      { word: "bake",       phonetic: "/beɪk/",         zh: "烘焙，烤",          example: "We bake cookies every Saturday." },
      { word: "oven",       phonetic: "/ˈʌvn/",         zh: "烤箱",              example: "The cookies came out of the oven golden and warm." },
      { word: "flour",      phonetic: "/ˈflaʊər/",      zh: "面粉",              example: "Mix the flour and sugar in a big bowl." },
      { word: "sugar",      phonetic: "/ˈʃʊɡər/",       zh: "糖",                example: "Add two cups of sugar to the butter." },
      { word: "butter",     phonetic: "/ˈbʌtər/",       zh: "黄油",              example: "The butter must be soft and yellow." },
      { word: "dough",      phonetic: "/doʊ/",          zh: "面团",              example: "Roll the dough into small balls." },
      { word: "cookie",     phonetic: "/ˈkʊki/",        zh: "饼干",              example: "The golden cookies smelled like cinnamon." },
      { word: "taste",      phonetic: "/teɪst/",        zh: "味道；品尝",        example: "The cookies taste sweet and a little salty." },
      { word: "smell",      phonetic: "/smel/",         zh: "气味；闻起来",      example: "The kitchen smelled of sugar and happy afternoons." },
      { word: "contest",    phonetic: "/ˈkɑːntest/",    zh: "比赛，竞赛",        example: "The bake contest happens every autumn." },
      { word: "prize",      phonetic: "/praɪz/",        zh: "奖品，奖金",        example: "The winner gets a shiny silver bowl." },
      { word: "ingredient", phonetic: "/ɪnˈɡriːdiənt/", zh: "配料，原料",        example: "The secret ingredient is a pinch of salt." },
      { word: "mix",        phonetic: "/mɪks/",         zh: "混合，搅拌",        example: "Mix the dough until it is smooth." },
      { word: "pinch",      phonetic: "/pɪntʃ/",        zh: "一小撮，捏",        example: "A pinch of salt makes sweet things sweeter." },
      { word: "golden",     phonetic: "/ˈɡoʊldən/",     zh: "金黄色的",          example: "The cookies came out golden and crisp." },
      { word: "winner",     phonetic: "/ˈwɪnər/",       zh: "获胜者",            example: "The winner of the contest was Amy and Ben." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Big Contest",
        titleZh: "大赛公告",
        flow: [
          { type: "text", en: "Every autumn, the little town of Maple Hill held its biggest event: the Great Bake-Off. Bakers from every street brought their best cookies and cakes.", zh: "每年秋天，枫丘小镇都会举办最盛大的活动：烘焙大赛。各条街上的烘焙师都会带来他们最好的饼干和蛋糕。" },
          { type: "fill", before: "The ", after: " for the winner was a shiny silver bowl and a whole year of being the town's star baker.", options: ["prize", "storm", "house", "letter"], answer: "prize", zh: "获胜者的奖品是一个闪亮的银碗，以及一整年小镇明星烘焙师的称号。" },
          { type: "text", en: "\"We should enter,\" said Amy. \"We are only twelve and eleven,\" said her brother Ben. \"Mr. Crunch has won five years in a row!\"", zh: "“我们应该参赛，”艾米说。“我们才十二岁和十一岁，”弟弟本说，“而克朗奇先生已经连赢五年了！”" },
          { type: "fill", before: "\"So?\" Amy smiled. \"We have something Mr. Crunch does not have — Grandma's ", after: ".\"", options: ["recipe", "garden", "bicycle", "map"], answer: "recipe", zh: "“那又怎样？”艾米笑了，“我们有克朗奇先生没有的东西——奶奶的配方。”" },
          { type: "text", en: "Amy took Ben's hand. \"Come on. This year, the contest is ours.\"", zh: "艾米拉起本的手。“走吧。今年的比赛是我们的。”" },
          { type: "spell", word: "contest", phonetic: "/ˈkɑːntest/", zh: "比赛，竞赛", hint: "镇上每年秋天举办的活动" },
          { type: "quiz", question: { en: "What was the prize for winning the Bake-Off?", zh: "赢得烘焙大赛的奖品是什么？" }, options: ["A shiny silver bowl and a year as the town's star baker.", "A new bicycle.", "A trip to the sea."], answer: 0, explain: "The prize was a shiny silver bowl and a whole year of being the town's star baker." }
        ]
      },
      {
        id: "s2",
        title: "Grandma's Recipe",
        titleZh: "奶奶的配方",
        flow: [
          { type: "text", en: "In the attic, in an old tin box, they found Grandma's recipe book. It was yellow with age and smelled of sugar and happy afternoons.", zh: "在阁楼的一只旧铁盒里，他们找到了奶奶的食谱书。书页泛黄，散发着糖和快乐午后的气息。" },
          { type: "fill", before: "The cookie recipe was on page three. \"Golden ", after: ",\" it said — \"with a whisper of cinnamon.\"", options: ["cookies", "flowers", "stones", "clouds"], answer: "cookies", zh: "饼干配方在第三页。“金黄色饼干，”上面写着——“加一丝肉桂的香气。”" },
          { type: "text", en: "\"Grandma won the Bake-Off six times with this recipe,\" Amy said. \"If we follow it exactly, we can win too.\"", zh: "“奶奶靠这个配方赢过六次烘焙大赛，”艾米说，“如果我们完全照着做，我们也能赢。”" },
          { type: "text", en: "But at the bottom of the page, in Grandma's round handwriting: \"The recipe is not complete. It needs one more thing — and that thing cannot be bought.\"", zh: "但页面底部，奶奶圆圆的手迹写着：“这个配方并不完整。它还差一样东西——而那样东西是买不到的。”" },
          { type: "fill", before: "Ben scratched his head. \"What ", after: " does a cookie need that you cannot buy?\" Amy did not know either.", options: ["ingredient", "telephone", "picture", "cousin"], answer: "ingredient", zh: "本挠挠头。“有什么配料是买不到的？”艾米也不知道。" },
          { type: "text", en: "Amy measured the flour, sugar, and butter. \"We will figure it out,\" she said. \"Grandma left us a puzzle.\"", zh: "艾米量好面粉、糖和黄油。“我们会解出来的，”她说，“奶奶给我们留了一个谜。”" },
          { type: "spell", word: "flour", phonetic: "/ˈflaʊər/", zh: "面粉", hint: "艾米量好的三种材料之一" },
          { type: "quiz", question: { en: "What did Grandma write at the bottom of the recipe?", zh: "奶奶在配方底部写了什么？" }, options: ["The recipe needs one more thing that cannot be bought.", "The recipe was a joke.", "Use less sugar."], answer: 0, explain: "Grandma wrote: \"The recipe is not complete. It needs one more thing — and that thing cannot be bought.\"" }
        ]
      },
      {
        id: "s3",
        title: "The Secret Ingredient",
        titleZh: "秘密配料",
        flow: [
          { type: "text", en: "They baked the cookies exactly like the recipe: flour, sugar, butter, eggs, and a whisper of cinnamon. The kitchen smelled wonderful.", zh: "他们完全照着配方烘焙：面粉、糖、黄油、鸡蛋，还有一丝肉桂。厨房里香气四溢。" },
          { type: "fill", before: "Amy took one from the ", after: " and bit it. \"Hmm... good,\" she said. \"But not great. It is missing the secret ingredient.\"", options: ["oven", "fridge", "garden", "river"], answer: "oven", zh: "艾米从烤箱里拿了一块咬了一口。“嗯……还不错，”她说，“但不够好。还缺那个秘密配料。”" },
          { type: "text", en: "\"Maybe Grandma meant love?\" Ben said. \"Everyone says that in storybooks.\" Amy shook her head. \"Grandma was not a storybook. She was a baker.\"", zh: "“也许奶奶指的是爱？”本说，“故事书里都这么写。”艾米摇摇头。“奶奶不是故事书。她是烘焙师。”" },
          { type: "choice", speaker: "Amy", speakerZh: "艾米", prompt: { en: "\"So what is the secret?\" Ben asked. \"We have the recipe, but the cookies are not good enough. What do we do?\"", zh: "“那秘密到底是什么？”本问，“我们有配方，但饼干就是不够好。我们该怎么办？”" }, options: [
            { text: "Ask Mr. Crunch for advice.", zh: "去向克朗奇先生请教。" },
            { text: "Study Grandma's old photos and notes again.", zh: "再仔细研究奶奶的旧照片和笔记。" },
            { text: "Keep baking the same cookies and hope.", zh: "继续烤同样的饼干，碰碰运气。" }
          ], branches: [
            [ { type: "text", en: "Ben looked doubtful. \"Mr. Crunch? He would never share his secrets. But... maybe he will share his opinions.\"", zh: "本一脸怀疑。“克朗奇先生？他绝不会分享秘密。但……也许他会给点意见。”" } ],
            [ { type: "text", en: "Amy opened Grandma's old photo album. On every page, Grandma was baking — with children, with friends, always smiling.", zh: "艾米翻开奶奶的旧相册。每一页上，奶奶都在烘焙——和孩子们，和朋友，总是笑着。" } ],
            [ { type: "text", en: "\"Hope is not a plan,\" Amy sighed. \"But it is better than giving up. Tonight, we bake again.\"", zh: "“希望不是计划，”艾米叹气，“但总比放弃好。今晚，我们再烤一次。”" } ]
          ] },
          { type: "text", en: "Amy looked at Grandma's old photo. In the picture, Grandma was smiling at a whole table of happy children.", zh: "艾米看着奶奶的旧照片。照片里，奶奶正对着一桌子开心的孩子微笑。" },
          { type: "fill", before: "She put her hand on the ", after: " and closed her eyes. \"Think, Grandma. What did you do that we did not?\"", options: ["dough", "pillow", "shelf", "door"], answer: "dough", zh: "她把手放在面团上，闭上眼睛。“想想看，奶奶。你做了什么我们没做的事？”" },
          { type: "spell", word: "dough", phonetic: "/doʊ/", zh: "面团", hint: "艾米把手放在上面、闭上眼睛的东西" },
          { type: "quiz", question: { en: "How did the cookies taste without the secret?", zh: "没有秘密配料时饼干味道如何？" }, options: ["Good but not great.", "Terrible and burnt.", "Too hot to eat."], answer: 0, explain: "Amy said: \"Hmm... good. But not great. It is missing the secret ingredient.\"" }
        ]
      },
      {
        id: "s4",
        title: "The Snooping Rival",
        titleZh: "偷看的对手",
        flow: [
          { type: "text", en: "The next morning, Amy carried the recipe to school to show her friends. On the way, she stopped at Mr. Crunch's bakery to buy a cake for Mom.", zh: "第二天早上，艾米带着配方去学校给朋友们看。路上，她顺便在克朗奇先生的面包店给妈妈买蛋糕。" },
          { type: "text", en: "Mr. Crunch smiled with all his teeth. \"A recipe for the Bake-Off, little one? Let me see!\" Before Amy could hide it, his eyes read the page like a hungry fox.", zh: "克朗奇先生咧嘴笑了。“这是烘焙大赛的配方吗，小家伙？让我看看！”艾米还没来得及藏起配方，他的眼睛就像饿狐狸一样扫完了整页。" },
          { type: "fill", before: "That night, Amy could not ", after: ". \"He saw the recipe,\" she told Ben. \"He read every word.\"", options: ["sleep", "swim", "sing", "paint"], answer: "sleep", zh: "那天晚上，艾米睡不着。“他看到了配方，”她对本说，“他读完了每一个字。”" },
          { type: "text", en: "\"So what?\" Ben said. \"We still have the original paper. And he does not have the secret ingredient either.\"", zh: "“那又怎样？”本说，“我们还有原始纸张。而且他也没有那个秘密配料。”" },
          { type: "text", en: "But when Amy opened the tin box, the paper was gone. Only the smell of old paper and cinnamon was left.", zh: "但当艾米打开铁盒时，纸不见了。只剩下旧纸和肉桂的气味。" },
          { type: "spell", word: "smell", phonetic: "/smel/", zh: "气味；闻起来", hint: "铁盒里只剩下的一样东西" },
          { type: "quiz", question: { en: "What happened at Mr. Crunch's bakery?", zh: "在克朗奇先生的面包店发生了什么？" }, options: ["Mr. Crunch read their recipe.", "Mr. Crunch gave them free cookies.", "Mr. Crunch closed his shop."], answer: 0, explain: "Before Amy could hide it, Mr. Crunch's eyes read the whole page — he read every word of the recipe." }
        ]
      },
      {
        id: "s5",
        title: "A Stolen Recipe?",
        titleZh: "配方不见了",
        flow: [
          { type: "text", en: "\"He stole it!\" Ben cried. \"Mr. Crunch took the recipe!\" Amy shook her head. \"No... I put the paper back in the tin. I am sure.\"", zh: "“他偷走了！”本喊道，“克朗奇先生拿走了配方！”艾米摇摇头。“不……我把纸放回铁盒了。我很确定。”" },
          { type: "fill", before: "They searched the whole house — under the bed, behind the books, inside the ", after: ". The recipe was nowhere.", options: ["kitchen", "ocean", "school", "market"], answer: "kitchen", zh: "他们找遍了整个家——床底下、书后面、厨房里。配方哪儿也没有。" },
          { type: "text", en: "\"Without the paper, we cannot even bake!\" Ben sat on the floor, his face in his hands. \"The contest is tomorrow.\"", zh: "“没有纸，我们连烤都没法烤！”本坐在地板上，双手捂着脸。“比赛就在明天。”" },
          { type: "fill", before: "Amy picked up Grandma's photo. On the back, in tiny letters: \"If the recipe is lost, do not be ", after: ". Turn the paper over.\"", options: ["worried", "hungry", "sleepy", "shy"], answer: "worried", zh: "艾米拿起奶奶的照片。照片背面，一行小字写着：“如果配方丢了，别担心。把纸翻过来。”" },
          { type: "choice", speaker: "Amy", speakerZh: "艾米", prompt: { en: "\"Turn the paper over?\" Amy looked at the photo. Behind the glass, there was a thin white sheet — the recipe, hiding behind the photo!", zh: "“把纸翻过来？”艾米看着照片。玻璃后面，有一张薄薄的白纸——配方就藏在照片后面！" }, options: [
            { text: "\"Grandma hid it behind the photo!\"", zh: "“奶奶把配方藏在照片后面了！”" },
            { text: "\"But this sheet is only half the recipe.\"", zh: "“但这张纸只有配方的一半。”" },
            { text: "\"There is a note: 'the last line is invisible'.\"", zh: "“有一行注释：‘最后一行是隐形的’。”" }
          ], branches: [
            [ { type: "text", en: "Amy carefully pulled the sheet out from behind the photo. It was dusty, but it was the whole recipe.", zh: "艾米小心地把纸从照片后面抽出来。纸上有灰，但这是完整的配方。" } ],
            [ { type: "text", en: "\"Only half?\" Ben looked at the paper. \"Then where is the rest?\" Amy smiled. \"Maybe we have to find it the way Grandma intended.\"", zh: "“只有一半？”本看着纸，“那另一半在哪？”艾米笑了。“也许我们要按奶奶设计的方式去找。”" } ],
            [ { type: "text", en: "\"Invisible?\" Ben's eyes went wide. \"Like the lemon-juice letters in my detective book!\"", zh: "“隐形？”本的眼睛瞪圆了，“就像我侦探书里的柠檬汁密信！”" } ]
          ] },
          { type: "text", en: "Amy pulled the sheet out. \"Grandma hid it,\" she said. \"Now let us mix the dough and win.\"", zh: "艾米抽出那张纸。“奶奶把它藏起来了，”她说，“现在我们搅好面团去赢吧。”" },
          { type: "spell", word: "mix", phonetic: "/mɪks/", zh: "混合，搅拌", hint: "艾米准备对面团做的事" },
          { type: "quiz", question: { en: "Where was the recipe hiding?", zh: "配方藏在哪里？" }, options: ["Behind Grandma's photo in the frame.", "In the oven.", "In Mr. Crunch's bakery."], answer: 0, explain: "Behind the glass of the photo frame, there was a thin white sheet — the recipe, hiding behind Grandma's photo." }
        ]
      },
      {
        id: "s6",
        title: "The Invisible Line",
        titleZh: "隐形的一行字",
        flow: [
          { type: "text", en: "They baked again. Same flour, same sugar, same butter. Amy bit a cookie and shook her head. \"Still not great. The secret ingredient is really a mystery.\"", zh: "他们又烤了一次。同样的面粉、同样的糖、同样的黄油。艾米咬了一口饼干，摇摇头。“还是不够好。这个秘密配料真是个谜。”" },
          { type: "fill", before: "Then Ben held the paper up to the ", after: ". \"Wait... there is something here. A line of small dots at the bottom!\"", options: ["light", "floor", "water", "wind"], answer: "light", zh: "然后本把纸举到灯光前。“等等……这里有点东西。底部有一排小点点！”" },
          { type: "text", en: "They held the paper over the warm lamp. Slowly, like magic, a yellow line appeared — written in lemon juice, the old trick of invisible ink.", zh: "他们把纸放在温暖的灯上。慢慢地，像变魔术一样，一行黄色的字显现出来——用柠檬汁写的，那是古老的隐形墨水把戏。" },
          { type: "fill", before: "It said: \"The secret ingredient is a ", after: " of salt. Salt wakes up the sugar. Salt makes sweet things taste sweeter.\"", options: ["pinch", "drop", "cup", "bag"], answer: "pinch", zh: "上面写着：“秘密配料是一小撮盐。盐唤醒糖的甜味。盐让甜的东西更甜。”" },
          { type: "text", en: "\"A pinch of salt!\" Amy laughed. \"Grandma hid it in invisible ink — so nobody could ever steal the whole recipe.\"", zh: "“一小撮盐！”艾米笑了，“奶奶用隐形墨水藏起它——这样谁也偷不走完整的配方。”" },
          { type: "text", en: "They baked the cookies one more time. When they came out of the oven, they were golden, crisp, and perfect.", zh: "他们又烤了一次饼干。饼干出炉时，金黄、酥脆、完美。" },
          { type: "spell", word: "golden", phonetic: "/ˈɡoʊldən/", zh: "金黄色的", hint: "加了盐之后的饼干出炉时的颜色" },
          { type: "quiz", question: { en: "How did Grandma hide the secret ingredient?", zh: "奶奶是怎么藏起秘密配料的？" }, options: ["In invisible ink made of lemon juice.", "In a locked box.", "Inside the cookie itself."], answer: 0, explain: "They held the paper over the lamp and a yellow line appeared — written in lemon juice, the old trick of invisible ink." }
        ]
      },
      {
        id: "s7",
        title: "The Bake-Off",
        titleZh: "决赛现场",
        flow: [
          { type: "text", en: "On the day of the Bake-Off, the town square smelled of sugar and excitement. Mr. Crunch stood behind his table, smiling like a king.", zh: "烘焙大赛当天，镇广场弥漫着糖和兴奋的气息。克朗奇先生站在自己的桌后，笑得像个国王。" },
          { type: "fill", before: "\"I have a secret recipe of my own this year,\" he said loudly. \"The best ", after: " in Maple Hill will wear my name.\"", options: ["cookie", "pear", "hat", "boot"], answer: "cookie", zh: "“今年我有自己的秘密配方，”他大声说，“枫丘最好的饼干将冠上我的名字。”" },
          { type: "text", en: "Amy and Ben set up their small table. Amy put a photo of Grandma next to the cookies. \"For you, Grandma,\" she whispered.", zh: "艾米和本支起他们的小桌子。艾米把奶奶的照片放在饼干旁边。“献给你，奶奶，”她轻声说。" },
          { type: "choice", speaker: "Mrs. Willow", speakerZh: "柳树夫人（评委）", prompt: { en: "The judge, old Mrs. Willow, took one of their cookies. She bit it slowly. Then her eyes opened wide. \"This... this tastes like the Bake-Off of 1995.\" The crowd went quiet.", zh: "评委柳树夫人拿起他们的一块饼干。她慢慢咬了一口。然后她睁大了眼睛。“这……这尝起来像 1995 年的烘焙大赛。”人群安静下来。" }, options: [
            { text: "Tell her about Grandma's recipe and the pinch of salt.", zh: "告诉她奶奶的配方和那撮盐的故事。" },
            { text: "Say nothing and let the cookies speak.", zh: "什么也不说，让饼干自己说话。" },
            { text: "Offer Mr. Crunch a cookie too.", zh: "也请克朗奇先生尝一块。" }
          ], branches: [
            [ { type: "text", en: "Amy smiled. \"It is Grandma's recipe. She always said: the salt is the love nobody sees.\"", zh: "艾米笑了。“这是奶奶的配方。她总说：盐是没人看得见的爱。”" } ],
            [ { type: "text", en: "Amy just smiled. The cookie spoke for itself. Mrs. Willow took a second one, then a third.", zh: "艾米只是微笑。饼干替自己说了话。柳树夫人又拿了一块，接着第三块。" } ],
            [ { type: "text", en: "Mr. Crunch took a cookie and bit it. His face turned pale. \"This... this is better than mine.\"", zh: "克朗奇先生拿了一块咬了一口。他的脸变白了。“这……这比我的好。”" } ]
          ] },
          { type: "text", en: "Mr. Crunch's cookies were good. Very good. But when Mrs. Willow ate his cookie, she said, \"It needs a tiny pinch of salt.\" Mr. Crunch's face went red.", zh: "克朗奇先生的饼干不错。非常不错。但柳树夫人尝了他的饼干后说：“还差一小撮盐。”克朗奇先生的脸红了。" },
          { type: "fill", before: "At the end, Mrs. Willow held up Amy's plate. \"The winner of the Bake-Off — with a ", after: " recipe hidden in invisible ink — is... Amy and Ben!\"", options: ["magic", "noisy", "broken", "heavy"], answer: "magic", zh: "最后，柳树夫人举起艾米的盘子。“烘焙大赛的获胜者——带着藏在隐形墨水里的魔法配方——是……艾米和本！”" },
          { type: "text", en: "The town cheered. Amy and Ben hugged. \"This is what Grandma meant,\" Amy said. \"Taste comes from the heart.\"", zh: "全镇欢呼。艾米和本拥抱在一起。“这就是奶奶的意思，”艾米说，“味道来自真心。”" },
          { type: "spell", word: "taste", phonetic: "/teɪst/", zh: "味道；品尝", hint: "奶奶说它来自真心" },
          { type: "quiz", question: { en: "Why did Mrs. Willow love Amy's cookies?", zh: "柳树夫人为什么那么喜欢艾米的饼干？" }, options: ["They had the perfect pinch of salt and tasted like 1995.", "They were the biggest cookies.", "They were free."], answer: 0, explain: "Mrs. Willow said: \"This tastes like the Bake-Off of 1995\" — and Mr. Crunch's cookies needed a tiny pinch of salt." }
        ]
      },
      {
        id: "s8",
        title: "The Winner",
        titleZh: "赢家",
        flow: [
          { type: "text", en: "Amy and Ben carried the silver bowl home. They placed it in the kitchen, next to Grandma's photo. \"She would be so proud,\" Ben said softly.", zh: "艾米和本把银碗捧回家。他们把它放在厨房里，紧挨着奶奶的照片。“她一定会很自豪，”本轻声说。" },
          { type: "fill", before: "That night, Amy looked at the recipe paper one more time. On the back, in the ", after: " corner, something was burned — a small half-circle with lines, like a map.", options: ["corner", "garden", "window", "table"], answer: "corner", zh: "那天晚上，艾米又看了一眼配方纸。背面，在角落处，有什么东西被烧过——一个小小的半圆，带着线条，像一幅地图。" },
          { type: "text", en: "\"Ben, look,\" Amy said. \"Under the burn mark — there is a drawing. A river, a bridge, and an X. Grandma left us another secret.\"", zh: "“本，你看，”艾米说，“烧痕下面——有一幅画。一条河、一座桥，还有一个叉号。奶奶还留了另一个秘密。”" },
          { type: "fill", before: "Ben turned the paper in his hands. \"Maybe it is a treasure ", after: ",\" he grinned. \"And this time, we will follow it together.\"", options: ["map", "song", "dance", "story"], answer: "map", zh: "本把纸在手里翻来转去。“也许这是一张藏宝图，”他咧嘴笑了，“而这一次，我们一起去找。”" },
          { type: "text", en: "\"One contest done,\" Amy smiled. \"But the real winner is Grandma's mystery. Let us start tomorrow.\"", zh: "“一场比赛结束了，”艾米笑了，“但真正的赢家是奶奶的谜题。我们明天就开始。”" },
          { type: "spell", word: "winner", phonetic: "/ˈwɪnər/", zh: "获胜者", hint: "这场比赛真正的赢家是奶奶的谜题" },
          { type: "quiz", question: { en: "What did they find on the back of the recipe paper?", zh: "他们在配方纸背面发现了什么？" }, options: ["A map with a river, a bridge, and an X.", "A shopping list.", "Another recipe for bread."], answer: 0, explain: "Under the burn mark there was a drawing: a river, a bridge, and an X — another secret left by Grandma." },
          { type: "text", en: "Far away, in the old library of Maple Hill, a shelf full of old contest trophies began to glow in the dark. One of them had a tiny key taped under its base. It was waiting.", zh: "远处，枫丘小镇的旧图书馆里，一排摆满旧奖杯的架子在黑暗中开始发光。其中一座奖杯底座下贴着一把小小的钥匙。它在等待。" }
        ]
      }
    ]
  }
  });
})();
