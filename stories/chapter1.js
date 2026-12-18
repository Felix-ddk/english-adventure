(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, { c1: {
    id: "c1",
    title: "The Whispering Forest",
    titleZh: "低语森林",
    emoji: "🌲",
    level: "初中级",
    words: [
      { word: "realized",   phonetic: "/ˈrɪəlaɪzd/",     zh: "意识到，发觉",      example: "I realized I left my keys at home." },
      { word: "strange",    phonetic: "/streɪndʒ/",      zh: "奇怪的，陌生的",    example: "A strange sound came from the trees." },
      { word: "whisper",    phonetic: "/ˈwɪspər/",       zh: "低语，耳语",        example: "She heard a whisper in the dark." },
      { word: "stole",      phonetic: "/stoʊl/",         zh: "偷走（steal 的过去式）", example: "The crow stole the old map." },
      { word: "afraid",     phonetic: "/əˈfreɪd/",       zh: "害怕的",            example: "The squirrel is afraid of the crow." },
      { word: "courage",    phonetic: "/ˈkɜːrɪdʒ/",      zh: "勇气",              example: "She found the courage to climb the ladder." },
      { word: "promise",    phonetic: "/ˈprɑːmɪs/",      zh: "承诺，答应",        example: "A promise is a promise." },
      { word: "broken",     phonetic: "/ˈbroʊkən/",      zh: "破碎的，坏掉的",    example: "The ladder has broken steps." },
      { word: "nest",       phonetic: "/nest/",           zh: "巢，鸟窝",          example: "The crow keeps eggs in its nest." },
      { word: "hidden",     phonetic: "/ˈhɪdn/",         zh: "隐藏的",            example: "The cabin is hidden by green leaves." },
      { word: "lock",       phonetic: "/lɑːk/",           zh: "锁",                example: "An old lock hangs on the door." },
      { word: "secret",     phonetic: "/ˈsiːkrət/",      zh: "秘密",              example: "The forest keeps a secret." },
      { word: "mirror",     phonetic: "/ˈmɪrər/",        zh: "镜子",              example: "The mirror is the secret door." },
      { word: "quiet",      phonetic: "/ˈkwaɪət/",       zh: "安静的",            example: "The forest is quiet now." },
      { word: "remember",   phonetic: "/rɪˈmembər/",     zh: "记得，记住",        example: "I remember the way home." },
      { word: "path",       phonetic: "/pæθ/",            zh: "小路，路径",        example: "Follow the path through the trees." }
    ],
    scenes: [
      {
        id: "s1",
        title: "The Blue Butterfly",
        titleZh: "蓝色蝴蝶",
        flow: [
          { type: "text", en: "Lily and her dog Max were picking blueberries at the edge of the forest. The basket was almost full.", zh: "莉莉和她的狗马克斯正在森林边缘采蓝莓，篮子快满了。" },
          { type: "text", en: "Suddenly, a butterfly with wings like blue glass flew past her face. It sparkled in the sunlight.", zh: "突然，一只翅膀像蓝色玻璃的蝴蝶从她面前飞过，在阳光下闪闪发光。" },
          { type: "text", en: "\"But... blue butterflies never live here,\" Lily said. \"Everyone knows that.\"", zh: "“但是……蓝色蝴蝶从不生活在这里，”莉莉说，“所有人都知道这一点。”" },
          { type: "fill", before: "Lily forgot the berries and ", after: " after the strange butterfly.", options: ["ran", "made", "gave", "sat"], answer: "ran", zh: "莉莉忘了蓝莓，跟着那只奇怪的蝴蝶跑了起来。" },
          { type: "text", en: "She ran and ran. The trees grew taller. The light grew dimmer. And Max was nowhere to be seen.", zh: "她跑啊跑。树越来越高，光线越来越暗，马克斯不见了。" },
          { type: "fill", before: "Her heart beat fast. Now she ", after: " she was lost.", options: ["realized", "visited", "borrowed", "forgot"], answer: "realized", zh: "她的心跳得飞快。现在她意识到：自己迷路了。" },
          { type: "quiz", question: { en: "Why did Lily run into the forest?", zh: "莉莉为什么跑进森林？" }, options: ["She wanted to pick more blueberries.", "She saw a butterfly that shouldn't be there, and followed it.", "She was looking for Max."], answer: 1, explain: "A strange blue butterfly — one that never lives there — flew past her, so she followed it." },
          { type: "text", en: "And then — a whisper came from the dark trees. \"Psst... Lily... over here...\"", zh: "就在这时——黑暗的树丛里传来低语声。“嘘……莉莉……来这边……”" }
        ]
      },
      {
        id: "s2",
        title: "The Whispering Voice",
        titleZh: "低语之声",
        flow: [
          { type: "text", en: "Lily froze. \"Who... who said that?\" No one answered. But the whisper came again, closer this time.", zh: "莉莉僵住了。“谁……谁在说话？”没有人回答。但低语声又响了起来，这次更近了。" },
          { type: "text", en: "A little squirrel sat on a stone behind a bush. It was holding a tiny acorn, and it was staring right at her.", zh: "一只小松鼠坐在灌木丛后面的石头上，手里捧着一颗小橡果，正盯着她看。" },
          { type: "text", en: "\"It was me,\" the squirrel said. \"My name is Merlin. And I need your help.\"", zh: "“是我，”松鼠说，“我叫默林。我需要你的帮助。”" },
          { type: "choice", speaker: "Merlin", speakerZh: "默林", prompt: { en: "\"A crow named Bigby stole our map — the only map of this forest. Will you help me get it back?\"", zh: "“一只叫比格比的大乌鸦偷走了我们的地图——那是这片森林唯一的地图。你愿意帮我拿回来吗？”" }, options: [
            { text: "\"Yes, I'll help you.\"", zh: "“好，我帮你。”" },
            { text: "\"Wait — why would a crow steal a map?\"", zh: "“等等——乌鸦为什么要偷地图？”" },
            { text: "\"I'm lost too. I just want to go home.\"", zh: "“我自己也迷路了，我只想回家。”" }
          ], branches: [
            [ { type: "text", en: "Merlin's eyes grew bright. \"You are braver than you look!\"", zh: "默林的眼睛亮了起来。“你比看起来勇敢多了！”" } ],
            [ { type: "text", en: "Merlin looked down. \"That is the strange part. Nobody knows. That is why I am afraid.\"", zh: "默林低下头。“这正是奇怪的地方。没人知道，所以我才害怕。”" } ],
            [ { type: "text", en: "Merlin nodded slowly. \"The map can take you home too. Trust me — and I will trust you.\"", zh: "默林慢慢点头。“地图也能带你回家。你相信我——我也会相信你。”" } ]
          ] },
          { type: "text", en: "\"Every night, the forest moves its paths,\" Merlin said. \"Without the Old Map, no one can find the True Path — not even the animals.\"", zh: "“每天晚上，森林都会移动它的路，”默林说，“没有老地图，谁也找不到真正的路——动物们也不行。”" },
          { type: "fill", before: "\"Bigby took the map and hid it in his ", after: " at the top of the tallest oak.\"", options: ["nest", "garden", "school", "cave"], answer: "nest", zh: "“比格比把地图藏在他那棵最高橡树顶上的巢里。”" },
          { type: "spell", word: "whisper", phonetic: "/ˈwɪspər/", zh: "低语，耳语", hint: "故事里，那声音就是这样对莉莉说话的" },
          { type: "text", en: "\"Why can't you get it yourself?\" Lily asked. Merlin looked at his tiny paws and sighed. \"Bigby knows me. He chases me every time I climb.\"", zh: "“你自己为什么不去拿？”莉莉问。默林看着自己的小爪子叹了口气。“比格比认识我，我每次爬上去他都追着啄我。”" },
          { type: "quiz", question: { en: "Why can't Merlin take the map back by himself?", zh: "为什么默林不能自己去拿回地图？" }, options: ["The tree is too tall for him.", "Bigby knows him and chases him.", "He is afraid of heights."], answer: 1, explain: "Merlin said: \"Bigby knows me. He chases me every time I climb.\"" }
        ]
      },
      {
        id: "s3",
        title: "The Squirrel's Secret",
        titleZh: "松鼠的秘密",
        flow: [
          { type: "text", en: "Merlin led Lily to the tallest oak in the forest. Its top was covered in clouds.", zh: "默林把莉莉带到森林里最高的橡树前，树顶藏在云里。" },
          { type: "fill", before: "\"Is Bigby ", after: " of people?\" Lily asked. \"Yes,\" Merlin said. \"He never lets them near his tree.\"", options: ["afraid", "proud", "tired", "full"], answer: "afraid", zh: "“比格比怕人吗？”莉莉问。“怕，”默林说，“他从不让人类靠近他的树。”" },
          { type: "text", en: "\"But he is not afraid of me,\" Lily smiled. \"Because I am not a bird. I can climb.\"", zh: "“但他不怕我，”莉莉笑了，“因为我不是鸟，而且我会爬树。”" },
          { type: "choice", speaker: "Lily", speakerZh: "莉莉", prompt: { en: "\"But wait — why does the forest matter so much? Can't everyone just find their own way?\"", zh: "“但等等——这片森林为什么这么重要？大家不能自己找路吗？”" }, options: [
            { text: "\"The forest moves its paths every night.\"", zh: "“森林每天晚上都会移动路径。”" },
            { text: "\"Because everyone depends on the map.\"", zh: "“因为大家都依赖这张地图。”" },
            { text: "\"The forest keeps a secret.\"", zh: "“森林藏着一个秘密。”" }
          ], branches: [
            [ { type: "text", en: "\"Exactly!\" Merlin said. \"What looks like a path today is a wall of trees tomorrow.\"", zh: "“没错！”默林说，“今天看起来是路的地方，明天就是一面树墙。”" } ],
            [ { type: "text", en: "\"Yes. Deer, foxes, rabbits — and children like you. They all use the Old Map.\"", zh: "“是的。鹿、狐狸、兔子——还有像你这样的孩子，大家都靠老地图。”" } ],
            [ { type: "text", en: "Merlin's eyes went wide. \"How... how did you know?\" He shook his head quickly. \"Forget I said anything.\"", zh: "默林瞪大了眼睛。“你……你怎么知道？”他飞快地摇头。“当我没说。”" } ]
          ] },
          { type: "text", en: "Lily looked up at the dark clouds around the oak. Her hands were shaking a little.", zh: "莉莉抬头看着橡树周围的乌云，她的手微微发抖。" },
          { type: "fill", before: "It took all her ", after: " to say the next words. \"I'll climb it. I promise.\"", options: ["courage", "breakfast", "telephone", "mountain"], answer: "courage", zh: "她鼓足全部勇气说出下一句话：“我来爬。我保证。”" },
          { type: "spell", word: "promise", phonetic: "/ˈprɑːmɪs/", zh: "承诺，答应", hint: "她对默林许下的承诺" },
          { type: "quiz", question: { en: "What did Lily promise to do?", zh: "莉莉承诺要做什么？" }, options: ["To climb the tallest oak and get the map back.", "To stay in the forest forever.", "To give Bigby some blueberries."], answer: 0, explain: "Lily said: \"I'll climb it. I promise.\" — she promised to climb the oak and get the map." }
        ]
      },
      {
        id: "s4",
        title: "The Crow's Nest",
        titleZh: "乌鸦的巢",
        flow: [
          { type: "text", en: "An old ladder leaned against the oak. Some of its steps were cracked and grey with age.", zh: "一架旧梯子靠在橡树上，有些横档已经开裂，被岁月染成灰色。" },
          { type: "fill", before: "Lily touched one step. It wobbled. \"This one is ", after: ",\" she said. \"I must step over it.\"", options: ["broken", "clever", "pretty", "soft"], answer: "broken", zh: "莉莉碰了碰一根横档，它晃了晃。“这根坏了，”她说，“我得跳过它。”" },
          { type: "text", en: "Step by step, she climbed. The wind grew stronger. The ground became smaller and smaller.", zh: "一步又一步，她向上爬。风越来越大，地面变得越来越小。" },
          { type: "text", en: "At the top, the nest was bigger than she expected — and Bigby was NOT there.", zh: "到了树顶，巢比莉莉想象的大得多——而比格比不在！" },
          { type: "text", en: "But under a bundle of dry leaves, she found two things: the Old Map... and a single pale blue egg.", zh: "但在干树叶堆下，她发现了两样东西：老地图……和一颗淡蓝色的蛋。" },
          { type: "choice", speaker: "Lily", speakerZh: "莉莉", prompt: { en: "\"He steals a map... but he keeps a precious egg up here. What do I do?\"", zh: "“他偷地图……但他在巢里藏了一颗珍贵的蛋。我该怎么办？”" }, options: [
            { text: "Take the map, and cover the egg with my scarf.", zh: "拿走地图，然后用我的围巾盖住蛋。" },
            { text: "Wait for Bigby to come back and talk to him.", zh: "等比格比回来，和他谈谈。" },
            { text: "Leave everything and climb back down.", zh: "什么都不拿，爬下去。" }
          ], branches: [
            [ { type: "text", en: "She wrapped the egg gently in her warm scarf and took the map. \"Fair trade,\" she whispered.", zh: "她轻轻地把蛋包进温暖的围巾里，拿走了地图。“公平交易，”她低语道。" } ],
            [ { type: "text", en: "So Lily sat in the nest and waited. When Bigby returned with two acorns in his beak, he nearly dropped them in surprise.", zh: "于是莉莉坐在巢里等。比格比衔着两颗橡果回来时，惊讶得差点把果子掉了。" } ],
            [ { type: "text", en: "But as she turned to leave, her foot slipped. She grabbed the branch — and the egg rolled toward the edge of the nest.", zh: "但当她转身要走时，脚滑了一下。她抓住树枝——蛋向巢边滚去。" } ]
          ] },
          { type: "text", en: "\"Wait,\" Lily said slowly. \"Maybe Bigby didn't steal the map to be mean. Maybe he needed it — for shelter, for something precious.\"", zh: "“等等，”莉莉慢慢说，“也许比格比偷地图不是出于坏心，也许他需要它——用来遮风挡雨，守护什么珍贵的东西。”" },
          { type: "spell", word: "nest", phonetic: "/nest/", zh: "巢，鸟窝", hint: "比格比住在橡树顶上的这个" },
          { type: "quiz", question: { en: "What did Lily find under the dry leaves in the nest?", zh: "莉莉在巢里的干树叶下发现了什么？" }, options: ["The Old Map and a pale blue egg.", "A pile of blueberries.", "A silver key."], answer: 0, explain: "She found the Old Map... and a single pale blue egg." }
        ]
      },
      {
        id: "s5",
        title: "The Hidden Cabin",
        titleZh: "隐藏的小屋",
        flow: [
          { type: "text", en: "Lily opened the Old Map. It showed every tree of the forest — and in the middle, under a huge willow, a small X was drawn.", zh: "莉莉展开老地图。上面画着森林里的每一棵树——而在中央，一棵巨大的柳树下，画着一个叉号。" },
          { type: "fill", before: "Next to the X, tiny letters said: \"The ", after: " cabin is the beginning of the True Path.\"", options: ["hidden", "happy", "hungry", "round"], answer: "hidden", zh: "叉号旁边有一行小字：“隐藏的小屋是真正之路的起点。”" },
          { type: "text", en: "The willow stood at the edge of a small pond. And behind it, covered in green vines, was a small wooden cabin.", zh: "柳树长在一个小池塘边，而它身后，被绿色藤蔓覆盖着的，是一座小木屋。" },
          { type: "text", en: "\"This is it!\" Merlin cheered. \"I have walked past this willow a hundred times and never saw it.\"", zh: "“就是这里！”默林欢呼，“我路过这棵柳树一百次了，从没看见过它。”" },
          { type: "fill", before: "A rusty ", after: " hung on the door. But under a loose stone, Merlin found something shiny — a silver key.", options: ["lock", "cake", "word", "tail"], answer: "lock", zh: "门上挂着一把生锈的锁。但在一块松动的石头下，默林发现了闪闪发光的东西——一把银钥匙。" },
          { type: "spell", word: "hidden", phonetic: "/ˈhɪdn/", zh: "隐藏的", hint: "被藤蔓盖住、谁也看不见的小屋" },
          { type: "quiz", question: { en: "What was marked with an X on the Old Map?", zh: "老地图上的叉号标记的是什么？" }, options: ["The tallest oak tree.", "The hidden cabin at the willow.", "Bigby's nest."], answer: 1, explain: "The X marked the hidden cabin under the huge willow — \"the beginning of the True Path.\"" }
        ]
      },
      {
        id: "s6",
        title: "The Map on the Wall",
        titleZh: "墙上的地图",
        flow: [
          { type: "text", en: "The cabin was dusty and warm. A table, a chair, and one old painting on the wall. Nothing else.", zh: "小屋里落满灰尘却很温暖。一张桌子、一把椅子，墙上挂着一幅旧画。仅此而已。" },
          { type: "text", en: "Under the painting, small words were carved into the wood: \"The forest shows its heart only to those who trust it.\"", zh: "画下方的木头上刻着一行小字：“森林只向信任它的人展露真心。”" },
          { type: "text", en: "Lily moved the painting. Behind it, three lines were carved on the wall — the three rules of the True Path:", zh: "莉莉移开画。画后面的墙上刻着三行字——真正之路的三条规则：" },
          { type: "sort", sentence: "The True Path follows the river, turns at the white tree, and ends at the forest's edge.", pieces: ["The True Path", "follows the river", "turns at the white tree", "and ends at the forest's edge"], zh: "真正之路沿着河流前行，在白色之树转弯，最终抵达森林边缘。" },
          { type: "text", en: "\"The white tree...\" Merlin whispered. \"I know that tree. There is an old mirror behind it.\"", zh: "“白色之树……”默林低语，“我认识那棵树。它后面有一面旧镜子。”" },
          { type: "fill", before: "On the table, Lily found a dusty diary. The first page said: \"I am the ", after: " of this forest. I keep the paths alive.\"", options: ["keeper", "player", "seller", "runner"], answer: "keeper", zh: "莉莉在桌上找到一本落灰的日记。第一页写着：“我是这片森林的守护者，我让路径保持鲜活。”" },
          { type: "quiz", question: { en: "Who lived in the cabin before?", zh: "谁曾经住在这间小屋里？" }, options: ["A hunter.", "The keeper of the forest.", "Bigby the crow."], answer: 1, explain: "The diary said: \"I am the keeper of this forest. I keep the paths alive.\"" }
        ]
      },
      {
        id: "s7",
        title: "The Mirror Door",
        titleZh: "镜子之门",
        flow: [
          { type: "text", en: "They followed the river to the third bend, where a white dead tree stood alone in the grass.", zh: "他们沿着河流走到第三个弯，那里有一棵白色的枯树，孤零零地立在草地上。" },
          { type: "fill", before: "Behind the tree stood a tall, old ", after: ", covered in silver light.", options: ["mirror", "kitchen", "garden", "summer"], answer: "mirror", zh: "树后立着一面高大古老的镜子，笼罩着银色的光芒。" },
          { type: "text", en: "Lily looked into it. Her reflection smiled back... but her reflection was NOT smiling.", zh: "莉莉朝镜子里看去。她的倒影对她微笑……但她的倒影并没有笑。" },
          { type: "text", en: "Slowly, the reflection stepped aside — and Bigby the crow appeared in the glass, with a pale blue egg safe under his wing.", zh: "慢慢地，倒影让到一边——比格比大乌鸦出现在镜中，淡蓝色的蛋安然地藏在他的翅膀下。" },
          { type: "choice", speaker: "Bigby", speakerZh: "比格比", prompt: { en: "\"I did not steal the map for myself,\" Bigby said. \"The egg... it needed warmth. The map is the best cover in the forest. I am sorry.\"", zh: "“我偷地图不是为了自己，”比格比说，“这颗蛋……它需要温暖。地图是森林里最好的遮盖。对不起。”" }, options: [
            { text: "\"I forgive you. Every parent protects what they love.\"", zh: "“我原谅你。每个父母都会保护自己珍爱的东西。”" },
            { text: "\"You should have asked the keeper for help.\"", zh: "“你应该向守护者求助的。”" },
            { text: "\"Where is your friend? Who is the egg's mother?\"", zh: "“你的伙伴呢？这颗蛋的妈妈在哪？”" }
          ], branches: [
            [ { type: "text", en: "Bigby bowed his head. \"Thank you, little one. The keeper would have said the same.\"", zh: "比格比低下头。“谢谢你，小家伙。守护者也会说同样的话。”" } ],
            [ { type: "text", en: "\"The keeper is gone,\" Bigby said softly. \"No one has seen him for a year.\"", zh: "“守护者已经不在了，”比格比轻声说，“一年都没人见过他。”" } ],
            [ { type: "text", en: "Bigby looked away. \"She is... far away. One day, this egg will fly to find her.\"", zh: "比格比移开目光。“她……在很远的地方。有一天，这颗蛋会飞去找她。”" } ]
          ] },
          { type: "text", en: "Bigby flapped his wings. The mirror began to glow. \"Step through, Lily. The mirror leads to the edge of the forest.\"", zh: "比格比扇动翅膀，镜子开始发光。“走进去，莉莉。镜子通向森林的边缘。”" },
          { type: "spell", word: "mirror", phonetic: "/ˈmɪrər/", zh: "镜子", hint: "它不是装饰，是回家的门" },
          { type: "text", en: "Merlin ran to Lily's feet and looked up at her with shining eyes. \"Will you come back?\"", zh: "默林跑到莉莉脚边，眼睛亮晶晶地看着她。“你还会回来吗？”" },
          { type: "quiz", question: { en: "What is the mirror, really?", zh: "这面镜子究竟是什么？" }, options: ["A door that leads out of the forest.", "A window into Bigby's nest.", "Just an old decoration."], answer: 0, explain: "Bigby said: \"Step through, Lily. The mirror leads to the edge of the forest.\"" }
        ]
      },
      {
        id: "s8",
        title: "Home Again",
        titleZh: "回到家园",
        flow: [
          { type: "text", en: "Lily stepped through the mirror... and the forest folded around her like a gentle wave.", zh: "莉莉踏入镜子……森林像温柔的波浪一样在她周围展开。" },
          { type: "text", en: "When she opened her eyes, she was standing at the edge of the forest — where the blueberries still waited in her basket.", zh: "当她睁开眼睛时，她正站在森林边缘——篮子和蓝莓还在原地等着她。" },
          { type: "text", en: "\"LILY!\" Mom ran across the field. And behind her — Max! He had run all the way home to bring help.", zh: "“莉莉！”妈妈跑过田野。而她身后——是马克斯！它一路跑回家叫来了救援。" },
          { type: "fill", before: "Lily hugged Max tight. \"Good boy,\" she said. \"You found the way home. You ", after: " every path.\"", options: ["remember", "borrow", "divide", "paint"], answer: "remember", zh: "莉莉紧紧抱住马克斯。“好孩子，”她说，“你找到了回家的路，你记得每一条路。”" },
          { type: "text", en: "Lily looked back at the forest. It stood still and green, as if nothing had ever happened.", zh: "莉莉回头望向森林。它安静地立在那里，翠绿如初，仿佛什么都没有发生过。" },
          { type: "fill", before: "\"It's so ", after: " now,\" she whispered. \"Like a secret nobody can hear.\"", options: ["quiet", "noisy", "angry", "hungry"], answer: "quiet", zh: "“现在它好安静，”她低语，“像一个谁也听不见的秘密。”" },
          { type: "spell", word: "remember", phonetic: "/rɪˈmembər/", zh: "记得，记住", hint: "她把这一天的冒险牢牢记在心里" },
          { type: "text", en: "That night, Lily found a small folded paper in her pocket. It was old and yellow. On it, in careful handwriting, it said:", zh: "那天晚上，莉莉在口袋里发现一张折叠的小纸片。它又旧又黄，上面用工整的字迹写着：" },
          { type: "text", en: "\"The forest remembers. Come again, and I will teach you its deeper paths.\" — The Keeper", zh: "“森林记得你。再来吧，我会教你它更深处的路。”——守护者" },
          { type: "quiz", question: { en: "Who wrote the note in Lily's pocket?", zh: "莉莉口袋里的纸条是谁写的？" }, options: ["Bigby the crow.", "The keeper of the forest.", "Her mom."], answer: 1, explain: "The note was signed \"The Keeper\" — the one who keeps the forest's paths alive." },
          { type: "text", en: "Outside the window, far away, a blue light blinked once between the trees. And then it was gone.", zh: "窗外，远处，树丛之间有一道蓝光闪了一下。然后消失了。" }
        ]
      }
    ]
  }
  });
})();
