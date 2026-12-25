<template>
  <div class="cultivator-page">
    <div class="phone-frame">
      <!-- 顶部仙山背景与光效 -->
      <div class="scene-bg"></div>
      <div class="scene-overlay"></div>

      <!-- 页面大标题 -->
      <h1 class="main-title">输入生日穿越成修仙者</h1>

      <!-- 核心卡片 -->
      <div class="card-container">
        <!-- 视图1：匹配结果 -->
        <div class="view" :class="{ active: currentView === 'result' }">
          <div class="emblem-box">
            <svg
              class="immortal-seal"
              viewBox="0 0 200 200"
              xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="jadeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#e3fbf4" />
                  <stop offset="45%" stop-color="#8fe0cc" />
                  <stop offset="80%" stop-color="#3d9a86" />
                  <stop offset="100%" stop-color="#bff1e3" />
                </linearGradient>
                <radialGradient id="coreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#cdf5ea" />
                  <stop offset="100%" stop-color="#3f9d89" />
                </radialGradient>
              </defs>
              <!-- 外环 -->
              <circle
                cx="100"
                cy="100"
                r="80"
                fill="none"
                stroke="url(#jadeGrad)"
                stroke-width="6" />
              <circle
                cx="100"
                cy="100"
                r="68"
                fill="none"
                stroke="rgba(143, 224, 204, 0.35)"
                stroke-width="2"
                stroke-dasharray="6 5" />
              <!-- 灵珠 -->
              <circle cx="100" cy="100" r="46" fill="url(#coreGrad)" opacity="0.75" />
              <!-- 飞剑 -->
              <path
                d="M100 34 L112 92 L112 118 L88 118 L88 92 Z"
                fill="url(#jadeGrad)"
                stroke="#1d5b4e"
                stroke-width="2" />
              <path d="M100 34 L100 118" stroke="rgba(255, 255, 255, 0.5)" stroke-width="2" />
              <!-- 剑格 -->
              <rect
                x="80"
                y="118"
                width="40"
                height="9"
                rx="4"
                fill="url(#jadeGrad)"
                stroke="#1d5b4e"
                stroke-width="2" />
              <!-- 剑柄 -->
              <rect
                x="94"
                y="127"
                width="12"
                height="28"
                rx="5"
                fill="url(#jadeGrad)"
                stroke="#1d5b4e"
                stroke-width="2" />
              <circle cx="100" cy="160" r="6" fill="#bff1e3" stroke="#1d5b4e" stroke-width="2" />
              <!-- 灵光 -->
              <circle cx="58" cy="66" r="4" fill="#e3fbf4" opacity="0.9" />
              <circle cx="146" cy="78" r="3" fill="#e3fbf4" opacity="0.8" />
              <circle cx="142" cy="138" r="3.5" fill="#e3fbf4" opacity="0.7" />
            </svg>
          </div>

          <div class="character-name">{{ currentCultivator.name }}</div>
          <div class="character-title">{{ currentCultivator.title }}</div>
          <div class="character-desc">{{ currentCultivator.desc }}</div>

          <div class="action-row">
            <button class="btn-primary" @click="switchView('detail')">
              查看修行详情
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

          <button class="main-btn" @click="matchCultivator">匹配仙缘</button>
        </div>

        <!-- 视图3：修行详情 -->
        <div class="view" :class="{ active: currentView === 'detail' }">
          <div class="detail-container">
            <div class="date-badge">{{ dateBadge }}</div>
            <div class="detail-name">{{ currentCultivator.name }}</div>
            <div class="detail-title">{{ currentCultivator.title }}</div>
            <div class="detail-period">{{ currentCultivator.period }}</div>
            <div class="detail-summary">{{ currentCultivator.summary }}</div>

            <div class="divider"></div>

            <!-- 机缘 -->
            <div class="section-block">
              <div class="section-header merit">
                <span class="star">✦</span>
                <span class="title">机缘</span>
                <span class="line"></span>
              </div>
              <ul class="item-list merit-list">
                <li v-for="(item, i) in currentCultivator.merits" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 心魔 -->
            <div class="section-block">
              <div class="section-header fault">
                <span class="star">✧</span>
                <span class="title">心魔</span>
                <span class="line"></span>
              </div>
              <ul class="item-list fault-list">
                <li v-for="(item, i) in currentCultivator.faults" :key="i">{{ item }}</li>
              </ul>
            </div>

            <div class="divider"></div>

            <!-- 道评 -->
            <div class="comment-section">
              <div class="comment-title">道评</div>
              <div class="comment-text">{{ currentCultivator.comment }}</div>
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
import { cultivators } from "@/data/cultivatorData";

// 视图：picker | result | detail，初始进入输入生日
const currentView = ref("picker");
const month = ref(6);
const day = ref(23);
const currentCultivator = ref(cultivators[0]);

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

const matchCultivator = () => {
  const index = (month.value * 31 + day.value) % cultivators.length;
  currentCultivator.value = cultivators[index];
  currentView.value = "result";
};

const switchView = (view) => {
  currentView.value = view;
};
</script>

<style scoped>
.cultivator-page {
  background-color: #050f0d;
  color: #dff5ee;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
    "Microsoft YaHei", sans-serif;
  display: flex;
  justify-content: center;
  min-height: 100vh;
}

.cultivator-page *,
.cultivator-page *::before,
.cultivator-page *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.cultivator-page button {
  font-family: inherit;
}

/* 手机屏幕容器 */
.phone-frame {
  width: 100%;
  max-width: 430px;
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  background: #0a1a16;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

/* 顶部仙山背景 */
.scene-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 46%;
  background-image: url("https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop");
  background-size: cover;
  background-position: center;
  filter: sepia(0.35) hue-rotate(140deg) saturate(1.6) brightness(0.55)
    contrast(1.1);
  z-index: 1;
}

/* 灵光与云雾叠加 */
.scene-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 48%;
  background: radial-gradient(
      circle at 50% 35%,
      rgba(120, 235, 200, 0.22) 0%,
      rgba(20, 110, 90, 0.25) 45%,
      rgba(5, 15, 13, 0.95) 85%
    ),
    linear-gradient(
      to bottom,
      rgba(8, 22, 18, 0.3) 0%,
      rgba(10, 26, 21, 0.75) 65%,
      #0a1a16 100%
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
  color: #eafaf4;
  margin-top: 32px;
  margin-bottom: 20px;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
}

/* 主卡片容器 */
.card-container {
  position: relative;
  z-index: 5;
  margin: 0 18px;
  background: rgba(10, 26, 22, 0.92);
  border: 1px solid rgba(126, 216, 194, 0.38);
  border-radius: 16px;
  padding: 28px 20px 26px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.65),
    inset 0 1px 0 rgba(190, 255, 235, 0.08);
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
  color: #a8e6d2;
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
  color: #8fd3bf;
}

.date-subtitle {
  font-size: 14px;
  color: #7fa89b;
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
  border: 1px solid rgba(126, 216, 194, 0.42);
  background: rgba(6, 18, 15, 0.75);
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
  color: #bfeee0;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.picker-btn:active {
  background: rgba(126, 216, 194, 0.2);
}

.picker-label {
  font-size: 18px;
  font-weight: 600;
  color: #e0f5ee;
  letter-spacing: 4px;
  padding-left: 6px;
}

/* 主按钮 */
.main-btn {
  width: 100%;
  height: 52px;
  border-radius: 26px;
  border: none;
  background: linear-gradient(180deg, #a8e6d2 0%, #6cc3ae 100%);
  color: #06201a;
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
  background: #101f1c;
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

/* 飞剑灵印 SVG 样式 */
.immortal-seal {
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
    filter: drop-shadow(0 0 10px rgba(143, 224, 204, 0.45)) brightness(1.08);
  }
}

.character-name {
  font-size: 26px;
  font-weight: 700;
  color: #eafaf4;
  letter-spacing: 1.5px;
  margin-bottom: 10px;
}

.character-title {
  font-size: 15px;
  color: #c7e3da;
  margin-bottom: 12px;
  letter-spacing: 0.8px;
}

.character-desc {
  font-size: 14px;
  color: #8fb3a8;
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
  background: linear-gradient(180deg, #9fe3cf 0%, #74c6b1 100%);
  color: #06201a;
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
  border: 1px solid rgba(126, 216, 194, 0.38);
  background: rgba(12, 32, 27, 0.85);
  color: #a8c8bd;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.btn-primary:active,
.btn-secondary:active {
  transform: scale(0.97);
}

/* ========== 修行详情视图 ========== */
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
  border: 1px solid rgba(126, 216, 194, 0.48);
  background: rgba(20, 58, 48, 0.5);
  color: #a8e6d2;
  font-size: 16px;
  letter-spacing: 0.5px;
  margin-bottom: 18px;
}

.detail-name {
  font-size: 32px;
  font-weight: 700;
  color: #eefaf6;
  letter-spacing: 1.5px;
  margin-bottom: 12px;
}

.detail-title {
  font-size: 19px;
  color: #d9efe8;
  margin-bottom: 10px;
  letter-spacing: 0.8px;
}

.detail-period {
  font-size: 15px;
  color: #9dbfb5;
  margin-bottom: 14px;
}

.detail-summary {
  font-size: 17px;
  color: #8fd3bf;
  margin-bottom: 24px;
  letter-spacing: 0.5px;
}

.divider {
  width: 100%;
  height: 1px;
  background: rgba(126, 216, 194, 0.25);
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
  background: rgba(126, 216, 194, 0.22);
}

/* 机缘配色 */
.merit .star,
.merit .title {
  color: #8fd3bf;
}

/* 心魔配色 */
.fault .star,
.fault .title {
  color: #d98a7a;
}

.fault .line {
  background: rgba(217, 138, 122, 0.25);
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
  color: #dcefe9;
  letter-spacing: 0.4px;
}

.item-list.merit-list li::before {
  content: "✦";
  color: #8fd3bf;
  font-size: 14px;
}

.item-list.fault-list li::before {
  content: "✧";
  color: #d98a7a;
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
  color: #e6f7f1;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.comment-text {
  font-size: 17px;
  color: #cfe5de;
  line-height: 1.55;
  letter-spacing: 0.4px;
}

.remeasure-btn {
  width: 100%;
  height: 50px;
  border-radius: 25px;
  border: 1px solid rgba(126, 216, 194, 0.48);
  background: rgba(10, 34, 28, 0.8);
  color: #dff5ee;
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 1px;
  cursor: pointer;
  transition: transform 0.12s, background 0.2s;
}

.remeasure-btn:active {
  transform: scale(0.98);
  background: rgba(20, 54, 45, 0.9);
}

/* 底部留白 */
.bottom-spacer {
  height: 50px;
  flex-shrink: 0;
}
</style>
