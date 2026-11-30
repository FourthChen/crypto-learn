/* ==================== 动画展示组件 ==================== */
import { ANIM_MAP } from '../animations.js';

export default {
  name: 'AnimShow',
  props: {
    fn: { type: String, required: true },
    name: { type: String, default: '' },
    desc: { type: String, default: '' }
  },
  data() {
    return {
      canvasKey: 0,
      canvasSize: { w: 480, h: 300 }
    };
  },
  methods: {
    play() {
      const fn = ANIM_MAP[this.fn];
      if (!fn) { console.warn('未找到动画:', this.fn); return; }
      // 递增 key，强制 Vue 销毁并重建 canvas 元素
      this.canvasKey++;
      this.$nextTick(() => {
        const cv = this.$refs.canvas;
        if (!cv) return;
        try {
          fn(cv);
        } catch (e) {
          console.error('动画播放出错:', this.fn, e);
        }
      });
    },
    reset() {
      this.canvasKey++;
      this.$nextTick(() => {
        const cv = this.$refs.canvas;
        if (cv) {
          const ctx = cv.getContext('2d');
          ctx.clearRect(0, 0, cv.width, cv.height);
        }
      });
    }
  },
  template: `
    <div class="anim-show">
      <div class="anim-canvas-wrap">
        <canvas :key="canvasKey" ref="canvas" :width="canvasSize.w" :height="canvasSize.h"></canvas>
      </div>
      <div class="anim-desc">{{ desc }}</div>
      <div class="demo-controls">
        <button class="btn-demo" @click="play">▶️ 播放 {{ name }}</button>
        <button class="btn-demo secondary" @click="reset">🔄 重置</button>
      </div>
    </div>
  `
};
