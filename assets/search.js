(() => {
  const input = document.querySelector("input[type=search]");
  const output = document.getElementById("results");
  const catalog = document.getElementById("catalog");
  function update() {
    const query = input.value.trim().toLocaleLowerCase();
    output.replaceChildren();
    output.hidden = !query;
    catalog.hidden = Boolean(query);
    if (!query) return;
    let count = 0;
    for (const [title, url, body] of window.courseIndex) {
      const position = body.toLocaleLowerCase().indexOf(query);
      if (position < 0 && !title.toLocaleLowerCase().includes(query)) continue;
      count++;
      const row = document.createElement("div");
      row.className = "search-item";
      const link = document.createElement("a");
      link.href = url;
      link.textContent = title;
      row.append(link);
      const snippet = document.createElement("p");
      const start = Math.max(0, position - 32);
      snippet.textContent = (start ? "…" : "") + body.slice(start, start + 105) + "…";
      row.append(snippet);
      output.append(row);
    }
    const status = document.createElement("p");
    status.textContent = count ? "找到 " + count + " 篇相关内容" : "未找到相关内容。可尝试中文术语、英文缩写或讲次。";
    output.prepend(status);
  }
  input.addEventListener("input", update);
  for (const link of document.querySelectorAll('.tool-links a[href^="#"]')) {
    link.addEventListener("click", () => {
      input.value = "";
      update();
    });
  }
  update();
})();
