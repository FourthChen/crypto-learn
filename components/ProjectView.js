/* ==================== 项目页面组件 ==================== */
/* 每个项目独立实例，传入 project 数据，互不影响 */
import AnimShow from './AnimShow.js';
import ExerciseCard from './ExerciseCard.js';
import { EXPERIMENT_MAP } from './experiments.js';
import { stopAllAnims } from '../animations.js';

export default {
  name: 'ProjectView',
  components: { AnimShow, ExerciseCard },
  props: {
    project: { type: Object, required: true }
  },
  data() { return { showAnim: -1 }; },
  computed: {
    expComponent() {
      return EXPERIMENT_MAP[this.project.id] || null;
    },
    diffClass() {
      return (d) => d === '易' ? 'diff-easy' : d === '中' ? 'diff-mid' : 'diff-hard';
    }
  },
  methods: {
    playAnim(i) { this.showAnim = i; },
    resetAnim() { this.showAnim = -1; },
    goHome() { this.$emit('back'); }
  },
  beforeUnmount() {
    // 离开项目页时清理所有动画定时器，保证切换流畅
    try { stopAllAnims(); } catch (e) {}
  },
  template: `
    <div class="project-page">
      <div class="project-topbar">
        <button class="btn-back" @click="goHome">← 返回首页</button>
        <div class="project-progress">当前：{{ project.num }} {{ project.name }}</div>
      </div>

      <div class="project-header">
        <div class="project-num">{{ project.num }}</div>
        <h2>{{ project.icon }} {{ project.name }}</h2>
        <p class="project-subtitle">{{ project.subtitle }}</p>
      </div>

      <div class="info-card">
        <h3>🎯 教学目标</h3>
        <ul class="goals-list">
          <li v-for="(g, i) in project.goals" :key="i">{{ g }}</li>
        </ul>
      </div>

      <div class="info-card">
        <h3>📖 核心知识点</h3>
        <div class="knowledge-grid">
          <div class="knowledge-item" v-for="(k, i) in project.knowledge" :key="i">
            <h4><span>📌</span>{{ k.title }}<span class="difficulty-tag" :class="diffClass(k.diff)">{{ k.diff }}</span></h4>
            <p>{{ k.content }}</p>
          </div>
        </div>
      </div>

      <div class="demo-card">
        <h3>🎬 演示动画</h3>
        <p class="demo-desc">点击下方按钮，通过动画直观理解核心概念。</p>
        <AnimShow v-if="showAnim >= 0" :key="project.id + '-' + showAnim"
                  :fn="project.animations[showAnim].fn"
                  :name="project.animations[showAnim].name"
                  :desc="project.animations[showAnim].desc" />
        <div class="demo-controls" v-else>
          <button class="btn-demo" v-for="(a, i) in project.animations" :key="i"
                  @click="playAnim(i)">▶️ {{ a.name }}</button>
        </div>
        <div class="demo-controls" v-if="showAnim >= 0">
          <button class="btn-demo secondary" @click="resetAnim">🔄 重置选择</button>
        </div>
      </div>

      <div class="info-card">
        <h3>⚙️ 互动实验</h3>
        <component :is="expComponent" v-if="expComponent" :key="project.id" />
        <p v-else class="demo-desc">本项目实验准备中。</p>
      </div>

      <div class="demo-card">
        <h3>✏️ 习题练习</h3>
        <p class="demo-desc">完成下列习题，点击选项或输入答案后查看解析，巩固所学知识。</p>
        <div class="exercise-grid">
          <ExerciseCard v-for="(e, i) in project.exercises" :key="i" :exercise="e" :index="i" />
        </div>
      </div>

      <div class="project-bottom-nav">
        <button class="btn-back-bottom" @click="goHome">🏠 返回首页，选择其他项目</button>
      </div>
    </div>
  `
};
