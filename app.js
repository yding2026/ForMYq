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
