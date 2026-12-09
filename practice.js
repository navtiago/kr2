const form = document.getElementById("exercise");
const statusLine = document.getElementById("status");
const shots = {
  portrait: ["Покажи героя в комнате", "Сними его за делом по пояс", "Поймай взгляд или движение рук"],
  event: ["Покажи место и людей", "Проследи за одним участником", "Закончи реакцией зрителя"],
  object: ["Покажи предмет на столе", "Сними предмет в руке", "Покажи фактуру крупно"]
};

function drawPlan(data) {
  const total = Number(data.duration);
  const start = Math.round(total * 0.3);
  const end = Math.round(total * 0.2);
  const lengths = [start, total - start - end, end];
  const list = document.getElementById("shots");
  list.replaceChildren();
  document.getElementById("scene-title").textContent = data.scene + " · " + total + " с";
  shots[data.genre].forEach((shot, i) => {
    const item = document.createElement("li");
    item.textContent = shot + " — " + lengths[i] + " с";
    list.append(item);
  });
  document.getElementById("plan").scrollIntoView();
}

form.addEventListener("submit", async function (event) {
  event.preventDefault();
  const data = new FormData(form);
  const button = form.querySelector("button");
  button.disabled = true;
  statusLine.textContent = "Отправляю…";
  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new URLSearchParams(data),
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("Сервер недоступен");
    const result = await response.json();
    drawPlan(result.form);
    statusLine.textContent = "Сервер принял данные.";
  } catch {
    statusLine.textContent = "Нет ответа от сервера. План рассчитан на устройстве. Повтори отправку позже.";
    drawPlan(Object.fromEntries(data));
  } finally {
    button.disabled = false;
  }
});
