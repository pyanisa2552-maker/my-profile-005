document.addEventListener('DOMContentLoaded', function () {
  // ฟังก์ชันเดิมของปุ่มทักทาย
  const greetingBtn = document.getElementById('greetingBtn');
  const message = document.getElementById('greetingMessage');

  if (greetingBtn && message) {
    greetingBtn.addEventListener('click', function () {
      message.textContent = 'สวัสดีค่ะ ยินดีที่ได้รู้จักค่ะ';
    });
  }

  // เพิ่มระบบ Smooth Scroll เมื่อคลิกเมนูนำทาง
  const navLinks = document.querySelectorAll('.nav-links a');

  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: 'smooth',
        });
      }
    });
  });
});
// ระบบข้อความต้อนรับ
let visitorName = prompt("กรุณากรอกชื่อของคุณ");

document.getElementById("welcome").innerHTML =
  "ยินดีต้อนรับคุณ " + visitorName +
  " เข้าสู่เว็บไซต์ Portfolio ของฉัน";

// ระบบคำนวณค่าบริการเว็บไซต์
function calculateCost() {

  let pages = Number(prompt("ต้องการทำเว็บไซต์กี่หน้า"));

  let total = pages * 500;

  document.getElementById("result").innerHTML =
    "จำนวนหน้าที่ต้องการ: " + pages + " หน้า<br>" +
    "ค่าบริการรวม: " + total + " บาท";
}