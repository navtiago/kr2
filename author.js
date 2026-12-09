async function loadAuthor() {
  const status = document.getElementById("load-status");
  status.textContent = "Загружаю данные об авторе…";
  try {
    const response = await fetch("about.json");
    if (!response.ok) throw new Error("Ошибка загрузки данных об авторе");
    const data = await response.json();

    const student = data.student;
    const program = data.program;
    const staff = data.staff;

    document.getElementById("student-name").textContent = student.name;
    document.getElementById("bio").textContent = student.bio;
    document.getElementById("photo").src = student.photo;
    document.getElementById("photo").alt = student.name;
    const email = document.getElementById("email");
    email.textContent = student.email;
    email.href = "mailto:" + student.email;

    for (const [title, url] of student.links) {
      const link = document.createElement("a");
      link.textContent = title;
      link.href = url;
      document.getElementById("links").append(link);
    }

    document.getElementById("program-name").textContent = program.name;
    document.getElementById("description").textContent = program.description;
    document.getElementById("program-link").href = program.url;

    const template = document.getElementById("person-card");
    for (const person of staff) {
      const card = template.content.cloneNode(true);
      card.querySelector("img").src = person.photo;
      card.querySelector("img").alt = person.name;
      card.querySelector(".label").textContent = person.role;
      card.querySelector("h3").textContent = person.name;
      card.querySelector(".mail").textContent = person.email;
      card.querySelector(".mail").href = "mailto:" + person.email;
      card.querySelector(".profile").href = person.url;
      document.getElementById("staff").append(card);
    }

    status.hidden = true;
    document.getElementById("content").hidden = false;
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  } catch (error) {
    status.textContent = "Не удалось загрузить данные об авторе. Обновите страницу.";
    console.error(error);
  }
}

loadAuthor();
