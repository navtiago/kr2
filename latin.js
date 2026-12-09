let latin = false;
const button = document.getElementById("switch");

button.onclick = function () {
  latin = !latin;
  document.getElementById("issuer").textContent = latin ? "Uchebnyy otdel" : "Учебный отдел";
  document.getElementById("last").textContent = latin ? "Ivanov" : "Иванов";
  document.getElementById("first").textContent = latin ? "Egor" : "Егор";
  document.getElementById("middle").textContent = latin ? "Ivanovich" : "Иванович";
  document.getElementById("place").textContent = latin ? "Gorod N" : "Город N";
  document.getElementById("year").textContent = latin ? "MMIV" : "2004";
  button.textContent = latin ? "Вернуть кириллицу" : "Перевести на латиницу";
};
