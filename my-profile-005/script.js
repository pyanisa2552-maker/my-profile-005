/**
 * Website Scripts - My Profile (ญานิศา โรยนรินทร์)
 * รหัสนักศึกษา: 68219010005
 */

document.addEventListener('DOMContentLoaded', function () {
  // ==========================================
  // 1. ปุ่มทักทาย (Greeting Feature)
  // ==========================================
  const greetingBtn = document.getElementById('greetingBtn');
  const greetingMsg = document.getElementById('greetingMessage');

  if (greetingBtn && greetingMsg) {
    greetingBtn.addEventListener('click', function () {
      greetingMsg.textContent = 'สวัสดีค่ะ ยินดีที่ได้รู้จักค่ะ! ยินดีต้อนรับสู่โปรไฟล์ของภู่ค่ะ 🌸';
      greetingMsg.style.color = 'var(--primary-color)';
    });
  }

  // ==========================================
  // 2. Smooth Scrolling สำหรับเมนูนำทาง (Navbar Navigation)
  // ==========================================
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId.startsWith('#')) {
        e.preventDefault();
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
          targetSection.scrollIntoView({
            behavior: 'smooth',
          });
        }
      }
    });
  });

  // ==========================================
  // 3. ระบบสลับโหมดมืด/สว่าง (Dark / Light Theme Toggle)
  // ==========================================
  const themeToggle = document.getElementById('themeToggle');
  const currentTheme = localStorage.getItem('theme') || 'light';

  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeButtonText(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeButtonText(newTheme);
    });
  }

  function updateThemeButtonText(theme) {
    if (themeToggle) {
      themeToggle.textContent = theme === 'dark' ? '☀️ โหมดสว่าง' : '🌙 โหมดมืด';
    }
  }

  // ==========================================
  // 4. ข้อความต้อนรับตามช่วงเวลา (Dynamic Greeting Banner)
  // ==========================================
  const welcomeMsg = document.getElementById('welcomeMessage');
  if (welcomeMsg) {
    const hours = new Date().getHours();
    let timeGreeting = 'สวัสดี';
    if (hours >= 5 && hours < 12) {
      timeGreeting = '🌅 อรุณสวัสดิ์ยามเช้า';
    } else if (hours >= 12 && hours < 18) {
      timeGreeting = '☀️ สวัสดีตอนบ่าย';
    } else {
      timeGreeting = '🌙 สวัสดีตอนค่ำ';
    }
    welcomeMsg.innerHTML = `${timeGreeting}! ยินดีต้อนรับเข้าสู่เว็บไซต์ Portfolio ของ <strong>ญานิศา โรยนรินทร์ (ภู่)</strong>`;
  }

  // ==========================================
  // 5. ระบบประมาณค่าบริการพัฒนาเว็บไซต์ (Cost Estimator)
  // ==========================================
  const calcBtn = document.getElementById('calcBtn');
  const resetBtn = document.getElementById('resetBtn');
  const pageInput = document.getElementById('pageCount');
  const optResponsive = document.getElementById('optResponsive');
  const optSeo = document.getElementById('optSeo');
  const resultDiv = document.getElementById('result');

  if (calcBtn && resultDiv) {
    calcBtn.addEventListener('click', function () {
      const pages = Number(pageInput.value);

      if (isNaN(pages) || pages <= 0) {
        resultDiv.classList.remove('hidden');
        resultDiv.style.backgroundColor = '#ffebee';
        resultDiv.style.color = '#c62828';
        resultDiv.style.borderColor = '#ef9a9a';
        resultDiv.innerHTML = '⚠️ กรุณาระบุจำนวนหน้าให้ถูกต้อง (อย่างน้อย 1 หน้า)';
        return;
      }

      // การคำนวณราคา
      const basePrice = 500;
      let pageTotal = pages * basePrice;
      let addonTotal = 0;
      let addonList = [];

      if (optResponsive && optResponsive.checked) {
        addonTotal += 300;
        addonList.push('ออกแบบ Responsive (+300 บาท)');
      }
      if (optSeo && optSeo.checked) {
        addonTotal += 500;
        addonList.push('บริการวางโครงสร้าง SEO (+500 บาท)');
      }

      const grandTotal = pageTotal + addonTotal;

      resultDiv.classList.remove('hidden');
      resultDiv.style.backgroundColor = 'var(--result-bg)';
      resultDiv.style.color = 'var(--result-text)';
      resultDiv.style.borderColor = '#81c784';

      let detailsHtml = `
        <strong>สรุปรายการประมาณการค่าบริการ:</strong><br>
        • จำนวนหน้า: ${pages} หน้า (${basePrice.toLocaleString()} บาท/หน้า) = ${pageTotal.toLocaleString()} บาท<br>
      `;

      if (addonList.length > 0) {
        detailsHtml += `• บริการเสริม: ${addonList.join(', ')}<br>`;
      }

      detailsHtml += `<hr style="margin: 10px 0; border: none; border-top: 1px dashed #81c784;">
        <strong style="font-size: 1.2rem;">💵 ค่าบริการรวมทั้งสิ้น: ${grandTotal.toLocaleString()} บาท</strong>
      `;

      resultDiv.innerHTML = detailsHtml;
    });
  }

  if (resetBtn && resultDiv) {
    resetBtn.addEventListener('click', function () {
      pageInput.value = '1';
      if (optResponsive) optResponsive.checked = true;
      if (optSeo) optSeo.checked = false;
      resultDiv.classList.add('hidden');
      resultDiv.innerHTML = '';
    });
  }

  // ==========================================
  // 6. ระบบกรองผลงานตามหมวดหมู่ (01 Project Filter)
  // ==========================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      // สลับคลาส active ให้ปุ่มที่เลือก
      filterBtns.forEach((b) => b.classList.remove('active'));
      this.classList.add('active');

      const filterValue = this.getAttribute('data-filter');

      // กรองผลงานตามหมวดหมู่ หรือแสดงทั้งหมด
      projectItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hide');
        } else {
          item.classList.add('hide');
        }
      });
    });
  });

  // ==========================================
  // 7. แบบฟอร์มติดต่อพร้อมการตรวจสอบข้อมูล (02 Contact Form)
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const contactName = document.getElementById('contactName');
  const contactEmail = document.getElementById('contactEmail');
  const contactMessage = document.getElementById('contactMessage');

  const nameError = document.getElementById('nameError');
  const emailError = document.getElementById('emailError');
  const messageError = document.getElementById('messageError');
  const contactSuccess = document.getElementById('contactSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      let isValid = true;

      // ล้างแจ้งเตือน error เดิม
      nameError.textContent = '';
      emailError.textContent = '';
      messageError.textContent = '';
      contactName.classList.remove('input-error');
      contactEmail.classList.remove('input-error');
      contactMessage.classList.remove('input-error');

      // ตรวจสอบชื่อ
      const nameVal = contactName.value.trim();
      if (!nameVal) {
        nameError.textContent = 'กรุณากรอกชื่อของคุณ';
        contactName.classList.add('input-error');
        isValid = false;
      } else if (nameVal.length < 2) {
        nameError.textContent = 'ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร';
        contactName.classList.add('input-error');
        isValid = false;
      }

      // ตรวจสอบอีเมล
      const emailVal = contactEmail.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailVal) {
        emailError.textContent = 'กรุณากรอกอีเมลของคุณ';
        contactEmail.classList.add('input-error');
        isValid = false;
      } else if (!emailPattern.test(emailVal)) {
        emailError.textContent = 'กรุณากรอกรูปแบบอีเมลให้ถูกต้อง (เช่น user@example.com)';
        contactEmail.classList.add('input-error');
        isValid = false;
      }

      // ตรวจสอบข้อความ
      const msgVal = contactMessage.value.trim();
      if (!msgVal) {
        messageError.textContent = 'กรุณากรอกข้อความที่ต้องการติดต่อ';
        contactMessage.classList.add('input-error');
        isValid = false;
      } else if (msgVal.length < 5) {
        messageError.textContent = 'ข้อความต้องมีความยาวอย่างน้อย 5 ตัวอักษร';
        contactMessage.classList.add('input-error');
        isValid = false;
      }

      // เมื่อข้อมูลถูกต้องครบถ้วน
      if (isValid) {
        contactSuccess.classList.remove('hidden');
        contactSuccess.innerHTML = `
          🎉 <strong>ส่งข้อความสำเร็จ!</strong><br>
          ขอบคุณคุณ <strong>${nameVal}</strong> สำหรับข้อความ<br>
          ระบบได้รับข้อมูลของคุณเรียบร้อยแล้ว และจะติดต่อกลับไปที่อีเมล <em>${emailVal}</em> โดยเร็วที่สุดค่ะ
        `;

        contactForm.reset();

        // เลื่อนหน้าจอมาแสดงผลข้อความแจ้งเตือนสำเร็จ
        contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        contactSuccess.classList.add('hidden');
      }
    });
  }

  // ==========================================
  // 8. แสดงรายละเอียดผลงานแบบ Modal (04 Project Details)
  // ==========================================
  const projectDetails = {
    1: {
      title: 'Web Profile Page',
      category: 'Web',
      description: 'เว็บไซต์แนะนำตนเอง (Portfolio) ในรูปแบบ Responsive Web Design พัฒนาโดยใช้โครงสร้างภาษา HTML5, ตกแต่งสไตล์ด้วย CSS3 ในโทนสีสดใส และเพิ่มลูกเล่นด้วย JavaScript มีระบบนำทาง Smooth Scroll, ระบบสลับโหมดมืด/สว่าง (Dark Mode) และรองรับทุกขนาดหน้าจออย่างสมบูรณ์แบบ',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
      svg: `
        <svg viewBox="0 0 600 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="webGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff80ab"/>
              <stop offset="100%" stop-color="#d81b60"/>
            </linearGradient>
          </defs>
          <rect width="600" height="240" fill="url(#webGrad)"/>
          <rect x="50" y="30" width="500" height="180" rx="10" fill="#ffffff" opacity="0.95"/>
          <circle cx="80" cy="50" r="5" fill="#ff5252"/>
          <circle cx="95" cy="50" r="5" fill="#ffd740"/>
          <circle cx="110" cy="50" r="5" fill="#69f0ae"/>
          <rect x="75" y="75" width="120" height="110" rx="8" fill="#f8bbd0"/>
          <rect x="220" y="80" width="200" height="16" rx="4" fill="#d81b60"/>
          <rect x="220" y="110" width="290" height="10" rx="3" fill="#cfd8dc"/>
          <rect x="220" y="130" width="260" height="10" rx="3" fill="#cfd8dc"/>
          <rect x="220" y="150" width="220" height="10" rx="3" fill="#cfd8dc"/>
          <rect x="220" y="175" width="80" height="20" rx="4" fill="#ad1457"/>
        </svg>
      `
    },
    2: {
      title: 'Web Service Cost Estimator',
      category: 'Web',
      description: 'ระบบประมาณการค่าบริการพัฒนาเว็บไซต์ คำนวณราคาตามจำนวนหน้าที่ต้องการพัฒนา (หน้าละ 500 บาท) พร้อมบริการเสริมพิเศษ เช่น การจัดทำ Responsive Design (+300 บ.) และการวางโครงสร้าง SEO เบื้องต้น (+500 บ.) พร้อมสรุปรายละเอียดค่าใช้จ่ายและยอดรวมแบบ Real-time',
      tags: ['Interactive UI', 'JavaScript Logic', 'Form Calculation', 'Real-time Summary'],
      svg: `
        <svg viewBox="0 0 600 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="estGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#4caf50"/>
              <stop offset="100%" stop-color="#1b5e20"/>
            </linearGradient>
          </defs>
          <rect width="600" height="240" fill="url(#estGrad)"/>
          <rect x="180" y="30" width="240" height="180" rx="14" fill="#ffffff" opacity="0.95"/>
          <rect x="205" y="50" width="190" height="35" rx="6" fill="#e8f5e9"/>
          <text x="375" y="74" font-family="Arial" font-size="18" font-weight="bold" fill="#2e7d32" text-anchor="end">฿ 2,300</text>
          <circle cx="225" cy="115" r="14" fill="#c8e6c9"/>
          <circle cx="270" cy="115" r="14" fill="#c8e6c9"/>
          <circle cx="315" cy="115" r="14" fill="#c8e6c9"/>
          <circle cx="360" cy="115" r="14" fill="#81c784"/>
          <circle cx="225" cy="155" r="14" fill="#c8e6c9"/>
          <circle cx="270" cy="155" r="14" fill="#c8e6c9"/>
          <circle cx="315" cy="155" r="14" fill="#c8e6c9"/>
          <circle cx="360" cy="155" r="14" fill="#4caf50"/>
        </svg>
      `
    },
    3: {
      title: 'Mobile Application Project',
      category: 'App',
      description: 'โครงการพัฒนาแอปพลิเคชันสำหรับอุปกรณ์พกพา ออกแบบโครงสร้าง User Interface ที่เป็นมิตรต่อผู้ใช้งาน มีระบบจัดการข้อมูลและฟังก์ชันที่ตอบโจทย์การใช้งานบนสมาร์ทโฟน รองรับการทำงานทั้งระบบแนวตั้งและแนวนอน',
      tags: ['Mobile Application', 'App Inventor', 'UI/UX Design', 'Android APK'],
      svg: `
        <svg viewBox="0 0 600 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="appGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ab47bc"/>
              <stop offset="100%" stop-color="#4a148c"/>
            </linearGradient>
          </defs>
          <rect width="600" height="240" fill="url(#appGrad)"/>
          <rect x="235" y="20" width="130" height="200" rx="16" fill="#ffffff" opacity="0.95"/>
          <rect x="250" y="45" width="100" height="145" rx="6" fill="#f3e5f5"/>
          <circle cx="300" cy="32" r="3" fill="#9c27b0"/>
          <circle cx="300" cy="205" r="5" fill="#ce93d8"/>
          <rect x="260" y="60" width="80" height="30" rx="4" fill="#ab47bc"/>
          <rect x="260" y="100" width="80" height="15" rx="3" fill="#ba68c8"/>
          <rect x="260" y="125" width="80" height="15" rx="3" fill="#ba68c8"/>
          <rect x="260" y="150" width="80" height="25" rx="5" fill="#7b1fa2"/>
        </svg>
      `
    },
    4: {
      title: 'Graphic & Poster Design',
      category: 'Design',
      description: 'ผลงานการออกแบบสื่อกราฟิก โปสเตอร์ประชาสัมพันธ์ และสื่อมัลติมีเดียสำหรับเผยแพร่บนโซเชียลมีเดีย มีการจัดวาง Composition, การคัดเลือก Color Palette โทนพาสเทลและสีสันสดใส รวมทั้งการจัด Typography ที่ดึงดูดกลุ่มเป้าหมายได้อย่างลงตัว',
      tags: ['Graphic Design', 'Canva', 'Photoshop', 'Typography', 'Color Theory'],
      svg: `
        <svg viewBox="0 0 600 240" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="dsgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#ff7043"/>
              <stop offset="100%" stop-color="#e64a19"/>
            </linearGradient>
          </defs>
          <rect width="600" height="240" fill="url(#dsgGrad)"/>
          <rect x="190" y="30" width="220" height="180" rx="10" fill="#ffffff" opacity="0.95"/>
          <polygon points="210,170 270,100 320,150 350,120 390,170" fill="#ffab91"/>
          <circle cx="340" cy="80" r="18" fill="#ffd54f"/>
          <rect x="210" y="185" width="180" height="12" rx="3" fill="#ff7043"/>
        </svg>
      `
    }
  };

  const projectModal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const modalCloseActionBtn = document.getElementById('modalCloseActionBtn');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDescription = document.getElementById('modalDescription');
  const modalImageContainer = document.getElementById('modalImageContainer');
  const modalTags = document.getElementById('modalTags');
  const viewDetailBtns = document.querySelectorAll('.view-detail-btn');

  function openProjectModal(id) {
    const data = projectDetails[id];
    if (!data || !projectModal) return;

    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalDescription.textContent = data.description;
    modalImageContainer.innerHTML = data.svg;

    // แท็กเทคโนโลยี
    modalTags.innerHTML = data.tags.map((t) => `<span class="tag">${t}</span>`).join(' ');

    projectModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // ป้องกันการเลื่อนพื้นหลัง
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  viewDetailBtns.forEach((btn) => {
    btn.addEventListener('click', function () {
      const id = this.getAttribute('data-id');
      openProjectModal(id);
    });
  });

  if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
  if (modalCloseActionBtn) modalCloseActionBtn.addEventListener('click', closeProjectModal);

  // ปิดเมื่อคลิกนอกหน้าต่าง Modal
  if (projectModal) {
    projectModal.addEventListener('click', function (e) {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  // ปิดเมื่อกดปุ่ม Escape (Esc)
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && projectModal && !projectModal.classList.contains('hidden')) {
      closeProjectModal();
    }
  });

  // ==========================================
  // 9. แบบฟอร์มสมัครสมาชิก (Registration Form - register.html)
  // ==========================================
  const registerForm = document.getElementById('registerForm');
  const registerSuccess = document.getElementById('registerSuccess');

  if (registerForm && registerSuccess) {
    registerForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const fullname = document.getElementById('regFullname').value.trim();
      const email = document.getElementById('regEmail').value.trim();
      const phone = document.getElementById('regPhone').value.trim();
      const birthdate = document.getElementById('regBirthdate').value;
      const genderChecked = registerForm.querySelector('input[name="gender"]:checked');
      const gender = genderChecked ? genderChecked.value : '-';
      const hobbyChecked = registerForm.querySelectorAll('input[name="hobbies"]:checked');
      const hobbies = Array.from(hobbyChecked).map((cb) => cb.value);
      const education = document.getElementById('regEducation').value;

      registerSuccess.innerHTML = '';
      const heading = document.createElement('strong');
      heading.textContent = '🎉 สมัครสมาชิกสำเร็จ!';

      const details = document.createElement('div');
      details.style.marginTop = '8px';

      const rows = [
        `ชื่อ-นามสกุล: ${fullname}`,
        `อีเมล: ${email}`,
        `เบอร์โทรศัพท์: ${phone}`,
        `วันเดือนปีเกิด: ${birthdate}`,
        `เพศ: ${gender}`,
        `งานอดิเรก: ${hobbies.length > 0 ? hobbies.join(', ') : 'ไม่ได้ระบุ'}`,
        `ระดับการศึกษา: ${education}`,
      ];

      rows.forEach((line) => {
        const p = document.createElement('p');
        p.textContent = `• ${line}`;
        details.appendChild(p);
      });

      registerSuccess.appendChild(heading);
      registerSuccess.appendChild(details);
      registerSuccess.classList.remove('hidden');
      registerSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    registerForm.addEventListener('reset', function () {
      registerSuccess.classList.add('hidden');
      registerSuccess.innerHTML = '';
    });
  }
});
