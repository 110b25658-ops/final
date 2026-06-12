// 取得 DOM 元素
const themeToggleBtn = document.getElementById('theme-toggle');
const likeBtn = document.getElementById('like-btn');
const likeCountSpan = document.getElementById('like-count');

// 初始化點讚數
let likeCount = 0;

// 功能一：切換深淺模式
themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});

// 功能二：點擊計數器 (按讚功能)
likeBtn.addEventListener('click', () => {
    likeCount++;
    likeCountSpan.textContent = likeCount;
    
    // 加點好玩的小特效
    likeBtn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        likeBtn.style.transform = 'scale(1)';
    }, 100);
});