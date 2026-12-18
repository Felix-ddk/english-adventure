const fs = require("fs");
const path = require("path");
const vm = require("vm");

global.window = {};
fs.readdirSync("stories")
  .filter(f => /^chapter\d+\.js$/.test(f))
  .sort()
  .forEach(f => vm.runInThisContext(fs.readFileSync(path.join("stories", f), "utf8"), { filename: f }));

const STORIES = global.window.STORIES;
Object.values(STORIES).forEach(st => {
  const allText = st.scenes.flatMap(sc => sc.flow.map(b => {
    let t = b.en || "";
    if (b.type === "fill") t = b.before + " " + b.after;
    if (b.type === "choice") t = (b.prompt && b.prompt.en || "") + " " + b.options.map(o => o.text).join(" ");
    if (b.type === "quiz") t = (b.question && b.question.en || "") + " " + b.options.join(" ");
    return t;
  }).join(" ")).join(" ");
  const missing = st.words.filter(w => !new RegExp("\\b" + w.word + "\\b", "i").test(allText));
  console.log(st.id, "->", st.words.length, "个词, 文本未出现:", missing.length ? missing.map(m => m.word).join(", ") : "无");
});
