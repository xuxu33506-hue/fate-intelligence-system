// ==========================
// 御神籤邏輯 (omikuji.js)
// ==========================

// 籤文數據庫：包含籤的等級、標題和詳細描述
const OMUKUJI_FORTUNES = [
  { rank: "★ 大吉 ★", title: "萬事如意，鴻運當頭", detail: "今日運勢極佳，無論學業、事業、愛情都將順利發展。請把握良機，勇敢向前。", color: "#ffcc00" },
  { rank: "☆ 吉 ☆", title: "事有所成，漸入佳境", detail: "整體運勢良好，雖有小阻礙，但最終都能克服。適合規劃長遠目標，穩健前行。", color: "#f0e6d2" },
  { rank: "小吉", title: "平順安穩，守成即可", detail: "運勢平穩，沒有大起大落。專注於眼前事務，不宜冒險或做重大改變。", color: "#a5a5a5" },
  { rank: "末吉", title: "黎明在望，稍安勿躁", detail: "目前有些不如意，但已在好轉的路上。保持耐心與信心，情況很快會改善。", color: "#a5a5a5" },
  { rank: "半吉", title: "得失參半，中庸之道", detail: "運氣有好有壞，成敗取決於你的心態。保持謙虛謹慎，避免急功近利。", color: "#a5a5a5" },
  { rank: "▲ 凶 ▲", title: "諸事不宜，謹慎為上", detail: "今日運勢較差，外出需注意安全，行事應三思而後行。保持低調，避開紛爭。", color: "#cc0000" },
  { rank: "★ 大凶 ★", title: "逆境重重，沉著應對", detail: "運勢極為不順，可能面臨嚴峻挑戰。這是一個考驗心性的時刻，保持冷靜，積蓄力量，等待時機。", color: "#cc0000" }
];

// DOM 元素安全抓取
const drawBtn = document.getElementById('draw-btn');
const resultBox = document.getElementById('result-box');

// 抽籤主邏輯
function drawOmikuji() {
  // 1. 隨機選取一個籤文
  const index = Math.floor(Math.random() * OMUKUJI_FORTUNES.length);
  const fortune = OMUKUJI_FORTUNES[index];

  // 2. 顯示結果
  if (resultBox) {
    // 清空舊內容
    resultBox.innerHTML = '';

    // 建立籤運等級標題
    const rankEl = document.createElement('h2');
    rankEl.textContent = `${fortune.rank}`;
    // 使用資料庫中的顏色來突顯籤運
    rankEl.style.color = fortune.color; 
    rankEl.style.fontSize = '2rem';
    resultBox.appendChild(rankEl);

    // 建立標題
    const titleEl = document.createElement('p');
    titleEl.textContent = `籤文標題: ${fortune.title}`;
    resultBox.appendChild(titleEl);

    // 建立詳細內容
    const detailEl = document.createElement('p');
    detailEl.textContent = `詳細解釋: ${fortune.detail}`;
    resultBox.appendChild(detailEl);
    
    // 增加一個提示
    const tipEl = document.createElement('p');
    tipEl.innerHTML = '<br><em>(籤文僅供參考，心誠則靈。)</em>';
    tipEl.style.fontSize = '0.9rem';
    tipEl.style.opacity = '0.7';
    resultBox.appendChild(tipEl);
  }

  // 3. 抽籤後，將按鈕文字改為「再抽一次」
  if (drawBtn) {
    drawBtn.textContent = '再抽一次';
  }
}

// ==========================
// 事件監聽
// ==========================
if (drawBtn) {
  drawBtn.addEventListener('click', drawOmikuji);
} else {
  console.error("找不到抽籤按鈕 (ID: draw-btn)。請檢查 omikuji.html。");
}