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

// Hoa mai vàng rơi nhẹ trên nền
(function () {
  const nen = o("hoa-mai");
  if (!nen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const canh = [0, 72, 144, 216, 288]
    .map(g => `<ellipse cx="12" cy="6" rx="4.6" ry="6" fill="#ffd23f" transform="rotate(${g} 12 12)"/>`)
    .join("");
  const hoa = `<svg viewBox="0 0 24 24">${canh}<circle cx="12" cy="12" r="2.6" fill="#e07b00"/></svg>`;
  const soLuong = innerWidth < 600 ? 14 : 24;
  for (let i = 0; i < soLuong; i++) {
    nen.insertAdjacentHTML("beforeend", hoa);
    const el = nen.lastElementChild;
    const co = 14 + Math.random() * 14;
    el.style.width = el.style.height = co + "px";
    el.style.left = Math.random() * 100 + "%";
    el.style.animationDuration = `${10 + Math.random() * 10}s, ${3 + Math.random() * 3}s`;
    el.style.animationDelay = `${-Math.random() * 20}s, ${-Math.random() * 3}s`;
  }
})();
