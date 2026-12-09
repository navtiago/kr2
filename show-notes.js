// Для каждой записи выбираем раздел по его id.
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
