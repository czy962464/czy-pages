<template>
  <div class="emperor-page">
    <div class="phone-frame">
      <!-- 顶部宫殿背景与光效 -->
      <div class="palace-bg"></div>
      <div class="palace-overlay"></div>

      <!-- 页面大标题 -->
      <h1 class="main-title">输入生日穿越成皇帝</h1>

      <!-- 核心卡片 -->
      <div class="card-container">
        <!-- 视图1：匹配结果 -->
        <div class="view" :class="{ active: currentView === 'result' }">
          <div class="emblem-box">
            <svg
              class="dragon-seal"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f9e4a6" />
                  <stop offset="45%" stop-color="#d7b160" />
                  <stop offset="80%" stop-color="#9e762c" />
                  <stop offset="100%" stop-color="#e6c87e" />
                </linearGradient>
                <radialGradient id="centerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#f3d88f" />
                  <stop offset="100%" stop-color="#b68b3c" />
                </radialGradient>
              </defs>
              <g fill="url(#goldGrad)" stroke="#594114" stroke-width="1.2">
                <path
                  d="M100 12 C88 12 78 20 76 30 C70 26 62 28 60 35 C68 38 74 42 78 48 C68 50 60 58 62 68 C70 64 78 62 84 66 C76 76 74 88 80 98 C70 108 68 124 78 136 C70 148 74 162 86 168 C90 158 98 152 106 152 C112 162 122 168 134 164 C142 156 146 144 140 134 C152 128 158 114 150 102 C156 90 154 76 144 68 C148 56 142 44 130 42 C134 32 128 20 116 18 C112 12 106 12 100 12 Z" />
                <path
                  d="M42 82 C26 96 24 122 38 140 C48 152 42 170 28 174 C48 182 68 172 72 154 C64 144 62 126 72 114 C56 112 48 98 54 84 Z" />
                <path
                  d="M158 82 C174 96 176 122 162 140 C152 152 158 170 172 174 C152 182 132 172 128 154 C136 144 138 126 128 114 C144 112 152 98 146 84 Z" />
                <path
                  d="M72 156 C84 172 116 172 128 156 C136 168 124 184 100 186 C76 184 64 168 72 156 Z" />
              </g>
              <rect
                x="58"
                y="58"
                width="84"
                height="84"
                rx="8"
                fill="url(#centerGrad)"
                stroke="#6e521c"
                stroke-width="2.5" />
              <rect
                x="64"
                y="64"
                width="72"
                height="72"
                rx="5"
                fill="none"
                stroke="#7d5e22"
                stroke-width="1.2"
                stroke-dasharray="4 2" />
              <path
                d="M78 114 C86 100 104 104 108 92 C112 82 100 76 92 82 C86 86 88 94 96 94 C106 94 116 104 118 116 C110 122 96 120 88 112 C80 104 74 106 78 114 Z"
                fill="#6b4e18"
                opacity="0.85" />
              <circle cx="102" cy="80" r="3.5" fill="#f9e4a6" />
            </svg>
          </div>

          <div class="emperor-name">{{ currentEmperor.name }}</div>
          <div class="emperor-title">{{ currentEmperor.title }}</div>
          <div class="emperor-desc">{{ currentEmperor.desc }}</div>

          <div class="action-row">
            <button class="btn-primary" @click="switchView('detail')">
              查看功过详情
            </button>
            <button class="btn-secondary" @click="switchView('picker')">
              重新匹配
            </button>
          </div>
        </div>

        <!-- 视图2：生日选择 -->
        <div class="view" :class="{ active: currentView === 'picker' }">
          <div class="date-display">
            <span>{{ month }}</span><span class="unit">月</span><span>{{ day }}</span><span class="unit">日</span>
          </div>
          <div class="date-subtitle">选择出生月日（含 2 月 29 日）</div>

          <div class="picker-row">
            <div class="picker-pill">
              <button class="picker-btn" @click="changeDate('month', -1)">−</button>
              <span class="picker-label">月</span>
              <button class="picker-btn" @click="changeDate('month', 1)">+</button>
            </div>
            <div class="picker-pill">
              <button class="picker-btn" @click="changeDate('day', -1)">−</button>
              <span class="picker-label">日</span>
              <button class="picker-btn" @click="changeDate('day', 1)">+</button>
            </div>
          </div>

          <button class="gold-btn" @click="matchEmperor">匹配皇帝</button>
        </div>

        <!-- 视图3：功过详情 -->
        <div class="view" :class="{ active: currentView === 'detail' }">
          <div class="detail-container">
            <div class="date-badge">{{ dateBadge }}</div>
            <div class="detail-name">{{ currentEmperor.name }}</div>
            <div class="detail-title">{{ currentEmperor.title }}</div>
            <div class="detail-reign">{{ currentEmperor.reign }}</div>
            <div class="detail-summary">{{ currentEmperor.summary }}</div>

            <div class="divider"></div>

            <!-- 功绩 -->
            <div class="section-block">
              <div class="section-header merit">
                <span class="star">✦</span>
                <span class="title">功绩</span>
                <span class="line"></span>
              </div>
              <ul class="item-list merit-list">
                <li v-for="(item, i) in currentEmperor.merits" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 过错 -->
            <div class="section-block">
              <div class="section-header fault">
                <span class="star">✧</span>
                <span class="title">过错</span>
                <span class="line"></span>
              </div>
              <ul class="item-list fault-list">
                <li v-for="(item, i) in currentEmperor.faults" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 史评 -->
            <div class="comment-section">
              <div class="comment-title">史评</div>
              <div class="comment-text">{{ currentEmperor.comment }}</div>
            </div>

            <button class="remeasure-btn" @click="switchView('picker')">
              重新匹配
            </button>
          </div>
        </div>
      </div>

      <div class="bottom-spacer"></div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { emperors } from "@/data/emperorData";

// 视图：picker | result | detail，初始进入输入生日
const currentView = ref("picker");
const month = ref(6);
const day = ref(23);
const currentEmperor = ref(emperors[0]);

// 各月最大天数（含 2 月 29 日）
const maxDays = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const dateBadge = computed(() => `${month.value}月${day.value}日`);

const changeDate = (type, delta) => {
  if (type === "month") {
    month.value += delta;
    if (month.value < 1) month.value = 12;
    if (month.value > 12) month.value = 1;
    if (day.value > maxDays[month.value - 1]) {
      day.value = maxDays[month.value - 1];
    }
  } else {
    day.value += delta;
    const limit = maxDays[month.value - 1];
    if (day.value < 1) day.value = limit;
    if (day.value > limit) day.value = 1;
  }
};

const matchEmperor = () => {
  if (month.value === 4 && day.value === 26) {
    currentEmperor.value = emperors[1];
  } else if (month.value === 6 && day.value === 23) {
    currentEmperor.value = emperors[0];
  } else {
    currentEmperor.value =
      emperors[(month.value * day.value) % emperors.length];
  }
  currentView.value = "result";
};

const switchView = (view) => {
  currentView.value = view;
};
</script>

<style scoped>
.emperor-page {
  background-color: #090705;
  color: #f3e6c8;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
    "Microsoft YaHei", sans-serif;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.emperor-page *,
.emperor-page *::before,
.emperor-page *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.emperor-page button {
  font-family: inherit;
}

/* 手机屏幕容器 */
.phone-frame {
  width: 100%;
  max-width: 430px;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #1b130b;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 顶部大殿背景 */
.palace-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 46%;
  background-image: url("https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop");
  background-size: cover;
  background-position: center;
  filter: sepia(0.65) hue-rotate(-25deg) saturate(1.8) brightness(0.68)
    contrast(1.15);
  z-index: 1;
}

/* 大殿金色龙柱与红毯光影叠加 */
.palace-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 48%;
  background: radial-gradient(
      circle at 50% 35%,
      rgba(255, 190, 60, 0.28) 0%,
      rgba(180, 60, 10, 0.25) 45%,
      rgba(15, 9, 4, 0.95) 85%
    ),
    linear-gradient(
      to bottom,
      rgba(18, 12, 6, 0.3) 0%,
      rgba(24, 16, 9, 0.75) 65%,
      #18110a 100%
    );
  z-index: 2;
  pointer-events: none;
}

/* 主标题 */
.main-title {
  position: relative;
  z-index: 5;
  text-align: center;
  font-size: 25px;
  font-weight: 500;
  letter-spacing: 1px;
  color: #f8f2e6;
  margin-top: 32px;
  margin-bottom: 20px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
}

/* 主卡片容器 */
.card-container {
  position: relative;
  z-index: 5;
  margin: 0 18px;
  background: rgba(28, 21, 13, 0.92);
  border: 1px solid rgba(212, 175, 108, 0.38);
  border-radius: 16px;
  padding: 28px 20px 26px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65),
    inset 0 1px 0 rgba(255, 225, 160, 0.08);
  backdrop-filter: blur(8px);
  min-height: 460px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  transition: all 0.3s ease;
}

/* 视图切换 */
.view {
  display: none;
  flex-direction: column;
  align-items: center;
  width: 100%;
  animation: fadeIn 0.35s ease;
}

.view.active {
  display: flex;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.97);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* ========== 日期选择视图 ========== */
.date-display {
  font-size: 52px;
  font-weight: 700;
  color: #e8cf98;
  letter-spacing: 1px;
  margin-top: 20px;
  margin-bottom: 18px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  font-family: "Georgia", "Times New Roman", serif;
}

.date-display .unit {
  font-size: 20px;
  font-weight: 500;
  margin: 0 6px;
  color: #dfca9b;
}

.date-subtitle {
  font-size: 14px;
  color: #a99b82;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}

.picker-row {
  display: flex;
  gap: 14px;
  width: 100%;
  justify-content: center;
  margin-bottom: 85px;
}

.picker-pill {
  flex: 1;
  max-width: 165px;
  height: 46px;
  border-radius: 23px;
  border: 1px solid rgba(212, 175, 108, 0.42);
  background: rgba(20, 15, 9, 0.75);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  box-shadow: inset 0 1px 4px rgba(0, 0, 0, 0.6);
}

.picker-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: #e5d2aa;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.picker-btn:active {
  background: rgba(212, 175, 108, 0.2);
}

.picker-label {
  font-size: 18px;
  font-weight: 600;
  color: #f3e6c8;
  letter-spacing: 4px;
  padding-left: 6px;
}

/* 金色主按钮 */
.gold-btn {
  width: 100%;
  height: 52px;
  border-radius: 26px;
  border: none;
  background: linear-gradient(180deg, #dfca9b 0%, #cbb079 100%);
  color: #24190b;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45),
    inset 0 1px 1px rgba(255, 255, 255, 0.45);
  transition: transform 0.12s, filter 0.2s;
}

.gold-btn:active {
  transform: scale(0.98);
  filter: brightness(0.95);
}

/* ========== 匹配结果视图 ========== */
.emblem-box {
  width: 148px;
  height: 148px;
  background: #2b241d;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
  margin-bottom: 28px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.55),
    inset 0 0 18px rgba(0, 0, 0, 0.7);
  position: relative;
  overflow: hidden;
}

/* 龙纹金印 SVG 样式 */
.dragon-seal {
  width: 130px;
  height: 130px;
  filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.8));
  animation: sealGlow 3.5s infinite alternate ease-in-out;
}

@keyframes sealGlow {
  0% {
    filter: drop-shadow(0 3px 6px rgba(0, 0, 0, 0.8)) brightness(0.96);
  }
  100% {
    filter: drop-shadow(0 0 10px rgba(235, 195, 105, 0.38)) brightness(1.08);
  }
}

.emperor-name {
  font-size: 26px;
  font-weight: 700;
  color: #f4ebd8;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

.emperor-title {
  font-size: 15px;
  color: #d9cfc0;
  margin-bottom: 12px;
  letter-spacing: 0.8px;
}

.emperor-desc {
  font-size: 14px;
  color: #b5a382;
  margin-bottom: 28px;
  letter-spacing: 0.5px;
}

.action-row {
  display: flex;
  gap: 12px;
  width: 100%;
}

.btn-primary {
  flex: 1.35;
  height: 50px;
  border-radius: 11px;
  border: none;
  background: linear-gradient(180deg, #d8c292 0%, #c7ad77 100%);
  color: #261b0c;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
  transition: transform 0.12s;
}

.btn-secondary {
  flex: 1;
  height: 50px;
  border-radius: 11px;
  border: 1px solid rgba(212, 175, 108, 0.38);
  background: rgba(36, 28, 19, 0.85);
  color: #b9aa8e;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.btn-primary:active,
.btn-secondary:active {
  transform: scale(0.97);
}

/* ========== 功过详情视图 ========== */
.detail-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 4px 6px 8px;
}

.date-badge {
  padding: 6px 26px;
  border-radius: 20px;
  border: 1px solid rgba(212, 175, 108, 0.48);
  background: rgba(58, 43, 24, 0.55);
  color: #e4c88b;
  font-size: 16px;
  letter-spacing: 0.5px;
  margin-bottom: 18px;
}

.detail-name {
  font-size: 32px;
  font-weight: 700;
  color: #f7f1e3;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
}

.detail-title {
  font-size: 19px;
  color: #ebe1cf;
  margin-bottom: 10px;
  letter-spacing: 0.8px;
}

.detail-reign {
  font-size: 15px;
  color: #b7aa93;
  margin-bottom: 14px;
}

.detail-summary {
  font-size: 17px;
  color: #dfaf55;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}

.divider {
  width: 100%;
  height: 1px;
  background: rgba(212, 175, 108, 0.28);
  margin: 10px 0 20px;
}

.divider.red {
  background: rgba(196, 92, 78, 0.32);
}

.section-block {
  width: 100%;
  margin-bottom: 8px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.section-header .star {
  font-size: 18px;
  line-height: 1;
}

.section-header .title {
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 1px;
  white-space: nowrap;
}

.section-header .line {
  flex: 1;
  height: 1px;
  background: rgba(212, 175, 108, 0.22);
}

/* 功绩配色 */
.merit .star,
.merit .title {
  color: #dfb368;
}

/* 过错配色 */
.fault .star,
.fault .title {
  color: #d85c52;
}

.fault .line {
  background: rgba(196, 92, 78, 0.25);
}

.item-list {
  list-style: none;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 14px;
  padding-left: 4px;
}

.item-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 17px;
  color: #e6dcc8;
  letter-spacing: 0.4px;
}

.item-list.merit-list li::before {
  content: "✦";
  color: #dfb368;
  font-size: 14px;
}

.item-list.fault-list li::before {
  content: "✧";
  color: #d85c52;
  font-size: 16px;
}

.comment-section {
  width: 100%;
  margin-top: 4px;
  margin-bottom: 26px;
}

.comment-title {
  font-size: 19px;
  font-weight: 700;
  color: #ece2cf;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.comment-text {
  font-size: 17px;
  color: #d8ccb8;
  line-height: 1.55;
  letter-spacing: 0.4px;
}

.remeasure-btn {
  width: 100%;
  height: 50px;
  border-radius: 25px;
  border: 1px solid rgba(212, 175, 108, 0.48);
  background: rgba(44, 32, 18, 0.75);
  color: #ece1c9;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.remeasure-btn:active {
  transform: scale(0.98);
  background: rgba(64, 47, 26, 0.85);
}

/* 底部留白 */
.bottom-spacer {
  height: 50px;
  flex-shrink: 0;
}
</style>
