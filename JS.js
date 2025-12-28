// ==========================
// 全域設定
// ==========================
const VIDEO_BASE = ''; // 若影片放在 /videos/ 資料夾，改成 'videos'

// 安全抓取 DOM
const coverScreen    = document.getElementById('cover-screen');   // 封面容器
const startBtn       = document.getElementById('start-btn');      // 開始按鈕
const video          = document.getElementById('intro-video');    // 開場影片 <video>
const videoContainer = document.getElementById('video-container');// 開場影片的容器
const mainMenu       = document.getElementById('main-menu');      // 主選單容器

// 三張卡的角色圖
const tarotEl = document.getElementById('tarot-char');
const faceEl  = document.getElementById('face-char');
const rrEl    = document.getElementById('rr-char');
const omikujiEl = document.getElementById('omikuji-char');
// ==========================
// 建立教學影片容器（若 HTML 沒現成）
// ==========================
let tutorialVideoContainer = document.getElementById('tutorial-video-container');
if (!tutorialVideoContainer) {
  tutorialVideoContainer = document.createElement('div');
  tutorialVideoContainer.id = 'tutorial-video-container';
  Object.assign(tutorialVideoContainer.style, {
    position: 'fixed',
    top: '0', left: '0',
    width: '100vw', height: '100vh',
    background: 'black',
    display: 'none',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: '30'
  });
  document.body.appendChild(tutorialVideoContainer);
}

let tutorialVideo = document.getElementById('tutorial-video');
if (!tutorialVideo) {
  tutorialVideo = document.createElement('video');
  tutorialVideo.id = 'tutorial-video';
  tutorialVideo.controls = true;      // 顯示控制列方便操作/測試
  tutorialVideo.playsInline = true;   // iOS 內嵌播放更穩
  tutorialVideo.preload = 'metadata'; // 先載入 metadata
  tutorialVideo.muted = false;        // 有互動觸發，一般可播有聲
  tutorialVideo.style.maxWidth = '100%';
  tutorialVideo.style.maxHeight = '100%';
  tutorialVideo.style.objectFit = 'contain';
  tutorialVideoContainer.appendChild(tutorialVideo);
}

// ==========================
// 共用工具
// ==========================
function joinPath(base, name) {
  if (!base) return name;
  return base.replace(/\/?$/, '/') + name;
}

function show(el, display = 'block') { if (el) el.style.display = display; }
function hide(el) { if (el) el.style.display = 'none'; }

// 統一播放教學影片（含錯誤處理與快取破壞）
function playTutorial(rawName) {
  const src = joinPath(VIDEO_BASE, rawName) + '?ts=' + Date.now(); // cache-buster

  // 切畫面
  hide(mainMenu);
  show(tutorialVideoContainer, 'flex');

  // 重置來源避免殘留
  tutorialVideo.pause();
  tutorialVideo.removeAttribute('src');
  tutorialVideo.load();

  // 事件（一次性）
  const onError = () => {
    const err = tutorialVideo.error;
    const code = err ? err.code : '未知';
    alert(`無法播放影片：${rawName}\n可能原因：\n1) 路徑或檔名大小寫不一致\n2) 檔案不存在\n3) 影片編碼瀏覽器不支援（請用 H.264 + AAC）\n\nMediaError code: ${code}（1=aborted,2=network,3=decode,4=src不支援）`);
    console.error('[video error]', err);
    hide(tutorialVideoContainer);
    show(mainMenu);
  };
  const once = (el, ev, fn) => {
    const h = (e) => { el.removeEventListener(ev, h); fn(e); };
    el.addEventListener(ev, h);
  };

  once(tutorialVideo, 'error', onError);
  once(tutorialVideo, 'canplay', () => {
    console.log('[tutorial canplay] 影片可播放 → 嘗試 play()');
    tutorialVideo.play().catch(e => {
      console.warn('[tutorial play() blocked]', e);
      // 某些瀏覽器需要再一次使用者互動
      alert('瀏覽器阻擋自動播放，請點擊播放鍵或再次點擊畫面。');
    });
  });

  // 設定來源並載入
  tutorialVideo.src = src;
  tutorialVideo.load();
}

// ==========================
// 開場影片（START.mp4）邏輯
// ==========================
if (startBtn) {
  startBtn.addEventListener('click', () => {
    hide(coverScreen);
    show(videoContainer, 'flex');
    if (video) {
      video.currentTime = 0;
      video.play().catch(e => {
        console.warn('[intro play() blocked]', e);
        alert('瀏覽器阻擋自動播放，請點擊播放鍵。');
      });
    } else {
      // 沒有開場影片就直接進主選單
      hide(videoContainer);
      show(mainMenu);
    }
  });
}

// 任意鍵：跳過目前影片（開場或教學）
document.addEventListener('keydown', () => {
  if (videoContainer && videoContainer.style.display !== 'none') {
    // 跳過開場
    if (video) video.pause();
    hide(videoContainer);
    show(mainMenu);
  } else if (tutorialVideoContainer.style.display !== 'none') {
    // 跳過教學
    tutorialVideo.pause();
    hide(tutorialVideoContainer);
    show(mainMenu);
  }
});

// 開場影片播完 → 進入主畫面
if (video) {
  video.addEventListener('ended', () => {
    hide(videoContainer);
    show(mainMenu);
  });
}

// 教學影片播完 → 回主選單
tutorialVideo.addEventListener('ended', () => {
  hide(tutorialVideoContainer);
  show(mainMenu);
});

// ==========================
// 三張卡片：點擊播放各自教學
// ==========================
// 1) 塔羅牌（tarot.mp4）
tarotEl?.addEventListener('click', () => {
  playTutorial('tarot.mp4'); // 檔名需與實體檔一致（你已上傳 tarot.mp4）
});

// 2) 面相占卜（FACE.mp4）※注意大小寫
faceEl?.addEventListener('click', () => {
  playTutorial('FACE.mp4'); // 你的檔案名是大寫 FACE.mp4，請保持一致
});

// 3) 生命靈數 / RR 影片（rr.mp4）
rrEl?.addEventListener('click', () => {
  playTutorial('rr.mp4'); // 你的檔案名是小寫 rr.mp4
});
// 4) 御神籤（OMIKUJI.mp4）
omikujiEl?.addEventListener('click', () => {
  playTutorial('OMIKUJI.mp4'); // 請確保教學影片檔名為 OMIKUJI.mp4
});
// ==========================
// 附：若要改成 /videos 資料夾：
// 1) 把 VIDEO_BASE 改成 'videos'
// 2) 確保檔案放在 /videos 下
// ==========================
