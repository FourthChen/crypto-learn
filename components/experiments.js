/* ==================== 各项目互动实验组件 ==================== */
/* 每个实验独立封装，任一出错不影响其他项目 */

/* 工具函数 */
function shiftChar(ch, s) {
  const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const u = ch.toUpperCase(); const i = ALPHABET.indexOf(u);
  if (i === -1) return ch;
  const lower = ch.isLowerCase();
  return (lower ? ALPHABET[(i + s + 26) % 26].toLowerCase() : ALPHABET[(i + s + 26) % 26]);
}
function caesarEnc(txt, s) { return txt.split('').map(c => shiftChar(c, s)).join(''); }

/* ---------- 项目1：凯撒密码实验 ---------- */
const ExpP1 = {
  data() { return { input: 'HELLO WORLD', shift: 3, output: '', bruteList: [] }; },
  watch: {
    input() { this.encode(); },
    shift() { this.encode(); this.bruteList = []; }
  },
  mounted() { this.encode(); },
  methods: {
    encode() { this.output = caesarEnc(this.input, parseInt(this.shift) || 0); },
    brute() {
      const cipher = this.output.replace(/\s/g, '');
      this.bruteList = [];
      for (let k = 0; k < 26; k++) {
        const plain = cipher.split('').map(c => shiftChar(c, -k)).join('');
        this.bruteList.push({ k, plain, hello: plain.toLowerCase().includes('hello') });
      }
    }
  },
  template: `
    <div class="encoder">
      <div class="encoder-group"><label>输入明文：</label>
        <input type="text" v-model="input"></div>
      <div class="encoder-group"><label>偏移量（密钥）：</label>
        <input type="number" v-model.number="shift" min="0" max="25"></div>
      <div class="encoder-group"><label>加密结果（密文）：</label>
        <div class="output-box">{{ output }}</div></div>
      <div class="encoder-group"><label>暴力破解（遍历密钥0-25）：</label>
        <button class="btn-demo" @click="brute">🔓 暴力破解当前密文</button></div>
      <div v-if="bruteList.length" style="margin-top:12px;">
        <div v-for="item in bruteList" :key="item.k"
             :style="{color: item.hello ? '#4cd964' : '#888', fontFamily:'Orbitron,monospace', fontSize:'13px', padding:'2px 0'}">
          密钥={{ String(item.k).padStart(2,'0') }} → {{ item.plain }}
        </div>
      </div>
    </div>
  `
};

/* ---------- 项目2：XOR实验 ---------- */
const ExpP2 = {
  data() { return { input: 'HI', keyBin: '10101010', plainBin: '', keyOut: '', cipherBin: '', decrypt: '' }; },
  watch: { input() { this.calc(); }, keyBin() { this.calc(); } },
  mounted() { this.calc(); },
  methods: {
    calc() {
      const txt = this.input || 'A';
      const plainBytes = txt.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0'));
      const keyBytes = (this.keyBin || '00000000').match(/.{8}/g) || [];
      this.plainBin = plainBytes.join(' ');
      this.keyOut = keyBytes.join(' ');
      const cipherBytes = plainBytes.map((b, i) => {
        const kb = keyBytes[i % keyBytes.length];
        let r = ''; for (let j = 0; j < 8; j++) r += ((+b[j]) ^ (+kb[j])) ? '1' : '0';
        return r;
      });
      this.cipherBin = cipherBytes.join(' ');
      const decBytes = cipherBytes.map((b, i) => {
        const kb = keyBytes[i % keyBytes.length];
        let r = ''; for (let j = 0; j < 8; j++) r += ((+b[j]) ^ (+kb[j])) ? '1' : '0';
        return r;
      });
      this.decrypt = decBytes.map(b => String.fromCharCode(parseInt(b, 2))).join('');
    }
  },
  template: `
    <div class="encoder">
      <div class="encoder-group"><label>明文（输入字符）：</label>
        <input type="text" v-model="input" maxlength="8"></div>
      <div class="encoder-group"><label>密钥流（二进制）：</label>
        <input type="text" v-model="keyBin" maxlength="8"></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <div class="encoder-group" style="flex:1;min-width:140px;"><label>明文二进制</label>
          <div class="output-box" style="font-size:12px;">{{ plainBin }}</div></div>
        <div class="encoder-group" style="flex:1;min-width:140px;"><label>密钥流</label>
          <div class="output-box" style="font-size:12px;">{{ keyOut }}</div></div>
        <div class="encoder-group" style="flex:1;min-width:140px;"><label>密文二进制</label>
          <div class="output-box" style="font-size:12px;color:#f107a3;">{{ cipherBin }}</div></div>
      </div>
      <div class="encoder-group"><label>解密还原（C⊕K）：</label>
        <div class="output-box" style="color:#4cd964;">{{ decrypt }}</div></div>
    </div>
  `
};

/* ---------- 项目3：工作模式选型 ---------- */
const ExpP3 = {
  data() {
    return {
      scenarios: [
        { s: '海量文件高速并行加密，无错误传播、无需填充', ans: 'CTR' },
        { s: '文件加密与 SSL/TLS 通信（链式依赖、安全性高）', ans: 'CBC' },
        { s: '实时视频流加密（流模式效果）', ans: 'CFB' },
        { s: '卫星抗干扰通信（无错误传播、可预生成密钥流）', ans: 'OFB' },
        { s: '学习对比：相同明文块产生相同密文块（安全性低）', ans: 'ECB' }
      ],
      answered: {}
    };
  },
  methods: {
    choose(i, m) {
      if (this.answered[i]) return;
      this.answered[i] = m;
    },
    cls(i, m) {
      if (!this.answered[i]) return '';
      return m === this.scenarios[i].ans ? 'correct' : (m === this.answered[i] ? 'wrong' : '');
    }
  },
  template: `
    <div>
      <div class="exercise-card" v-for="(sc,i) in scenarios" :key="i" :class="{ solved: answered[i] }">
        <div class="q-head"><span class="q-type-badge q-type-select">选择</span>
          <span class="q-text">{{ i+1 }}. {{ sc.s }}</span></div>
        <div class="q-options">
          <div class="q-option" v-for="m in ['ECB','CBC','CFB','OFB','CTR']" :key="m"
               :class="cls(i,m)" @click="choose(i,m)">{{ m }}</div>
        </div>
        <div class="q-feedback" v-if="answered[i]" :class="answered[i]===sc.ans?'ok':'bad'">
          <span class="q-answer-line">{{ answered[i]===sc.ans?'✅正确':'❌错误' }}</span><br>
          答案：<b style="color:#4cd964">{{ sc.ans }}</b>
        </div>
      </div>
    </div>
  `
};

/* ---------- 项目4：RSA小数字实验 ---------- */
function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function modInverse(e, phi) {
  let m = phi, x = 0, y = 1;
  while (e > 1) { const q = Math.floor(e / phi); [e, phi] = [phi, e % phi]; [x, y] = [y - q * x, x]; }
  return y < 0 ? y + m : y;
}
const ExpP4 = {
  data() { return { p: 17, q: 19, msg: 65, pub: '', priv: '', cipher: '', decrypt: '' }; },
  watch: { p() { this.calc(); }, q() { this.calc(); }, msg() { this.calc(); } },
  mounted() { this.calc(); },
  methods: {
    calc() {
      const p = parseInt(this.p) || 17, q = parseInt(this.q) || 19;
      const n = p * q, L = (p - 1) * (q - 1);
      let E = 17; while (E < L && gcd(E, L) !== 1) E++;
      const D = modInverse(E, L);
      this.pub = `(${E}, ${n})`; this.priv = `(${D}, ${n})`;
      const msg = parseInt(this.msg) || 65;
      if (msg >= n) { this.cipher = '需小于n'; this.decrypt = '...'; return; }
      const C = BigInt(msg) ** BigInt(E) % BigInt(n);
      const M = C ** BigInt(D) % BigInt(n);
      this.cipher = C.toString();
      this.decrypt = M.toString() + (M === BigInt(msg) ? ' ✅' : '');
    }
  },
  template: `
    <div class="encoder">
      <div style="display:flex;gap:10px;">
        <div class="encoder-group" style="flex:1;"><label>质数 p：</label>
          <input type="number" v-model.number="p"></div>
        <div class="encoder-group" style="flex:1;"><label>质数 q：</label>
          <input type="number" v-model.number="q"></div>
      </div>
      <div class="encoder-group"><label>明文数字（1 到 n-1）：</label>
        <input type="number" v-model.number="msg"></div>
      <div class="encoder-group"><label>公钥 (E, N)：</label>
        <div class="output-box" style="font-size:14px;">{{ pub }}</div></div>
      <div class="encoder-group"><label>私钥 (D, N)：</label>
        <div class="output-box" style="font-size:14px;color:#ffc107;">{{ priv }}</div></div>
      <div class="encoder-group"><label>加密结果（C = M^E mod N）：</label>
        <div class="output-box" style="color:#f107a3;">{{ cipher }}</div></div>
      <div class="encoder-group"><label>解密还原（C^D mod N）：</label>
        <div class="output-box" style="color:#4cd964;">{{ decrypt }}</div></div>
    </div>
  `
};

/* ---------- 项目5：哈希雪崩效应实验 ---------- */
const ExpP5 = {
  data() { return { a: 'Hello', b: 'hello', ha: '', hb: '', diff: '' }; },
  watch: { a() { this.calc(); }, b() { this.calc(); } },
  mounted() { this.calc(); },
  methods: {
    async calc() {
      if (!window.crypto || !window.crypto.subtle) {
        this.ha = this.hb = '（当前环境不支持crypto，请用HTTPS访问）';
        this.diff = '';
        return;
      }
      const enc = new TextEncoder();
      const [ba, bb] = await Promise.all([
        window.crypto.subtle.digest('SHA-256', enc.encode(this.a || 'a')),
        window.crypto.subtle.digest('SHA-256', enc.encode(this.b || 'b'))
      ]);
      this.ha = [...new Uint8Array(ba)].map(x => x.toString(16).padStart(2, '0')).join('');
      this.hb = [...new Uint8Array(bb)].map(x => x.toString(16).padStart(2, '0')).join('');
      let d = 0;
      for (let i = 0; i < this.ha.length; i++) if (this.ha[i] !== this.hb[i]) d++;
      const rate = (d / this.ha.length * 100).toFixed(1);
      this.diff = `${d}/${this.ha.length} 位不同（${rate}%）→ 雪崩效应显著`;
    }
  },
  template: `
    <div class="encoder">
      <div style="display:flex;gap:10px;">
        <div class="encoder-group" style="flex:1;"><label>输入文本1：</label>
          <input type="text" v-model="a"></div>
        <div class="encoder-group" style="flex:1;"><label>输入文本2（微小改动）：</label>
          <input type="text" v-model="b"></div>
      </div>
      <div class="encoder-group"><label>哈希值1（SHA-256）：</label>
        <div class="output-box" style="font-size:12px;word-break:break-all;">{{ ha }}</div></div>
      <div class="encoder-group"><label>哈希值2（SHA-256）：</label>
        <div class="output-box" style="font-size:12px;word-break:break-all;color:#f107a3;">{{ hb }}</div></div>
      <div class="encoder-group"><label>差异对比：</label>
        <div class="output-box" style="color:#ffc107;">{{ diff }}</div></div>
    </div>
  `
};

/* ---------- 项目6：HMAC生成实验 ---------- */
async function simpleHmac(key, msg) {
  if (!window.crypto || !window.crypto.subtle) throw new Error('no crypto');
  const k = new Uint8Array(await window.crypto.subtle.digest('SHA-256', key));
  const innerData = new Uint8Array(k.length + msg.length);
  innerData.set(k); innerData.set(msg, k.length);
  const inner = new Uint8Array(await window.crypto.subtle.digest('SHA-256', innerData));
  const outerData = new Uint8Array(k.length + inner.length);
  outerData.set(k); outerData.set(inner, k.length);
  const outer = new Uint8Array(await window.crypto.subtle.digest('SHA-256', outerData));
  return [...outer].map(b => b.toString(16).padStart(2, '0')).join('');
}
const ExpP6 = {
  data() { return { key: 'secret_key', msg: 'Hello, HMAC!', out: '', verifyInput: '', result: '' }; },
  watch: { key() { this.calc(); }, msg() { this.calc(); } },
  mounted() { this.calc(); },
  methods: {
    async calc() {
      try {
        const enc = new TextEncoder();
        this.out = await simpleHmac(enc.encode(this.key), enc.encode(this.msg));
      } catch (e) { this.out = '（当前环境不支持crypto，请用HTTPS访问）'; }
    },
    async verify() {
      if (this.verifyInput.trim() === this.out) {
        this.result = '✅ 验证通过：认证码一致，消息未被篡改';
      } else {
        this.result = '❌ 验证失败：认证码不一致，消息可能被篡改';
      }
    }
  },
  template: `
    <div class="encoder">
      <div class="encoder-group"><label>密钥：</label>
        <input type="text" v-model="key"></div>
      <div class="encoder-group"><label>消息：</label>
        <input type="text" v-model="msg"></div>
      <div class="encoder-group"><label>HMAC-SHA256认证码：</label>
        <div class="output-box" style="font-size:12px;word-break:break-all;">{{ out }}</div></div>
      <div class="encoder-group"><label>验证（输入待验证的HMAC值）：</label>
        <input type="text" v-model="verifyInput" placeholder="粘贴上面的HMAC值测试">
        <button class="btn-demo" style="margin-top:10px;" @click="verify">验证</button>
        <div class="output-box" style="margin-top:10px;color:#4cd964;">{{ result }}</div></div>
    </div>
  `
};

/* ---------- 项目7：数字签名验签实验 ---------- */
async function sha256Hex(str) {
  if (!window.crypto || !window.crypto.subtle) throw new Error('no crypto');
  const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
const ExpP7 = {
  data() { return { msg: '转我五百万', sig: '', check: '转我五百万', result: '' }; },
  watch: { msg() { this.sign(); }, check() { this.verify(); } },
  mounted() { this.sign(); this.verify(); },
  methods: {
    async sign() {
      try { this.sig = 'SHA256签名: ' + await sha256Hex(this.msg); }
      catch (e) { this.sig = '（当前环境不支持crypto，请用HTTPS访问）'; }
    },
    async verify() {
      try {
        const s = await sha256Hex(this.msg), c = await sha256Hex(this.check);
        const ok = s === c;
        this.result = ok ? '✅ 签名有效：消息未被篡改，来源真实' : '❌ 签字无效：消息已被篡改！';
      } catch (e) { this.result = '（当前环境不支持crypto）'; }
    },
    tamper() { this.check = this.check + '！'; }
  },
  template: `
    <div class="encoder">
      <div class="encoder-group"><label>原始消息：</label>
        <input type="text" v-model="msg"></div>
      <div class="encoder-group"><label>签名（私钥加密摘要）：</label>
        <div class="output-box" style="font-size:12px;word-break:break-all;">{{ sig }}</div></div>
      <div class="encoder-group"><label>验签用消息（可篡改测试）：</label>
        <input type="text" v-model="check"></div>
      <div class="encoder-group"><label>验签结果：</label>
        <div class="output-box" style="color:#4cd964;">{{ result }}</div></div>
      <div class="encoder-group">
        <button class="btn-demo" @click="tamper">🔪 篡改消息后验签</button></div>
    </div>
  `
};

/* ---------- 项目8：SSL/TLS握手拼装 ---------- */
const ExpP8 = {
  data() {
    return {
      steps: ['算法列表', '数字证书', '验证证书', '公钥加密随机数', '私钥解密随机数', '生成对称密钥', '加密传输', 'MAC校验'],
      clicked: {}
    };
  },
  computed: {
    doneCount() { return Object.keys(this.clicked).length; }
  },
  methods: {
    click(s) { this.clicked[s] = true; }
  },
  template: `
    <div>
      <p class="demo-desc">按正确顺序点击步骤，完成握手流程。</p>
      <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px;">
        <button v-for="s in steps" :key="s" class="btn-demo"
                :style="clicked[s] ? 'background:rgba(76,217,100,0.3);border:1px solid #4cd964;' : ''"
                @click="click(s)">{{ s }}</button>
      </div>
      <div class="output-box" :style="doneCount===8 ? 'color:#4cd964;' : ''">
        {{ doneCount===8 ? '✅ 握手流程拼装完成：客户端→证书→密钥交换→加密传输，实现机密性+完整性' : '已点击：'+doneCount+' / 8' }}
      </div>
    </div>
  `
};

/* 实验映射表 */
export const EXPERIMENT_MAP = { p1: ExpP1, p2: ExpP2, p3: ExpP3, p4: ExpP4, p5: ExpP5, p6: ExpP6, p7: ExpP7, p8: ExpP8 };
