// 0. 導覽列選中狀態切換與手機漢堡選單
const navLinkItems = document.querySelectorAll('.nav-link');
const navLinksEl = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');

if (mobileMenuBtn && navLinksEl) {
  mobileMenuBtn.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
  });
}

navLinkItems.forEach((link) => {
  link.addEventListener('click', (e) => {
    navLinkItems.forEach((l) => l.classList.remove('active'));
    link.classList.add('active');
    if (navLinksEl) navLinksEl.classList.remove('open');
    if (link.getAttribute('href') === '#top') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
});

// 1. STREAM 素養互動頁籤
const streamData = {
  S: {
    icon: '🔬',
    title: 'S - (科學)：',
    text: '科學是萬物的根基，孩子在仁智教育的課程中可以建立優秀的分析能力、實事求是的求學態度，並且在未來的 AI 科技中，能夠快速接軌產業發展所需的競爭力。'
  },
  T: {
    icon: '🧬',
    title: 'T - (科技)：',
    text: '透過動手操作科技教具與數位工具，培養孩子運算思維與解決問題的能力，讓科技成為探索世界的好夥伴。'
  },
  R: {
    icon: '🔎',
    title: 'R - (閱讀)：',
    text: '結合主題繪本與教師編審手冊紀錄本，引導孩子從觀察中閱讀世界、整理思緒並完整表達自己的想法。'
  },
  E: {
    icon: '💡',
    title: 'E - (工程)：',
    text: '從設計藍圖到動手組裝，讓孩子在不斷嘗試與修正的過程中，理解結構、力學與工程設計的核心精神。'
  },
  A: {
    icon: '🖌️',
    title: 'A - (藝術)：',
    text: '將美感與創意融入科學實驗與手作作品中，鼓勵孩子大膽想像、自由創作，展現獨一無二的個人風格。'
  },
  M: {
    icon: '🧮',
    title: 'M - (數學)：',
    text: '把抽象的數學概念轉化為生活中的趣味挑戰，透過測量、比例與幾何應用，讓孩子愛上邏輯思考。'
  }
};

const streamTabs = document.querySelectorAll('.stream-tab');
const streamVisual = document.getElementById('streamVisual');
const streamTitle = document.getElementById('streamTitle');
const streamText = document.getElementById('streamText');

streamTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    streamTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    const item = streamData[tab.dataset.key];
    streamVisual.textContent = item.icon;
    streamTitle.textContent = item.title;
    streamText.textContent = item.text;
  });
});

// 3. 報名彈窗
const registerModal = document.getElementById('registerModal');
const openModalBtn = document.getElementById('openModalBtn');
const openModalNav = document.getElementById('openModalNav');
const fabRegister = document.getElementById('fabRegister');
const closeModalBtn = document.getElementById('closeModalBtn');
const campSelect = document.getElementById('campSelect');
const registerForm = document.getElementById('registerForm');
const formSuccess = document.getElementById('formSuccess');

function openModal(campName) {
  if (campName) {
    campSelect.value = campName;
  }
  formSuccess.hidden = true;
  registerModal.classList.add('open');
}

function closeModal() {
  registerModal.classList.remove('open');
}

const heroRegisterBtn = document.getElementById('heroRegisterBtn');
if (heroRegisterBtn) {
  heroRegisterBtn.addEventListener('click', () => openModal('2027 寒假首發・STREAM 素養探索實作營'));
}
openModalNav.addEventListener('click', () => openModal());
if (fabRegister) fabRegister.addEventListener('click', () => openModal());
closeModalBtn.addEventListener('click', closeModal);
registerModal.addEventListener('click', (e) => {
  if (e.target === registerModal) closeModal();
});

const flagshipRegisterBtn = document.getElementById('flagshipRegisterBtn');
if (flagshipRegisterBtn) {
  flagshipRegisterBtn.addEventListener('click', () => openModal('2027 寒假首發・STREAM 素養探索實作營'));
}

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.hidden = false;
  registerForm.reset();
});

// 4. 會員登入／註冊彈窗
const authModal = document.getElementById('authModal');
const openAuthBtn = document.getElementById('openAuthBtn');
const closeAuthBtn = document.getElementById('closeAuthBtn');
const authTabs = document.querySelectorAll('.auth-tab');
const authNameField = document.getElementById('authNameField');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authForm = document.getElementById('authForm');
const authSuccess = document.getElementById('authSuccess');

let authMode = 'login';

if (openAuthBtn) {
  openAuthBtn.addEventListener('click', () => {
    authSuccess.hidden = true;
    authModal.classList.add('open');
  });
}

if (closeAuthBtn) {
  closeAuthBtn.addEventListener('click', () => authModal.classList.remove('open'));
}

if (authModal) {
  authModal.addEventListener('click', (e) => {
    if (e.target === authModal) authModal.classList.remove('open');
  });
}

authTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    authTabs.forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    authMode = tab.dataset.auth;
    authNameField.style.display = authMode === 'register' ? 'flex' : 'none';
    authSubmitBtn.textContent = authMode === 'register' ? '註冊帳號' : '登入';
    authSuccess.hidden = true;
  });
});

if (authForm) {
  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    authSuccess.textContent = authMode === 'register'
      ? '✅ 註冊成功！歡迎加入仁智教育。'
      : '✅ 登入成功！';
    authSuccess.hidden = false;
    authForm.reset();
  });
}

