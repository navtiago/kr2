let latin = false;
const button = document.getElementById("switch");

button.onclick = function () {
  latin = !latin;
  document.getElementById("last").textContent = latin ? "Ivanov" : "Иванов";
  document.getElementById("first").textContent = latin ? "Egor" : "Егор";
  document.getElementById("year").textContent = latin ? "MMIV" : "2004";
  button.textContent = latin ? "Вернуть кириллицу" : "Перевести на латиницу";
};
