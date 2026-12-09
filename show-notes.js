async function loadNotes() {
  const status = document.getElementById("load-status");
  status.textContent = "Загружаю заметки…";
  try {
    const response = await fetch("notes.json");
    if (!response.ok) throw new Error("Ошибка загрузки заметок");
    const notes = await response.json();

    for (const note of notes) {
      const section = document.getElementById(note.topic);
      const article = document.createElement("article");
      const title = document.createElement("h3");
      const paragraph = document.createElement("p");

      title.textContent = note.title;
      paragraph.textContent = note.text;
      article.append(title, paragraph);
      section.querySelector(".notes").append(article);
    }

    status.hidden = true;
    document.getElementById("content").hidden = false;
    // Если открыли ссылку на раздел, переходим к нему после загрузки.
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (error) {
    status.textContent = "Не удалось загрузить заметки. Обновите страницу.";
    console.error(error);
  }
}

loadNotes();
