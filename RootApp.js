/* ==================== 主应用组件 ==================== */
import { COURSE_DATA } from './data/course-data.js';
import HomeView from './components/Home.js';
import ProjectView from './components/ProjectView.js';
import { stopAllAnims } from './animations.js';

export default {
  name: 'App',
  components: { HomeView, ProjectView },
  data() {
    return {
      current: 0,          // 0=首页, 1-8=项目
      projects: COURSE_DATA
    };
  },
  computed: {
    progress() {
      return Math.round((this.current / 8) * 100);
    },
    currentProject() {
      return this.current >= 1 ? this.projects[this.current - 1] : null;
    }
  },
  methods: {
    navigate(idx) {
      // 1) 先清理上一个页面残留的动画定时器（避免堆积卡顿）
      try { stopAllAnims(); } catch (e) {}
      // 2) 切换页面
      this.current = idx;
      // 3) 同步回写 hash，方便刷新/分享仍停留在当前页
      const hash = idx === 0 ? '#home' : '#p' + idx;
      if (window.location.hash !== hash) {
        history.replaceState(null, '', hash);
      }
      // 4) 立即回到顶部（instant），避免"平滑滚动"和新页面渲染打架造成卡顿
      window.scrollTo(0, 0);
      // 5) 移动端点击后自动收起菜单
      const nav = document.getElementById('mainNav');
      if (nav && nav.classList.contains('show')) nav.classList.remove('show');
    },
    onNav(e) {
      e.preventDefault();
      this.navigate(parseInt(e.target.dataset.project));
    },
    toggleMenu() {
      const nav = document.getElementById('mainNav');
      if (nav) nav.classList.toggle('show');
    },
    applyHash() {
      const h = window.location.hash.replace('#', '');
      if (h === 'home' || h === '') { this.current = 0; }
      else if (h.startsWith('p') && parseInt(h.slice(1)) >= 1 && parseInt(h.slice(1)) <= 8) {
        this.current = parseInt(h.slice(1));
      }
    }
  },
  mounted() {
    window.addEventListener('hashchange', this.applyHash);
    this.applyHash();
  },
  beforeUnmount() {
    window.removeEventListener('hashchange', this.applyHash);
  },
  template: `
    <div class="app">
      <header class="header">
        <div class="logo">
          <span class="logo-icon">🔐</span>
          <div class="logo-text">
            <h1>密码学课程</h1>
            <p>信息安全技术应用专业专用</p>
          </div>
        </div>
        <nav class="nav" id="mainNav">
          <a href="#home" class="nav-link" :class="{ active: current === 0 }" data-project="0" @click="onNav">🏠 首页</a>
          <a href="#p1" v-for="p in projects" :key="p.id" class="nav-link"
             :class="{ active: current === projects.indexOf(p) + 1 }"
             :data-project="projects.indexOf(p) + 1" @click="onNav">
            {{ p.icon }} {{ p.num }} {{ p.name }}
          </a>
        </nav>
        <button class="menu-btn" @click="toggleMenu">☰</button>
      </header>

      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: progress + '%' }"></div>
        <span class="progress-text">{{ progress }}%</span>
      </div>

      <main class="main-content">
        <Transition name="page" mode="out-in">
          <HomeView v-if="current === 0" :projects="projects" @navigate="navigate" key="home" />
          <ProjectView v-else :project="currentProject" :key="currentProject.id" @back="navigate(0)" />
        </Transition>
      </main>

      <footer class="footer">
        <p>🔐 密码学课程 - 用动画让学习更简单 | 信息安全技术应用专业专用 | 版权归陈思昊所有</p>
      </footer>
    </div>
  `
};
