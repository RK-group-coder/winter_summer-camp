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
  if (campName && campSelect) {
    campSelect.value = campName;
  }
  if (formSuccess) formSuccess.hidden = true;
  if (registerModal) registerModal.classList.add('open');
}

function closeModal() {
  registerModal.classList.remove('open');
}

const heroRegisterBtn = document.getElementById('heroRegisterBtn');
if (heroRegisterBtn) {
  heroRegisterBtn.addEventListener('click', () => openModal('2027 寒假首發・STREAM 素養探索實作營'));
}
const pricingRegisterBtn = document.getElementById('pricingRegisterBtn');
if (pricingRegisterBtn) {
  pricingRegisterBtn.addEventListener('click', () => openModal('2027 寒假首發・STREAM 素養探索實作營'));
}
if (openModalNav) openModalNav.addEventListener('click', () => openModal());
if (fabRegister) fabRegister.addEventListener('click', () => openModal());
if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
if (registerModal) {
  registerModal.addEventListener('click', (e) => {
    if (e.target === registerModal) closeModal();
  });
}

const flagshipRegisterBtn = document.getElementById('flagshipRegisterBtn');
if (flagshipRegisterBtn) {
  flagshipRegisterBtn.addEventListener('click', () => openModal('2027 寒假首發・STREAM 素養探索實作營'));
}

if (registerForm) {
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (formSuccess) formSuccess.hidden = false;
    registerForm.reset();
  });
}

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

// 5. 政策條款白紙黑字閱讀彈窗
const policyContent = {
  privacy: {
    title: '隱私權政策',
    html: `
      <p>仁智教育 JZ（以下簡稱「本團隊」）重視每位家長與學員的個人資料保護，依據中華民國《個人資料保護法》訂定本隱私權政策，說明本團隊如何蒐集、處理及利用您的個人資料。</p>
      <h4>一、資料蒐集範圍與目的</h4>
      <ul>
        <li>報名營隊及課程諮詢時，本團隊將蒐集家長姓名、聯絡電話、電子郵件、學員姓名、就讀年級及必要之健康或飲食注意事項。</li>
        <li>上述資料僅用於課程報名確認、營期通知、緊急聯繫、保險投保（如有）及售後服務使用，絕不挪作他用或出售予第三方。</li>
      </ul>
      <h4>二、肖像權授權</h4>
      <p>報名課程即同意授權仁智教育 JZ 於營隊活動進行影像拍攝，並同意將活動照片及影片使用於仁智教育 JZ 之官方網站、社群媒體及行銷宣傳用途。</p>
      <h4>三、個人資料保護與權利行使</h4>
      <p>您可隨時透過官方 LINE（@531gfzwd）請求查詢、閱覽、更正或刪除您的個人資料。</p>
    `
  },
  terms: {
    title: '服務條款',
    html: `
      <p>歡迎報名參加仁智教育 JZ 所舉辦之寒暑期營隊與相關課程。當您完成報名程序時，即表示已詳細閱讀、瞭解並同意遵守以下條款：</p>
      <h4>一、報名與名額保留</h4>
      <ul>
        <li>本營隊採精緻小班制（單堂上限 20 位學員），名額依完成報名與繳費之順序保留。</li>
        <li>學員報名時請確認符合建議年級，以確保最佳學習體驗。</li>
      </ul>
      <h4>二、課堂安全與學習規範</h4>
      <ul>
        <li>為維護全體學員安全，學員應遵守授課導師與助教之實驗及手作操作指示，切勿任意奔跑或擅離教室。</li>
        <li>手機管理採取信任制，不強制統一收取；惟若學員於課堂中頻繁使用手機影響學習，經老師多次提醒未改善者，將暫時代為保管並於當日放學時歸還。</li>
      </ul>
      <h4>三、天災或不可抗力因素</h4>
      <p>若營隊期間遇颱風、地震等天災，經當地縣市政府宣布停止上班上課，本團隊將配合停課並另行公告補課或按比例退費方案，保障學員安全與權益。</p>
      <h4>四、智慧財產權</h4>
      <p>本網站與營隊課程之講義、教案、圖片及品牌標誌均受智慧財產權保護，未經本團隊書面同意，請勿轉載或作商業使用。</p>
    `
  },
  refund: {
    title: '退款政策',
    html: `
      <p>為保障家長與學員之消費權益，並兼顧小班制教材備料與場地成本，仁智教育 JZ 退費標準如下：</p>
      <h4>一、退費計算標準</h4>
      <ul>
        <li><strong>開課前 30 日（含）以上申請</strong>：退還已繳總費用之 <strong>100%</strong>（扣除轉帳手續費）。</li>
        <li><strong>開課前 15 日至 29 日申請</strong>：退還已繳總費用之 <strong>90%</strong>。</li>
        <li><strong>開課前 8 日至 14 日申請</strong>：退還已繳總費用之 <strong>70%</strong>。</li>
        <li><strong>開課前 7 日內（含開課當日及開課後）</strong>：因教學場地、十項手作材料包及營養餐點均已完成預訂與備料，恕<strong>不予退費</strong>；惟可選擇<strong>免費轉讓名額</strong>予其他符合年級之親友學員。</li>
      </ul>
      <h4>二、名額轉讓</h4>
      <p>若學員臨時無法參加，最遲於開課前 1 日聯繫官方 LINE，可免費將名額轉讓予其他符合年級之親友學員。</p>
      <h4>三、退費申請方式</h4>
      <p>請私訊官方 LINE（<strong>@531gfzwd</strong>）提供學員姓名、報名梯次與退款帳戶資訊，本團隊將於確認後 7 個工作天內完成匯款。</p>
    `
  },
  antifraud: {
    title: '防詐騙宣導',
    html: `
      <p>近期詐騙手法層出不窮，仁智教育 JZ 特此提醒所有家長提高警覺，切勿輕信不明來電或陌生簡訊：</p>
      <h4>一、本團隊「絕對不會」做的事</h4>
      <ul>
        <li>絕不會以「誤設分期付款」、「重複扣款」、「報名系統出錯」等理由要求您操作 ATM、網路銀行或購買遊戲點數。</li>
        <li>絕不會透過非官方之私人帳號索取您的信用卡卡號、安全碼（CVV）或簡訊驗證碼（OTP）。</li>
        <li>絕不會於非服務時間（週一至週日 12:00～24:00 以外）主動致電要求您進行金融帳戶操作。</li>
      </ul>
      <h4>二、唯一官方查證管道</h4>
      <ul>
        <li><strong>官方網站</strong>：https://jzlearn.org</li>
        <li><strong>官方 LINE 帳號</strong>：@531gfzwd（週一至週日 12:00～24:00）</li>
      </ul>
      <h4>三、遇疑似詐騙處理方式</h4>
      <p>若您接獲任何可疑電話或訊息，請保持冷靜、切勿依對方指示操作，並立即透過本團隊官方 LINE 查證，或撥打內政部警政署 <strong>165 反詐騙諮詢專線</strong>尋求協助。</p>
    `
  }
};

const policyModal = document.getElementById('policyModal');
const policyTitle = document.getElementById('policyTitle');
const policyBody = document.getElementById('policyBody');
const closePolicyBtn = document.getElementById('closePolicyBtn');
const policyLinks = document.querySelectorAll('.policy-link');

policyLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const data = policyContent[link.dataset.policy];
    if (!data) return;
    policyTitle.textContent = data.title;
    policyBody.innerHTML = data.html;
    policyModal.classList.add('open');
  });
});

if (closePolicyBtn) {
  closePolicyBtn.addEventListener('click', () => policyModal.classList.remove('open'));
}
if (policyModal) {
  policyModal.addEventListener('click', (e) => {
    if (e.target === policyModal) policyModal.classList.remove('open');
  });
}

