<template>
  <div class="nezha-page">
    <div class="phone-frame">
      <!-- 顶部火焰天幕 -->
      <div class="scene-bg"></div>
      <div class="scene-overlay"></div>

      <!-- 页面大标题 -->
      <h1 class="main-title">输入生日穿越到电影哪吒中</h1>

      <!-- 核心卡片 -->
      <div class="card-container">
        <!-- 视图1：匹配结果 -->
        <div class="view" :class="{ active: currentView === 'result' }">
          <div class="emblem-box">
            <svg
              class="nezha-seal"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="flameGrad" x1="50%" y1="0%" x2="50%" y2="100%">
                  <stop offset="0%" stop-color="#ffe08a" />
                  <stop offset="45%" stop-color="#ff9a3c" />
                  <stop offset="100%" stop-color="#d63a1f" />
                </linearGradient>
                <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ffe9a8" />
                  <stop offset="50%" stop-color="#e2a13c" />
                  <stop offset="100%" stop-color="#a86a1c" />
                </linearGradient>
              </defs>
              <!-- 乾坤圈 -->
              <circle
                cx="100"
                cy="100"
                r="82"
                fill="none"
                stroke="url(#ringGrad)"
                stroke-width="9" />
              <!-- 混天绫 -->
              <path
                d="M34 118 C58 152 142 152 166 118"
                fill="none"
                stroke="#d63a1f"
                stroke-width="7"
                stroke-linecap="round"
                opacity="0.85" />
              <path
                d="M40 78 C64 46 136 46 160 78"
                fill="none"
                stroke="#ff6a3c"
                stroke-width="5"
                stroke-linecap="round"
                opacity="0.7" />
              <!-- 火焰 -->
              <path
                d="M100 40 C112 68 136 82 128 114 C123 134 110 146 100 154 C90 146 77 134 72 114 C64 82 88 68 100 40 Z"
                fill="url(#flameGrad)"
                stroke="#7a1c0a"
                stroke-width="3" />
              <path
                d="M100 74 C106 90 118 98 113 116 C110 128 104 134 100 138 C96 134 90 128 87 116 C82 98 94 90 100 74 Z"
                fill="#ffe9a8"
                opacity="0.85" />
              <!-- 火星 -->
              <circle cx="52" cy="64" r="4" fill="#ffb347" opacity="0.9" />
              <circle cx="150" cy="132" r="3" fill="#ffd27a" opacity="0.8" />
              <circle cx="146" cy="60" r="2.5" fill="#ffb347" opacity="0.7" />
            </svg>
          </div>

          <div class="character-name">{{ currentCharacter.name }}</div>
          <div class="character-title">{{ currentCharacter.title }}</div>
          <div class="character-desc">{{ currentCharacter.desc }}</div>

          <div class="action-row">
            <button class="btn-primary" @click="switchView('detail')">
              查看角色详情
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

          <button class="main-btn" @click="matchCharacter">匹配角色</button>
        </div>

        <!-- 视图3：角色详情 -->
        <div class="view" :class="{ active: currentView === 'detail' }">
          <div class="detail-container">
            <div class="date-badge">{{ dateBadge }}</div>
            <div class="detail-name">{{ currentCharacter.name }}</div>
            <div class="detail-title">{{ currentCharacter.title }}</div>
            <div class="detail-period">{{ currentCharacter.period }}</div>
            <div class="detail-summary">{{ currentCharacter.summary }}</div>

            <div class="divider"></div>

            <!-- 名场面 -->
            <div class="section-block">
              <div class="section-header merit">
                <span class="star">✦</span>
                <span class="title">名场面</span>
                <span class="line"></span>
              </div>
              <ul class="item-list merit-list">
                <li v-for="(item, i) in currentCharacter.merits" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 槽点 -->
            <div class="section-block">
              <div class="section-header fault">
                <span class="star">✧</span>
                <span class="title">槽点</span>
                <span class="line"></span>
              </div>
              <ul class="item-list fault-list">
                <li v-for="(item, i) in currentCharacter.faults" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 影评 -->
            <div class="comment-section">
              <div class="comment-title">影评</div>
              <div class="comment-text">{{ currentCharacter.comment }}</div>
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
import { characters } from "@/data/nezhaData";

// 视图：picker | result | detail，初始进入输入生日
const currentView = ref("picker");
const month = ref(6);
const day = ref(23);
const currentCharacter = ref(characters[0]);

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

const matchCharacter = () => {
  const index = (month.value * 31 + day.value) % characters.length;
  currentCharacter.value = characters[index];
  currentView.value = "result";
};

const switchView = (view) => {
  currentView.value = view;
};
</script>

<style scoped>
.nezha-page {
  background-color: #120607;
  color: #ffeede;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
    "Microsoft YaHei", sans-serif;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.nezha-page *,
.nezha-page *::before,
.nezha-page *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.nezha-page button {
  font-family: inherit;
}

/* 手机屏幕容器 */
.phone-frame {
  width: 100%;
  max-width: 430px;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #1a0a0a;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 顶部火焰天幕 */
.scene-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 46%;
  background: linear-gradient(180deg, #3b0d0c 0%, #1c0707 60%, #1a0a0a 100%);
  z-index: 1;
}

/* 火光与热浪叠加 */
.scene-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 48%;
  background: radial-gradient(
      circle at 50% 35%,
      rgba(255, 120, 40, 0.35) 0%,
      rgba(140, 20, 10, 0.3) 45%,
      rgba(18, 6, 6, 0.95) 88%
    ),
    linear-gradient(
      to bottom,
      rgba(255, 170, 60, 0.1) 0%,
      rgba(18, 6, 6, 0.7) 65%,
      #1a0a0a 100%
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
  color: #ffe9d6;
  margin-top: 32px;
  margin-bottom: 20px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
}

/* 主卡片容器 */
.card-container {
  position: relative;
  z-index: 5;
  margin: 0 18px;
  background: rgba(26, 10, 10, 0.92);
  border: 1px solid rgba(255, 140, 90, 0.4);
  border-radius: 16px;
  padding: 28px 20px 26px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65),
    inset 0 1px 0 rgba(255, 205, 160, 0.08);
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
  color: #ffb37a;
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
  color: #ff9a5c;
}

.date-subtitle {
  font-size: 14px;
  color: #a98474;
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
  border: 1px solid rgba(255, 140, 90, 0.42);
  background: rgba(20, 8, 8, 0.75);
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
  color: #ffcaa6;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.picker-btn:active {
  background: rgba(255, 140, 90, 0.2);
}

.picker-label {
  font-size: 18px;
  font-weight: 600;
  color: #f5ded2;
  letter-spacing: 4px;
  padding-left: 6px;
}

/* 主按钮 */
.main-btn {
  width: 100%;
  height: 52px;
  border-radius: 26px;
  border: none;
  background: linear-gradient(180deg, #ffb37a 0%, #e8642c 100%);
  color: #2a0b00;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45),
    inset 0 1px 1px rgba(255, 255, 255, 0.45);
  transition: transform 0.12s, filter 0.2s;
}

.main-btn:active {
  transform: scale(0.98);
  filter: brightness(0.95);
}

/* ========== 匹配结果视图 ========== */
.emblem-box {
  width: 148px;
  height: 148px;
  background: #1c0d0d;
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

/* 乾坤圈灵印 SVG 样式 */
.nezha-seal {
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
    filter: drop-shadow(0 0 10px rgba(255, 150, 80, 0.45)) brightness(1.08);
  }
}

.character-name {
  font-size: 26px;
  font-weight: 700;
  color: #ffeede;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

.character-title {
  font-size: 15px;
  color: #edd6c8;
  margin-bottom: 12px;
  letter-spacing: 0.8px;
}

.character-desc {
  font-size: 14px;
  color: #b08f80;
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
  background: linear-gradient(180deg, #ffb37a 0%, #e8642c 100%);
  color: #2a0b00;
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
  border: 1px solid rgba(255, 140, 90, 0.4);
  background: rgba(36, 16, 12, 0.85);
  color: #d1a98f;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.btn-primary:active,
.btn-secondary:active {
  transform: scale(0.97);
}

/* ========== 角色详情视图 ========== */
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
  border: 1px solid rgba(255, 140, 90, 0.5);
  background: rgba(70, 26, 14, 0.55);
  color: #ffb37a;
  font-size: 16px;
  letter-spacing: 0.5px;
  margin-bottom: 18px;
}

.detail-name {
  font-size: 32px;
  font-weight: 700;
  color: #fff0e4;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
}

.detail-title {
  font-size: 19px;
  color: #f2dbcd;
  margin-bottom: 10px;
  letter-spacing: 0.8px;
}

.detail-period {
  font-size: 15px;
  color: #b08f80;
  margin-bottom: 14px;
}

.detail-summary {
  font-size: 17px;
  color: #ff9a5c;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}

.divider {
  width: 100%;
  height: 1px;
  background: rgba(255, 140, 90, 0.28);
  margin: 10px 0 20px;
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
  background: rgba(255, 140, 90, 0.25);
}

/* 名场面配色 */
.merit .star,
.merit .title {
  color: #ffb37a;
}

/* 槽点配色 */
.fault .star,
.fault .title {
  color: #d95a52;
}

.fault .line {
  background: rgba(217, 90, 82, 0.28);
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
  color: #efdcd2;
  letter-spacing: 0.4px;
}

.item-list.merit-list li::before {
  content: "✦";
  color: #ffb37a;
  font-size: 14px;
}

.item-list.fault-list li::before {
  content: "✧";
  color: #d95a52;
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
  color: #f5e4d8;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.comment-text {
  font-size: 17px;
  color: #dcc3b6;
  line-height: 1.55;
  letter-spacing: 0.4px;
}

.remeasure-btn {
  width: 100%;
  height: 50px;
  border-radius: 25px;
  border: 1px solid rgba(255, 140, 90, 0.5);
  background: rgba(44, 18, 14, 0.8);
  color: #ffeede;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.remeasure-btn:active {
  transform: scale(0.98);
  background: rgba(80, 32, 20, 0.9);
}

/* 底部留白 */
.bottom-spacer {
  height: 50px;
  flex-shrink: 0;
}
</style>
