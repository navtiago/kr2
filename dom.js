document.getElementById("read").onclick = function () {
  const paragraphs = document.getElementsByTagName("p");
  const surname = paragraphs[2].childNodes[1].innerText;
  const name = paragraphs[3].childNodes[1].innerText;
  const year = paragraphs[4].childNodes[1].innerText;
  console.log(surname);
  console.log(name);
  console.log(year);
  document.getElementById("result").textContent = surname + " " + name + ", " + year;
};

const screenshot = document.querySelector("#screenshot img");
screenshot.onload = function () {
  document.getElementById("screenshot").hidden = false;
};
screenshot.src = screenshot.dataset.file;
