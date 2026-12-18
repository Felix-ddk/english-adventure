(function () {
  "use strict";
  if (!window.STORIES) window.STORIES = {};
  Object.assign(window.STORIES, {
    c2: {
      id: "c2",
      title: "Chapter Title Here",
      titleZh: "章节中文名",
      emoji: "📖",
      level: "初中级",
      words: [
        { word: "example", phonetic: "/ɪɡˈzæmpəl/", zh: "例子", example: "This is an example sentence." }
      ],
      scenes: [
        {
          id: "s1",
          title: "Scene One",
          titleZh: "小节一",
          flow: [
            { type: "text", en: "Story sentence in English.", zh: "对应的中文翻译。" },
            {
              type: "fill",
              before: "sentence before the blank ",
              after: " sentence after the blank.",
              options: ["answerWord", "distractor1", "distractor2", "distractor3"],
              answer: "answerWord",
              zh: "整句中文"
            },
            {
              type: "choice",
              speaker: "Name",
              speakerZh: "角色中文名",
              prompt: { en: "Question in English?", zh: "中文问题" },
              options: [
                { text: "Choice A", zh: "选项A" },
                { text: "Choice B", zh: "选项B" }
              ],
              branches: [
                [{ type: "text", en: "Branch A story line.", zh: "分支A剧情" }],
                [{ type: "text", en: "Branch B story line.", zh: "分支B剧情" }]
              ]
            },
            {
              type: "spell",
              word: "targetWord",
              phonetic: "/ˈtɑːrɡɪt/",
              zh: "中文释义",
              hint: "给玩家的提示文字"
            },
            {
              type: "sort",
              pieces: ["The cat", "slept on", "the warm mat"],
              zh: "整句中文（显示在中文对照面板）"
            },
            {
              type: "quiz",
              question: { en: "Comprehension question?", zh: "理解题问题" },
              options: ["Option A", "Option B", "Option C"],
              answer: 0,
              explain: "为什么是这个答案（答错时显示）"
            }
          ]
        }
      ]
    }
  });
})();
