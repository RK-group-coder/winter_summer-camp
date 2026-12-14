// 1. 營隊主題輪播
const campTrack = document.getElementById('campTrack');
const campPrev = document.getElementById('campPrev');
const campNext = document.getElementById('campNext');
const campDots = document.getElementById('campDots');
const campCards = document.querySelectorAll('.camp-card');

let currentIndex = 0;

function getVisibleCount() {
  return window.innerWidth <= 900 ? 1 : 3;
}

function getMaxIndex() {
  return Math.max(0, campCards.length - getVisibleCount());
}

function renderDots() {
  campDots.innerHTML = '';
  const max = getMaxIndex();
  for (let i = 0; i <= max; i++) {
    const dot = document.createElement('button');
    dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
    dot.setAttribute('aria-label', `第 ${i + 1} 頁`);
    dot.addEventListener('click', () => goToSlide(i));
    campDots.appendChild(dot);
  }
}

function goToSlide(index) {
  const max = getMaxIndex();
  currentIndex = Math.max(0, Math.min(index, max));
  const cardWidth = campCards[0].offsetWidth + 24;
  campTrack.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
  renderDots();
}

campPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
campNext.addEventListener('click', () => goToSlide(currentIndex + 1));
window.addEventListener('resize', () => goToSlide(currentIndex));
renderDots();

// 2. STREAM 素養互動頁籤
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

openModalBtn.addEventListener('click', () => openModal());
openModalNav.addEventListener('click', () => openModal());
fabRegister.addEventListener('click', () => openModal());
closeModalBtn.addEventListener('click', closeModal);
registerModal.addEventListener('click', (e) => {
  if (e.target === registerModal) closeModal();
});

campCards.forEach((card) => {
  card.addEventListener('click', () => openModal(card.dataset.camp));
});

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formSuccess.hidden = false;
  registerForm.reset();
});
