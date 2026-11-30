/* ==================== 首页组件 ==================== */
export default {
  name: 'HomeView',
  props: {
    projects: { type: Array, required: true }
  },
  methods: {
    go(idx) { this.$emit('navigate', idx); }
  },
  template: `
    <div class="home-page">
      <div class="hero-section">
        <div class="hero-content">
          <div class="hero-badge">✨ 信息安全技术应用专业专用</div>
          <h2 class="hero-title">
            <span class="gradient-text">密码学课程</span>
            <span>用动画看懂每个项目</span>
          </h2>
          <p class="hero-desc">
            从古典密码到现代密码应用，8个项目、20+互动动画、50+练习题，
            让抽象的密码学概念变得简单易学。每个项目都有动画演示、动手实验和习题巩固！
          </p>
          <div class="hero-stats">
            <div class="stat-card"><div class="stat-number">8</div><div class="stat-label">教学项目</div></div>
            <div class="stat-card"><div class="stat-number">20+</div><div class="stat-label">互动动画</div></div>
            <div class="stat-card"><div class="stat-number">50+</div><div class="stat-label">练习习题</div></div>
          </div>
          <button class="btn-primary" @click="go(1)">开始学习项目1 →</button>
        </div>
        <div class="hero-visual">
          <div class="crypto-visual">
            <div class="floating-lock">🔒</div>
            <div class="code-rain">
              <div class="rain-column" style="--delay:0s;"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span><span>F</span><span>G</span><span>H</span></div>
              <div class="rain-column" style="--delay:0.3s;"><span>Z</span><span>Y</span><span>X</span><span>W</span><span>V</span><span>U</span><span>T</span><span>S</span></div>
              <div class="rain-column" style="--delay:0.6s;"><span>01</span><span>10</span><span>11</span><span>00</span><span>01</span><span>10</span><span>11</span><span>00</span></div>
              <div class="rain-column" style="--delay:0.9s;"><span>K</span><span>E</span><span>Y</span><span>S</span><span>A</span><span>F</span><span>E</span><span>!</span></div>
            </div>
          </div>
        </div>
      </div>

      <div class="project-cards-wrap">
        <h2 class="project-cards-title">📂 课程项目</h2>
        <p class="project-cards-subtitle">点击下方项目卡片，进入对应项目的学习（含知识点、演示动画、动手实验与习题练习）</p>
        <div class="project-cards-grid">
          <a class="project-card" v-for="(p, i) in projects" :key="p.id" @click="go(i + 1)">
            <div class="pc-icon">{{ p.icon }}</div>
            <div class="pc-num">{{ p.num }}</div>
            <div class="pc-name">{{ p.name }}</div>
            <div class="pc-desc">{{ p.desc }}</div>
          </a>
        </div>
      </div>
    </div>
  `
};
