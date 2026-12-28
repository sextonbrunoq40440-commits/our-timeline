// ====================== 这里是你要改的地方 ======================

// 1. 你们在一起的开始日期（年, 月-1, 日）
// 注意：月份是从 0 开始的，1月是0，2月是1……
const startDate = new Date(2026, 7, 31);  // 示例：2023年5月20日

// 2. 照片数据（按时间从早到晚写）
// date: 显示的日期文字
// src: 照片路径（放在 photos 文件夹里）
// caption: 照片下面的说明文字
const photos = [
  {
    date: "dd",
    src: "photos/dd.jpg",
    caption: "等待着..."
  },
  {
    date: "2026.08.31",
    src: "photos/2026-08-31.jpg",
    caption: "第一次牵手，并确定关系，紧张又兴奋，同时也是第一次分开，带着喜悦离别（好喜欢你的手💖）。"
  },
  {
    date: "2026.08.312",
    src: "photos/2026-08-312.jpg",
    caption: "第一次给你送花，好在你喜欢。"
  },
  {
    date: "2026.08.313",
    src: "photos/2026-08-313.jpg",
    caption: "有一天，我的手也如此美丽。"
  },
  {
    date: "2026.08.30",
    src: "photos/2026-08-30.jpg",
    caption: "我们一起去拼豆，吃饭的时候还把成果拿出来摆拍了哈哈哈😋"
  },
   {
    date: "2026.08.29",
    src: "photos/2026-08-29.jpg",
    caption: "那晚玩完恐怖游戏的显示器，哈哈哈。"
  },
  {
    date: "2026.08.28",
    src: "photos/2026-08-28.jpg",
    caption: "在前去找你的路上战战兢兢，望着窗外不断变化的风景，期待着与你相见。"
  },
 
   {
    date: "2026.08.18",
    src: "photos/2026-08-18.jpg",
    caption: "你送我的超级无敌牛逼的鼠标。"
  },

  // 继续往下加……
];

// ==============================================================

// 计算在一起的天数
function calculateDays() {
  const today = new Date();
  // 把时间都归零到当天 0 点，避免时区影响
  const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
  const now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  
  const diffTime = now - start;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  document.getElementById("daysTogether").textContent = diffDays;
  
  // 显示开始日期
  const y = startDate.getFullYear();
  const m = String(startDate.getMonth() + 1).padStart(2, "0");
  const d = String(startDate.getDate()).padStart(2, "0");
  document.getElementById("startDateText").textContent = `从 ${y}.${m}.${d} 开始`;
}

// 渲染过去的照片（从新到旧显示，所以先反转数组）
function renderPhotos() {
  const container = document.getElementById("pastSection");
  // 复制一份并反转，让最新的照片在最下面（靠近中间）
  const reversed = [...photos].reverse();

  reversed.forEach((photo, index) => {
    const item = document.createElement("div");
    item.className = "photo-item";
    
    item.innerHTML = `
      <div class="photo-date">${photo.date}</div>
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy">
      <div class="photo-caption">${photo.caption}</div>
    `;
    
    container.appendChild(item);
  });
}

// 滚动时让照片出现动画
function handleScrollAnimation() {
  const items = document.querySelectorAll(".photo-item");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, {
    threshold: 0.15
  });

  items.forEach(item => observer.observe(item));
}

// 页面加载完成后执行
// 页面加载完成后执行
document.addEventListener("DOMContentLoaded", () => {
  calculateDays();
  renderPhotos();
  handleScrollAnimation();

  // 背景音乐控制
  const bgm = document.getElementById('bgm');
  const musicBtn = document.getElementById('musicBtn');

  if (bgm && musicBtn) {
    // 尝试自动播放
    bgm.play().then(() => {
      // 自动播放成功
      musicBtn.classList.add('playing');
      musicBtn.textContent = '❚❚';
    }).catch(() => {
      // 自动播放被浏览器拦截（很常见），保持暂停状态，等待用户点击
      musicBtn.textContent = '♪';
    });

    // 点击按钮切换播放/暂停
    musicBtn.addEventListener('click', () => {
      if (bgm.paused) {
        bgm.play();
        musicBtn.classList.add('playing');
        musicBtn.textContent = '❚❚';
      } else {
        bgm.pause();
        musicBtn.classList.remove('playing');
        musicBtn.textContent = '♪';
      }
    });
  }
});