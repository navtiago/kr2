const today = new Date();
function localDate(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return date.getFullYear() + "-" + month + "-" + day;
}
document.querySelector("[name=sent_on]").value = localDate(today);
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
document.querySelector("[name=shoot_date]").value = localDate(tomorrow);
