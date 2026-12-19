// Đếm ngược tới 0h mùng 1 Tết Đinh Mùi (06/02/2027, giờ Việt Nam)
const TET = new Date("2027-02-06T00:00:00+07:00");
const o = id => document.getElementById(id);
function chay() {
  let s = Math.max(0, Math.floor((TET - Date.now()) / 1000));
  o("ngay").textContent = Math.floor(s / 86400);
  o("gio").textContent = String(Math.floor(s % 86400 / 3600)).padStart(2, "0");
  o("phut").textContent = String(Math.floor(s % 3600 / 60)).padStart(2, "0");
  o("giay").textContent = String(s % 60).padStart(2, "0");
}
chay(); setInterval(chay, 1000);
