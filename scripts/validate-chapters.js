const fs = require("fs");
const path = require("path");
const vm = require("vm");

const STORIES_DIR = path.join(__dirname, "..", "stories");
const VALID_TYPES = ["text", "fill", "choice", "spell", "sort", "quiz"];
let errors = [];
let warnings = [];

global.window = {};
const files = fs.readdirSync(STORIES_DIR)
  .filter(f => /^chapter\d+\.js$/.test(f))
  .sort();

if (files.length === 0) {
  console.log("未找到任何 chapterN.js 数据文件");
  process.exit(1);
}

files.forEach(f => {
  const code = fs.readFileSync(path.join(STORIES_DIR, f), "utf8");
  try {
    vm.runInThisContext(code, { filename: f });
    console.log("加载 OK: " + f);
  } catch (e) {
    errors.push(f + " 语法/执行错误: " + e.message);
  }
});

const STORIES = global.window.STORIES || {};
const chapterIds = Object.keys(STORIES);
console.log("共 " + chapterIds.length + " 章: " + chapterIds.join(", "));

const wordOwner = {};
const allWords = [];
Object.values(STORIES).forEach(st => {
  (st.words || []).forEach(w => {
    wordOwner[w.word] = st.id;
    allWords.push(w.word);
  });
});

function check(cond, msg) {
  if (!cond) errors.push(msg);
}
function warn(cond, msg) {
  if (!cond) warnings.push(msg);
}

chapterIds.forEach(cid => {
  const st = STORIES[cid];
  check(typeof st.title === "string" && st.title.length > 0, "[" + cid + "] title 缺失");
  check(typeof st.titleZh === "string" && st.titleZh.length > 0, "[" + cid + "] titleZh 缺失");
  check(typeof st.emoji === "string" && st.emoji.length > 0, "[" + cid + "] emoji 缺失");
  check(Array.isArray(st.words) && st.words.length > 0, "[" + cid + "] words 为空");
  check(Array.isArray(st.scenes) && st.scenes.length > 0, "[" + cid + "] scenes 为空");

  (st.words || []).forEach((w, wi) => {
    const tag = "[" + cid + "].words[" + wi + "]";
    check(typeof w.word === "string" && w.word.length > 0, tag + " word 缺失");
    check(typeof w.zh === "string" && w.zh.length > 0, tag + "(" + (w.word || "?") + ") zh 缺失");
    check(typeof w.phonetic === "string" && w.phonetic.length > 0, tag + "(" + (w.word || "?") + ") phonetic 缺失");
    check(typeof w.example === "string" && w.example.length > 0, tag + "(" + (w.word || "?") + ") example 缺失");
  });

  (st.scenes || []).forEach((sc, si) => {
    const stag = "[" + cid + "].scenes[" + si + "]";
    check(sc.id && typeof sc.id === "string", stag + " id 缺失");
    check(sc.title && typeof sc.title === "string", stag + " title 缺失");
    check(sc.titleZh && typeof sc.titleZh === "string", stag + " titleZh 缺失");
    check(Array.isArray(sc.flow) && sc.flow.length > 0, stag + " flow 为空");

    (sc.flow || []).forEach((b, bi) => {
      const btag = stag + ".flow[" + bi + "]";
      check(VALID_TYPES.indexOf(b.type) >= 0, btag + " 非法 type: " + b.type);
      if (VALID_TYPES.indexOf(b.type) < 0) return;
      switch (b.type) {
        case "text":
          check(typeof b.en === "string" && b.en.length > 0, btag + " en 缺失");
          check(typeof b.zh === "string" && b.zh.length > 0, btag + " zh 缺失");
          break;
        case "fill":
          check(Array.isArray(b.options) && b.options.length >= 2, btag + " options 少于2");
          check(b.options.length === new Set(b.options).size, btag + " options 有重复项");
          check(b.options.indexOf(b.answer) >= 0, btag + " answer 不在 options 中（会导致死锁！）");
          check(typeof b.before === "string" && typeof b.after === "string", btag + " before/after 缺失");
          check(typeof b.zh === "string" && b.zh.length > 0, btag + " zh 缺失");
          break;
        case "choice":
          check(Array.isArray(b.options) && b.options.length >= 2, btag + " options 少于2");
          check(b.prompt && b.prompt.en && b.prompt.zh, btag + " prompt{en,zh} 缺失");
          check(Array.isArray(b.branches) && b.branches.length === b.options.length,
            btag + " branches 数量(" + (b.branches || []).length + ") 与 options 数量(" + b.options.length + ")不一致（会导致崩溃！）");
          (b.branches || []).forEach(br => {
            if (!Array.isArray(br)) { errors.push(btag + " branch 不是数组"); return; }
            br.forEach(l => {
              check(l.type === "text" && typeof l.en === "string" && typeof l.zh === "string", btag + " 分支行必须是 text 且含 en/zh");
            });
          });
          break;
        case "spell":
          check(typeof b.word === "string" && b.word.length > 0, btag + " word 缺失");
          check(wordOwner[b.word] !== undefined, btag + " spell.word '" + b.word + "' 不在词库中（不会入生词本）");
          check(typeof b.phonetic === "string" && b.phonetic.length > 0, btag + " phonetic 缺失");
          check(typeof b.zh === "string" && b.zh.length > 0, btag + " zh 缺失");
          break;
        case "sort":
          check(Array.isArray(b.pieces) && b.pieces.length >= 2, btag + " pieces 少于2");
          check(typeof b.zh === "string" && b.zh.length > 0, btag + " zh 缺失");
          break;
        case "quiz":
          check(b.question && typeof b.question.en === "string" && b.question.en.length > 0, btag + " question.en 缺失");
          check(b.question && typeof b.question.zh === "string" && b.question.zh.length > 0, btag + " question.zh 缺失");
          check(Array.isArray(b.options) && b.options.length >= 2, btag + " options 少于2");
          check(Number.isInteger(b.answer) && b.answer >= 0 && b.answer < b.options.length,
            btag + " answer 非法索引（会导致死锁！）");
          break;
      }
    });
  });
});

const usedWords = new Set(allWords);
Object.values(STORIES).forEach(st => {
  (st.words || []).forEach(w => {
    warn(!w.word || !/\s/.test(w.word), "[" + st.id + "] 词条 word 含空格: '" + w.word + "'（高亮无法匹配）");
  });
  check(st.words.every(w => w.word && usedWords.has(w.word)), "[" + st.id + "] words 重复或异常");
});

if (errors.length === 0) {
  console.log("校验通过 ✅ 共 " + chapterIds.length + " 章，无错误");
} else {
  console.log("校验失败 ❌ 共 " + errors.length + " 个错误:");
  errors.forEach(e => console.log("  ✗ " + e));
}
if (warnings.length > 0) {
  console.log("警告 (" + warnings.length + "):");
  warnings.forEach(w => console.log("  ⚠ " + w));
}
process.exit(errors.length === 0 ? 0 : 1);
