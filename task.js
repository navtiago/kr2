const form = document.getElementById("rectangles");
const answer = document.getElementById("answer");

function check(a, b, c, d) {
  if (!(a > 0 && b > 0 && c > 0 && d > 0)) {
    return "Все стороны должны быть больше нуля.";
  }
  if (a <= c && b <= d) {
    return "Поместится без поворота.";
  }
  if (a <= d && b <= c) {
    return "Поместится после поворота на 90°.";
  }
  return "Не поместится ни в одном положении.";
}

form.onsubmit = function (event) {
  event.preventDefault();
  const a = form.elements.a.valueAsNumber;
  const b = form.elements.b.valueAsNumber;
  const c = form.elements.c.valueAsNumber;
  const d = form.elements.d.valueAsNumber;
  answer.textContent = check(a, b, c, d);
};

form.oninput = function () {
  answer.textContent = "";
};
