document.getElementById("student-name").textContent = student.name;
document.getElementById("bio").textContent = student.bio;
document.getElementById("photo").src = student.photo;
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

for (const person of staff) {
  const block = document.createElement("article");
  block.className = "person";
  block.innerHTML = `
    <img src="${person.photo}" alt="${person.name}">
    <div>
      <div class="label">${person.role}</div>
      <h3>${person.name}</h3>
      <p><a href="mailto:${person.email}">${person.email}</a></p>
      <a href="${person.url}">Профиль ВШЭ</a>
    </div>`;
  document.getElementById("staff").append(block);
}
