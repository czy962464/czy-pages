<template>
  <div class="list-page">
    <div class="panel">
      <h1 class="title">输入生日，穿越一场</h1>
      <p class="subtitle">选一个想去的世界</p>

      <router-link
        v-for="item in worlds"
        :key="item.path"
        :to="item.path"
        class="world-item">
        <span class="world-icon">{{ item.icon }}</span>
        <span class="world-info">
          <span class="world-name">{{ item.name }}</span>
          <span class="world-desc">{{ item.desc }}</span>
        </span>
        <span class="world-arrow">→</span>
      </router-link>
    </div>
  </div>
</template>

<script setup>
const worlds = [
  {
    icon: "🏯",
    name: "输入生日穿越成皇帝",
    desc: "十二位帝王，等你认领",
    path: "/emperor",
  },
  {
    icon: "⚔️",
    name: "输入生日穿越成修仙者",
    desc: "十二位修士，仙缘一线",
    path: "/cultivator",
  },
  {
    icon: "🐑",
    name: "输入生日穿越喜羊羊与灰太狼",
    desc: "十二位角色，草原相见",
    path: "/xiyang",
  },
  {
    icon: "🔥",
    name: "输入生日穿越到电影哪吒中",
    desc: "十二位角色，我命由我不由天",
    path: "/nezha",
  },
];
</script>

<style scoped>
.list-page {
  min-height: 100vh;
  background: #0d0b09;
  color: #f3e6c8;
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC",
    "Microsoft YaHei", sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 24px 18px;
}

.list-page *,
.list-page *::before,
.list-page *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

.panel {
  width: 100%;
  max-width: 430px;
}

.title {
  font-size: 24px;
  font-weight: 600;
  text-align: center;
  letter-spacing: 1px;
  color: #f6ecd4;
}

.subtitle {
  text-align: center;
  font-size: 14px;
  color: #a99b82;
  margin: 10px 0 28px;
  letter-spacing: 0.5px;
}

.world-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 18px;
  margin-bottom: 14px;
  border-radius: 14px;
  border: 1px solid rgba(212, 175, 108, 0.35);
  background: rgba(28, 21, 13, 0.9);
  text-decoration: none;
  color: inherit;
  transition: transform 0.15s, border-color 0.2s, background 0.2s;
}

.world-item:hover {
  transform: translateY(-2px);
  border-color: rgba(212, 175, 108, 0.7);
  background: rgba(38, 29, 17, 0.95);
}

.world-item:active {
  transform: scale(0.99);
}

.world-icon {
  font-size: 26px;
  line-height: 1;
}

.world-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.world-name {
  font-size: 16px;
  font-weight: 600;
  color: #f3e6c8;
}

.world-desc {
  font-size: 13px;
  color: #a99b82;
}

.world-arrow {
  font-size: 18px;
  color: #d4af6c;
}
</style>
