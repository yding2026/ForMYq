const stateNode = document.getElementById("page-state");
if (stateNode) {
  const state = JSON.parse(stateNode.textContent);
  const unlocked = readUnlocked();
  if (state.view === "home") {
    paintHome(unlocked);
    window.addEventListener("pageshow", () => paintHome(readUnlocked()));
  } else if (state.view === "page") {
    initPage(state, unlocked);
  }
}

function readUnlocked() {
  try {
    const saved = JSON.parse(localStorage.getItem("my-little-diary-unlocked") || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((id) => /^\d{2}$/.test(id)) : []);
  } catch { return new Set(); }
}

function saveUnlocked(unlocked) {
  localStorage.setItem("my-little-diary-unlocked", JSON.stringify([...unlocked].sort()));
}

function paintHome(unlocked) {
  const progress = document.getElementById("progress");
  if (progress) progress.textContent = `已解锁 ${unlocked.size} 页 · 还关着 ${18 - unlocked.size} 页`;
  document.querySelectorAll(".state").forEach((node) => {
    const open = unlocked.has(node.dataset.page);
    node.textContent = open ? "已解锁" : "未解锁";
    node.classList.toggle("open", open);
  });
}

function initPage(state, unlocked) {
  const form = document.querySelector("[data-question-form]");
  const memory = document.querySelector(".memory");
  const message = document.querySelector("[data-answer-message]");
  const prerequisite = state.prerequisite;
  const alreadyOpen = unlocked.has(state.page);
  if (memory && !alreadyOpen) memory.hidden = true;
  if (prerequisite && !unlocked.has(prerequisite)) {
    form?.querySelectorAll("input, select, button").forEach((node) => node.disabled = true);
    if (message) message.textContent = `请先解锁第 ${prerequisite} 页，再回来打开这一页。`;
  }
  if (alreadyOpen && message) message.textContent = "这一页已经打开啦，可以慢慢看。";
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (prerequisite && !readUnlocked().has(prerequisite)) return;
    const data = new FormData(form);
    const value = String(data.get("answer") || "").trim();
    const mode = form.dataset.mode;
    const correct = mode === "date" ? value === state.answer : mode === "choice" ? value === state.answer : value.length > 0;
    if (!correct) {
      if (message) message.textContent = "这个答案先收好，我们再想想看。";
      return;
    }
    const now = readUnlocked();
    now.add(state.page);
    saveUnlocked(now);
    if (memory) memory.hidden = false;
    form.querySelectorAll("input, select, button").forEach((node) => node.disabled = true);
    if (message) message.textContent = mode === "open" || mode === "game" ? "好的，我会好好记笔记的 ✦" : "答对啦，花瓣打开了。";
  });
}
// 静态站点没有服务器。这里只根据这台手机上已经打开的页，更新首页进度。
// 问题还没写好时，不能在浏览器里把某一页标成已打开。
const stateNode = document.getElementById("page-state");
if (!stateNode) {
  // 没有页面状态时什么都不做。
} else {
  const state = JSON.parse(stateNode.textContent);
  const open = readOpen();
  if (state.view === "home") {
    paintHome(open);
    window.addEventListener("pageshow", () => paintHome(readOpen()));
  }
}

function readOpen() {
  try {
    const saved = JSON.parse(localStorage.getItem("my-little-diary-open") || "[]");
    return new Set(Array.isArray(saved) ? saved.filter((id) => /^\d{2}$/.test(id)) : []);
  } catch {
    return new Set();
  }
}

function paintHome(open) {
  const progress = document.getElementById("progress");
  if (progress) progress.textContent = `已打开 ${open.size} 页 · 还关着 ${18 - open.size} 页`;
  for (const node of document.querySelectorAll(".state")) {
    const opened = open.has(node.dataset.page);
    node.textContent = opened ? "已打开" : "未打开";
    node.classList.toggle("open", opened);
  }
}
