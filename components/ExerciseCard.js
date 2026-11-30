/* ==================== 习题卡片组件 ==================== */
export default {
  name: 'ExerciseCard',
  props: {
    exercise: { type: Object, required: true },
    index: { type: Number, default: 0 }
  },
  data() {
    return {
      answered: false,
      selected: '',
      userInput: ''
    };
  },
  computed: {
    typeBadge() {
      return this.exercise.type === '选择' ? 'q-type-select'
        : this.exercise.type === '填空' ? 'q-type-fill' : 'q-type-calc';
    },
    isCorrect() {
      if (this.exercise.type === '选择') return this.selected === this.exercise.ans;
      const a = (this.userInput || '').trim();
      const ans = (this.exercise.ans || '').trim();
      return a.includes(ans) || ans.includes(a);
    }
  },
  methods: {
    choose(opt) {
      if (this.answered) return;
      this.selected = opt.charAt(0);
      this.answered = true;
    },
    submit() {
      if (this.answered) return;
      if (!this.userInput.trim()) return;
      this.answered = true;
    },
    optionClass(opt) {
      if (!this.answered) return '';
      const letter = opt.charAt(0);
      if (letter === this.exercise.ans) return 'correct';
      if (letter === this.selected) return 'wrong';
      return '';
    }
  },
  template: `
    <div class="exercise-card" :class="{ solved: answered }">
      <div class="q-head">
        <span class="q-type-badge" :class="typeBadge">{{ exercise.type }}</span>
        <span class="q-text">{{ index + 1 }}. {{ exercise.q }}</span>
      </div>
      <div class="q-options" v-if="exercise.type === '选择'">
        <div class="q-option" v-for="opt in exercise.opts" :key="opt"
             :class="optionClass(opt)" @click="choose(opt)">{{ opt }}</div>
      </div>
      <div class="q-options" v-else>
        <div class="q-option" v-for="opt in exercise.opts" :key="opt" style="cursor:default;color:#888;">{{ opt }}</div>
        <input type="text" class="q-input" v-model="userInput" :disabled="answered"
               placeholder="请输入你的答案..." @keyup.enter="submit">
        <button class="btn-demo" style="margin-top:12px;" @click="submit" :disabled="answered">提交答案</button>
      </div>
      <div class="q-feedback" v-if="answered" :class="isCorrect ? 'ok' : 'bad'">
        <span class="q-answer-line">{{ isCorrect ? '✅ 回答正确！' : '❌ 回答有误。' }}</span><br>
        正确答案：<b style="color:#4cd964">{{ exercise.ans }}</b><br>
        解析：{{ exercise.analysis }}
      </div>
    </div>
  `
};
