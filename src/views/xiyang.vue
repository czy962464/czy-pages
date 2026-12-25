<template>
  <div class="xiyang-page">
    <div class="phone-frame">
      <!-- 顶部草原天空背景 -->
      <div class="scene-bg"></div>
      <div class="scene-overlay"></div>

      <!-- 页面大标题 -->
      <h1 class="main-title">输入生日穿越喜羊羊与灰太狼</h1>

      <!-- 核心卡片 -->
      <div class="card-container">
        <!-- 视图1：匹配结果 -->
        <div class="view" :class="{ active: currentView === 'result' }">
          <div class="emblem-box">
            <svg
              class="sheep-seal"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="woolGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ffffff" />
                  <stop offset="100%" stop-color="#dff1fb" />
                </linearGradient>
                <linearGradient id="faceGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#ffe9cd" />
                  <stop offset="100%" stop-color="#f3c79c" />
                </linearGradient>
              </defs>
              <!-- 羊毛 -->
              <g fill="url(#woolGrad)" stroke="#bcdff0" stroke-width="4">
                <circle cx="70" cy="72" r="26" />
                <circle cx="100" cy="54" r="28" />
                <circle cx="130" cy="72" r="26" />
                <circle cx="58" cy="102" r="24" />
                <circle cx="142" cy="102" r="24" />
                <circle cx="76" cy="128" r="24" />
                <circle cx="124" cy="128" r="24" />
              </g>
              <!-- 耳朵 -->
              <ellipse
                cx="52"
                cy="106"
                rx="11"
                ry="17"
                fill="url(#faceGrad)"
                stroke="#d8ad82"
                stroke-width="3" />
              <ellipse
                cx="148"
                cy="106"
                rx="11"
                ry="17"
                fill="url(#faceGrad)"
                stroke="#d8ad82"
                stroke-width="3" />
              <!-- 脸 -->
              <ellipse
                cx="100"
                cy="106"
                rx="40"
                ry="44"
                fill="url(#faceGrad)"
                stroke="#d8ad82"
                stroke-width="3" />
              <!-- 眼睛 -->
              <circle cx="84" cy="100" r="7" fill="#2b3a44" />
              <circle cx="116" cy="100" r="7" fill="#2b3a44" />
              <circle cx="86" cy="97" r="2.2" fill="#ffffff" />
              <circle cx="118" cy="97" r="2.2" fill="#ffffff" />
              <!-- 腮红 -->
              <ellipse cx="72" cy="116" rx="7" ry="5" fill="#ffb9ad" opacity="0.7" />
              <ellipse cx="128" cy="116" rx="7" ry="5" fill="#ffb9ad" opacity="0.7" />
              <!-- 鼻子与嘴 -->
              <ellipse cx="100" cy="118" rx="7" ry="5" fill="#f09a8a" />
              <path
                d="M92 128 Q100 135 108 128"
                stroke="#c9776b"
                stroke-width="3.5"
                fill="none"
                stroke-linecap="round" />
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

            <!-- 高光时刻 -->
            <div class="section-block">
              <div class="section-header merit">
                <span class="star">✦</span>
                <span class="title">高光时刻</span>
                <span class="line"></span>
              </div>
              <ul class="item-list merit-list">
                <li v-for="(item, i) in currentCharacter.merits" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 翻车现场 -->
            <div class="section-block">
              <div class="section-header fault">
                <span class="star">✧</span>
                <span class="title">翻车现场</span>
                <span class="line"></span>
              </div>
              <ul class="item-list fault-list">
                <li v-for="(item, i) in currentCharacter.faults" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 观众评价 -->
            <div class="comment-section">
              <div class="comment-title">观众评价</div>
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
import { characters } from "@/data/xiyangData";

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
.xiyang-page {
  background-color: #bfe9ff;
  color: #35505f;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
    "Microsoft YaHei", sans-serif;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.xiyang-page *,
.xiyang-page *::before,
.xiyang-page *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.xiyang-page button {
  font-family: inherit;
}

/* 手机屏幕容器 */
.phone-frame {
  width: 100%;
  max-width: 430px;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #eaf7ff;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 顶部草原天空 */
.scene-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 46%;
  background: linear-gradient(180deg, #8fd6ff 0%, #c9efff 55%, #eaf7ff 100%);
  z-index: 1;
}

/* 阳光与云朵光晕 */
.scene-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 48%;
  background: radial-gradient(
      circle at 50% 26%,
      rgba(255, 244, 170, 0.9) 0%,
      rgba(255, 244, 170, 0) 55%
    ),
    linear-gradient(to bottom, rgba(255, 255, 255, 0) 40%, #eaf7ff 100%);
  z-index: 2;
  pointer-events: none;
}

/* 主标题 */
.main-title {
  position: relative;
  z-index: 5;
  text-align: center;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #2d6b8f;
  margin-top: 32px;
  margin-bottom: 20px;
  padding: 0 12px;
  text-shadow: 0 2px 8px rgba(255, 255, 255, 0.9);
}

/* 主卡片容器 */
.card-container {
  position: relative;
  z-index: 5;
  margin: 0 18px;
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid rgba(120, 190, 230, 0.55);
  border-radius: 20px;
  padding: 28px 20px 26px;
  box-shadow: 0 12px 28px rgba(70, 150, 200, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.9);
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
  color: #2f7fa8;
  letter-spacing: 1px;
  margin-top: 20px;
  margin-bottom: 18px;
  text-shadow: 0 2px 8px rgba(150, 210, 240, 0.5);
  font-family: "Georgia", "Times New Roman", serif;
}

.date-display .unit {
  font-size: 20px;
  font-weight: 500;
  margin: 0 6px;
  color: #4a93b8;
}

.date-subtitle {
  font-size: 14px;
  color: #5b8aa3;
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
  border: 1px solid rgba(120, 190, 230, 0.6);
  background: #f1fbff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  box-shadow: inset 0 1px 3px rgba(90, 160, 200, 0.18);
}

.picker-btn {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: none;
  background: transparent;
  color: #3f86ad;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.picker-btn:active {
  background: rgba(120, 190, 230, 0.25);
}

.picker-label {
  font-size: 18px;
  font-weight: 600;
  color: #2f6b8a;
  letter-spacing: 4px;
  padding-left: 6px;
}

/* 主按钮 */
.main-btn {
  width: 100%;
  height: 52px;
  border-radius: 26px;
  border: none;
  background: linear-gradient(180deg, #9be28f 0%, #62c05c 100%);
  color: #123d10;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  cursor: pointer;
  box-shadow: 0 4px 14px rgba(60, 150, 70, 0.28),
    inset 0 1px 1px rgba(255, 255, 255, 0.55);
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
  background: #f2fbff;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 6px;
  margin-bottom: 28px;
  box-shadow: 0 6px 18px rgba(110, 175, 210, 0.2),
    inset 0 0 18px rgba(150, 205, 235, 0.35);
  position: relative;
  overflow: hidden;
}

/* 小羊头像 SVG 样式 */
.sheep-seal {
  width: 130px;
  height: 130px;
  filter: drop-shadow(0 3px 5px rgba(90, 140, 170, 0.25));
  animation: sealGlow 3.5s infinite alternate ease-in-out;
}

@keyframes sealGlow {
  0% {
    filter: drop-shadow(0 3px 5px rgba(90, 140, 170, 0.25)) brightness(1);
  }
  100% {
    filter: drop-shadow(0 0 10px rgba(120, 200, 240, 0.55)) brightness(1.04);
  }
}

.character-name {
  font-size: 26px;
  font-weight: 700;
  color: #1f4f6b;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

.character-title {
  font-size: 15px;
  color: #3a7391;
  margin-bottom: 12px;
  letter-spacing: 0.8px;
}

.character-desc {
  font-size: 14px;
  color: #6a95ac;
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
  background: linear-gradient(180deg, #ffd07a 0%, #ffab3d 100%);
  color: #5a3600;
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(200, 140, 40, 0.25);
  transition: transform 0.12s;
}

.btn-secondary {
  flex: 1;
  height: 50px;
  border-radius: 11px;
  border: 1px solid rgba(120, 190, 230, 0.6);
  background: #f4fbff;
  color: #3f7d9e;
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
  border: 1px solid rgba(120, 190, 230, 0.6);
  background: rgba(214, 240, 255, 0.8);
  color: #2f7fa8;
  font-size: 16px;
  letter-spacing: 0.5px;
  margin-bottom: 18px;
}

.detail-name {
  font-size: 32px;
  font-weight: 700;
  color: #1f4f6b;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
}

.detail-title {
  font-size: 19px;
  color: #3a7391;
  margin-bottom: 10px;
  letter-spacing: 0.8px;
}

.detail-period {
  font-size: 15px;
  color: #6a95ac;
  margin-bottom: 14px;
}

.detail-summary {
  font-size: 17px;
  color: #e08a1f;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}

.divider {
  width: 100%;
  height: 1px;
  background: rgba(120, 190, 230, 0.4);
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
  background: rgba(120, 190, 230, 0.35);
}

/* 高光配色 */
.merit .star,
.merit .title {
  color: #3aa84f;
}

/* 翻车配色 */
.fault .star,
.fault .title {
  color: #e2604c;
}

.fault .line {
  background: rgba(226, 96, 76, 0.28);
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
  color: #3c5f72;
  letter-spacing: 0.4px;
}

.item-list.merit-list li::before {
  content: "✦";
  color: #3aa84f;
  font-size: 14px;
}

.item-list.fault-list li::before {
  content: "✧";
  color: #e2604c;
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
  color: #2f6b8a;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.comment-text {
  font-size: 17px;
  color: #4a6c7e;
  line-height: 1.55;
  letter-spacing: 0.4px;
}

.remeasure-btn {
  width: 100%;
  height: 50px;
  border-radius: 25px;
  border: 1px solid rgba(120, 190, 230, 0.6);
  background: #f4fbff;
  color: #2f6b8a;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.remeasure-btn:active {
  transform: scale(0.98);
  background: #e2f4ff;
}

/* 底部留白 */
.bottom-spacer {
  height: 50px;
  flex-shrink: 0;
}
</style>
