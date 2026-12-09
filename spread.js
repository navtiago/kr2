// Показываем выбранное фото в этой вкладке. Файл не отправляется на сервер.
const photo = document.getElementById("spread-image");
const picker = document.getElementById("spread-file");
const removePhoto = document.getElementById("remove-photo");
const empty = document.getElementById("empty-spread");
const choose = document.getElementById("choose-photo");
const message = document.getElementById("photo-status");
const storageKey = "kr1.photo.v1";

function showPhoto(source) {
  if (source) photo.src = source;
  else photo.removeAttribute("src");
  photo.hidden = !source;
  removePhoto.hidden = !source;
  empty.hidden = Boolean(source);
  choose.textContent = source ? "Заменить фото" : "Выбрать фото разворота";
  message.textContent = "";
}

function restorePhoto() {
  try {
    showPhoto(sessionStorage.getItem(storageKey));
  } catch {
    showPhoto(null);
  }
}

function clearPhoto() {
  try { sessionStorage.removeItem(storageKey); } catch {}
  showPhoto(null);
}

choose.onclick = function () { picker.click(); };
removePhoto.onclick = clearPhoto;
photo.onerror = function () {
  clearPhoto();
  message.textContent = "Не удалось показать файл. Выбери изображение JPEG или PNG.";
};

picker.onchange = function () {
  const file = picker.files[0];
  if (!file) return;
  picker.value = "";
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    message.textContent = "Выбери фотографию в формате JPEG, PNG или WebP.";
    return;
  }
  const reader = new FileReader();
  reader.onload = function () {
    showPhoto(reader.result);
    try {
      sessionStorage.removeItem(storageKey);
      sessionStorage.setItem(storageKey, reader.result);
    } catch {
      message.textContent = "На следующей странице выбери фотографию ещё раз.";
    }
  };
  reader.onerror = function () { message.textContent = "Не удалось прочитать файл."; };
  reader.readAsDataURL(file);
};

restorePhoto();
window.addEventListener("pageshow", function (event) {
  if (event.persisted) restorePhoto();
});
