/* ==================== 密码学课程动画库 ==================== */
/* 每个动画函数独立封装，接收 canvas 元素，互不影响 */

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
/* ---------- 全局动画定时器管理（切换页面时统一清理，防止堆积卡顿） ---------- */
const _timers = new Set();
const _nativeSetInterval = setInterval.bind(window);
const _nativeSetTimeout = setTimeout.bind(window);
function _si(fn, ms, ...a) { const id = _nativeSetInterval(fn, ms, ...a); _timers.add(id); return id; }
function _st(fn, ms, ...a) { const id = _nativeSetTimeout(fn, ms, ...a); _timers.add(id); return id; }
export function stopAllAnims() {
  _timers.forEach(id => { clearInterval(id); clearTimeout(id); });
  _timers.clear();
}
/* -------------------------------------------------------------------------- */


/* ---------- 项目1 古典密码 ---------- */
export function animCaesar(cv) {
  const ctx = cv.getContext('2d'); const cx = cv.width/2, cy = cv.height/2, R = Math.min(cv.width,cv.height)*0.3;
  function draw(shift) {
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.font = `bold ${Math.floor(cv.height*0.08)}px Arial`;
    for (let i=0;i<26;i++) {
      const a = (i*360/26 - 90)*Math.PI/180;
      ctx.fillStyle = '#555';
      ctx.fillText(ALPHABET[i], cx+Math.cos(a)*R-8, cy+Math.sin(a)*R+6);
    }
    for (let i=0;i<26;i++) {
      const a = (i*360/26 - 90)*Math.PI/180;
      ctx.fillStyle = '#00d4ff';
      ctx.fillText(ALPHABET[(i+shift)%26], cx+Math.cos(a)*(R-30)-8, cy+Math.sin(a)*(R-30)+6);
    }
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.06)}px Arial`;
    ctx.fillText('偏移量 = '+shift, cx, cv.height-15);
  }
  let s=0; draw(0);
  const t=_si(()=>{ s=(s+1)%26; draw(s); if(s===0) clearInterval(t); }, 120);
}

export function animRail(cv) {
  const ctx = cv.getContext('2d');
  const text='HELLOWORLD', rails=2;
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.07)}px Arial`;
  ctx.fillText('明文: '+text, 15, 25);
  const rows=Array.from({length:rails},()=>[]);
  for(let i=0;i<text.length;i++) rows[i%rails].push(text[i]);
  for(let r=0;r<rails;r++){
    let x=15, y=55+r*45;
    ctx.fillStyle='#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.08)}px Arial`;
    rows[r].forEach(ch=>{ ctx.fillText(ch,x,y); x+=28; });
  }
  ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.08)}px Arial`;
  ctx.fillText('密文: '+rows.flat().join(''), 15, cv.height-15);
}

export function animCheckerboard(cv) {
  const ctx = cv.getContext('2d');
  const m=['A','B','C','D','E','F','G','H','I','K','L','M','N','O','P','Q','R','S','T','U','V','W','X','Y','Z'];
  let hi=-1;
  function draw(h){
    ctx.clearRect(0,0,cv.width,cv.height);
    const cell=Math.floor(cv.width/6), ox=cv.width*0.1, oy=cv.height*0.1;
    for(let r=0;r<5;r++)for(let c=0;c<5;c++){
      const i=r*5+c, x=ox+c*cell, y=oy+r*cell;
      ctx.fillStyle=i===h?'rgba(241,7,163,0.3)':'rgba(0,212,255,0.12)';
      ctx.strokeStyle='#445'; ctx.fillRect(x,y,cell,cell); ctx.strokeRect(x,y,cell,cell);
      ctx.fillStyle='#fff'; ctx.font=`bold ${Math.floor(cell*0.6)}px Arial`;
      ctx.textAlign='center'; ctx.fillText(m[i],x+cell/2,y+cell*0.6);
    }
    if(h>=0){ctx.fillStyle='#ffc107';ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;ctx.textAlign='left';
      ctx.fillText(m[h]+' → '+((Math.floor(h/5)+1)+((h%5)+1)), ox, cv.height-10);}
    ctx.textAlign='left';
  }
  let i=0; draw(-1);
  const t=_si(()=>{ i=(i+1)%25; draw(i); if(i===24) clearInterval(t); }, 150);
}

export function animFrequency(cv) {
  const ctx = cv.getContext('2d');
  const freq=[12.7,9.1,8.2,7.5,7.0,6.7,6.3,6.1,6.0,4.3,4.0,2.8];
  const letters='ETAOINSHRDL'.split('');
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
  ctx.fillText('英语标准频率', 10, 18);
  for(let i=0;i<12;i++){ const x=10+i*(cv.width*0.4/12), h=(freq[i]/12.7)*cv.height*0.4;
    ctx.fillRect(x, 25, cv.width*0.03, h); }
  ctx.fillStyle='#f107a3'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
  ctx.fillText('密文频率(H最高)', cv.width*0.5, 18);
  const cipher=[30,25,22,20,18,16,15,14,13,9,8,6];
  for(let i=0;i<12;i++){ const x=cv.width*0.5+i*(cv.width*0.4/12), h=(cipher[i]/30)*cv.height*0.4;
    ctx.fillRect(x, 25, cv.width*0.03, h); }
  ctx.fillStyle='#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
  ctx.fillText('H(密文最高) ↔ E(标准最高)', 10, cv.height-30);
  ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
  ctx.fillText('偏移量 = H - E = 3', 10, cv.height-10);
}

/* ---------- 项目2 序列密码 ---------- */
export function animXor(cv) {
  const ctx=cv.getContext('2d'); const A='10110100', B='11001100';
  let step=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.font=`bold ${Math.floor(cv.height*0.08)}px monospace`;
    ctx.fillStyle='#00d4ff'; ctx.fillText(A, 10, 40);
    ctx.fillStyle='#ffc107'; ctx.fillText(B, 10, 65);
    const res=[]; for(let i=0;i<8;i++) res.push((+A[i]^+B[i])?'1':'0');
    ctx.fillStyle='#f107a3'; ctx.fillText(res.join(''), cv.width*0.6, 40);
    if(step<8){ ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
      ctx.fillText('第'+(step+1)+'位: '+A[step]+'⊕'+B[step]+'='+res[step], 10, 100);
      ctx.fillStyle='rgba(255,255,255,0.2)'; ctx.fillRect(10+step*(cv.width*0.06), 25, cv.width*0.06, 35);
    } else { ctx.fillStyle='#4cd964'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
      ctx.fillText('✅ 结果: '+res.join(''), 10, 100); }
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>8) clearInterval(t); }, 350);
}

export function animLfsr(cv) {
  const ctx=cv.getContext('2d'); let state=[1,0,1,1], out=[];
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    const bw=cv.width/5, bh=cv.height*0.2, y=cv.height*0.3;
    for(let i=0;i<4;i++){ const x=cv.width*0.05+i*bw;
      ctx.fillStyle='rgba(0,212,255,0.15)'; ctx.strokeStyle='#00d4ff';
      ctx.fillRect(x,y,bw*0.7,bh); ctx.strokeRect(x,y,bw*0.7,bh);
      ctx.fillStyle='#fff'; ctx.font=`bold ${Math.floor(bh*0.5)}px Arial`;
      ctx.textAlign='center'; ctx.fillText(state[i], x+bw*0.35, y+bh*0.65); }
    ctx.textAlign='left';
    ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('反馈 f=a1⊕a2，输出最右位', 10, cv.height*0.15);
    ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px monospace`;
    ctx.fillText('输出序列: '+out.join(''), 10, cv.height*0.7);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('周期: '+out.length, 10, cv.height*0.85);
  }
  draw(); const t=_si(()=>{ if(out.length>=15){clearInterval(t);return;}
    out.push(state[3]); state=[state[1],state[2],state[3],state[0]^state[1]]; draw(); }, 400);
}

export function animStream(cv) {
  const ctx=cv.getContext('2d'); const P='01101010', K='10110111';
  let i=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.font=`bold ${Math.floor(cv.height*0.08)}px monospace`;
    ctx.fillStyle='#00d4ff'; ctx.fillText('明文P', 10, 30);
    ctx.fillStyle='#ffc107'; ctx.fillText('密钥K', 10, 55);
    ctx.fillStyle='#f107a3'; ctx.fillText('密文C', cv.width*0.5, 30);
    for(let j=0;j<8;j++){ const active=j===i;
      ctx.font=active?`bold ${Math.floor(cv.height*0.1)}px monospace`:`${Math.floor(cv.height*0.08)}px monospace`;
      ctx.fillStyle=active?'#fff':'#888';
      ctx.fillText(P[j], 55+j*(cv.width*0.06), 30); ctx.fillText(K[j], 55+j*(cv.width*0.06), 55);
      if(j<=i){ ctx.fillStyle='#f107a3'; ctx.fillText((+P[j]^+K[j])?'1':'0', cv.width*0.55+j*(cv.width*0.05), 30); } }
    if(i<8){ ctx.fillStyle='#7b2ff7'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
      ctx.fillText('C'+(i+1)+'=P'+(i+1)+'⊕K'+(i+1), 10, 100);
      ctx.fillStyle='#4cd964'; ctx.fillText('解密: C⊕K=P(同一密钥流)', 10, 120); }
    else { ctx.fillStyle='#4cd964'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
      ctx.fillText('✅ 加密完成，同一密钥流可还原', 10, 100); }
  }
  draw(); const t=_si(()=>{ i++; draw(); if(i>8) clearInterval(t); }, 350);
}

export function animXorReverse(cv) {
  const ctx=cv.getContext('2d'); const P='0110', K='1011'; let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.font=`bold ${Math.floor(cv.height*0.09)}px monospace`;
    ctx.fillStyle='#00d4ff'; ctx.fillText('P = '+P, 15, 50);
    ctx.fillStyle='#ffc107'; ctx.fillText('K = '+K, 15, 80);
    const C=P.split('').map((b,i)=>(+b^+K[i])?'1':'0').join('');
    if(phase===0){ ctx.fillStyle='#fff'; ctx.fillText('C = P⊕K = '+C, 15, 130);
      ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('（加密）', 15, 160); }
    else { ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.09)}px monospace`; ctx.fillText('C = '+C, 15, 120);
      ctx.fillStyle='#4cd964'; ctx.font=`bold ${Math.floor(cv.height*0.09)}px monospace`; ctx.fillText('C⊕K = P = '+P, 15, 155);
      ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('（解密，同一密钥流）', 15, 185); }
  }
  draw(); _st(()=>{ phase=1; draw(); }, 1500);
}

/* ---------- 项目3 分组密码 ---------- */
export function animBlock(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('明文流 → 切分成固定长度数据块', 10, 20);
    for(let i=0;i<3;i++){ const x=10+i*(cv.width/3-10), y=cv.height*0.25;
      if(phase===0){ ctx.fillStyle='rgba(0,212,255,0.2)'; ctx.strokeStyle='#00d4ff';
        ctx.fillRect(x,y,cv.width/3-20,50); ctx.strokeRect(x,y,cv.width/3-20,50);
        ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('明文块'+(i+1), x+10, y+30); }
      else { ctx.fillStyle='rgba(241,7,163,0.2)'; ctx.strokeStyle='#f107a3';
        ctx.fillRect(x,y,cv.width/3-20,50); ctx.strokeRect(x,y,cv.width/3-20,50);
        ctx.fillStyle='#f107a3'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('密文块'+(i+1), x+10, y+30); } }
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText(phase===0?'分组密码：等长切分 → 逐块加密':'输出等长密文块，完成映射', 10, cv.height*0.7);
    ctx.fillStyle='#fff'; ctx.fillText('分组大小与密钥长度是两个核心参数', 10, cv.height*0.85);
  }
  draw(); _st(()=>{ phase=1; draw(); }, 1600);
}

export function animFeistel(cv) {
  const ctx=cv.getContext('2d'); let round=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('Feistel网络：L0,R0 经16轮迭代', 10, 15);
    for(let r=0;r<16;r++){ const x=20+r*(cv.width*0.055); const active=r===round;
      ctx.fillStyle=active?'#f107a3':'rgba(0,212,255,0.3)';
      ctx.beginPath(); ctx.arc(x, cv.height*0.35, 8, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, cv.height*0.45, 8, 0, Math.PI*2); ctx.fill();
      if(active){ ctx.strokeStyle='#ffc107'; ctx.lineWidth=2;
        ctx.beginPath(); ctx.moveTo(x, cv.height*0.38); ctx.lineTo(x, cv.height*0.42); ctx.stroke(); ctx.lineWidth=1; } }
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    if(round<16) ctx.fillText('第'+(round+1)+'轮: R'+(round+1)+'=L'+round+'⊕F(R'+round+',k'+(round+1)+')', 10, cv.height*0.75);
    else { ctx.fillStyle='#4cd964'; ctx.fillText('✅ 16轮完成，输出密文', 10, cv.height*0.75); }
    ctx.fillStyle='#888'; ctx.fillText('解密仅子密钥顺序相反: k16→k1', 10, cv.height*0.9);
  }
  draw(); const t=_si(()=>{ round++; draw(); if(round>16) clearInterval(t); }, 350);
}

export function animAesMatrix(cv) {
  const ctx=cv.getContext('2d'); let step=0;
  const grid=[['7','3','0','1'],['2','c','a','f'],['e','b','d','4'],['9','5','8','6']];
  const labels=['初始轮密钥加','字节代换(S盒)','行移位','列混合','轮密钥加','最终轮(省略列混合)'];
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('AES 4×4状态矩阵，当前: '+labels[Math.min(step,5)], 10, 18);
    const cell=cv.width*0.18, ox=cv.width*0.15, oy=cv.height*0.25;
    for(let r=0;r<4;r++)for(let c=0;c<4;c++){ const x=ox+c*cell, y=oy+r*cell;
      ctx.fillStyle='rgba(0,212,255,0.15)'; ctx.strokeStyle='#00d4ff';
      ctx.fillRect(x,y,cell,cell); ctx.strokeRect(x,y,cell,cell);
      ctx.fillStyle='#fff'; ctx.font=`bold ${Math.floor(cell*0.4)}px monospace`;
      ctx.textAlign='center'; ctx.fillText(grid[r][c], x+cell/2, y+cell*0.65); }
    ctx.textAlign='left';
    const tips=['轮密钥与状态矩阵异或','S盒查表非线性替换','第0-3行分别左移0-3字节','列与固定矩阵乘法','再次异或轮密钥','输出256位密文'];
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('💡 '+tips[Math.min(step,5)], 15, cv.height*0.92);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>6) clearInterval(t); }, 900);
}

export function animModes(cv) {
  const ctx=cv.getContext('2d');
  const modes=['ECB','CBC','CFB','OFB','CTR'];
  const colors=['#f107a3','#00d4ff','#ffc107','#4cd964','#7b2ff7'];
  ctx.clearRect(0,0,cv.width,cv.height);
  for(let m=0;m<5;m++){ const y=15+m*(cv.height/5-5);
    ctx.fillStyle=colors[m]; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText(modes[m], 8, y+12);
    for(let b=0;b<4;b++){ const x=60+b*(cv.width*0.2);
      ctx.fillStyle='rgba(255,255,255,0.15)'; ctx.strokeStyle=colors[m];
      ctx.fillRect(x,y,cv.width*0.15,25); ctx.strokeRect(x,y,cv.width*0.15,25);
      ctx.fillStyle=colors[m]; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
      ctx.textAlign='center'; ctx.fillText('块'+(b+1), x+cv.width*0.075, y+16); ctx.textAlign='left'; } }
  ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
  ctx.fillText('ECB各块独立 | CBC链式 | CFB密文反馈', 8, cv.height-8);
}

/* ---------- 项目4 公钥密码 ---------- */
export function animKeydist(cv) {
  const ctx=cv.getContext('2d');
  ctx.clearRect(0,0,cv.width,cv.height);
  const users=3, pos=[];
  for(let i=0;i<users;i++){ const a=(i*360/users-90)*Math.PI/180;
    pos.push({x:cv.width/2+Math.cos(a)*cv.width*0.25, y:cv.height/2+Math.sin(a)*cv.height*0.25});
    ctx.fillStyle='#00d4ff'; ctx.beginPath(); ctx.arc(pos[i].x,pos[i].y,15,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='#000'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.textAlign='center';
    ctx.fillText('用户'+(i+1), pos[i].x, pos[i].y+5); }
  ctx.textAlign='left'; let count=0;
  for(let i=0;i<users;i++)for(let j=i+1;j<users;j++){ count++;
    ctx.strokeStyle='rgba(241,7,163,0.5)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(pos[i].x,pos[i].y); ctx.lineTo(pos[j].x,pos[j].y); ctx.stroke();
    ctx.fillStyle='#f107a3'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('🔑', (pos[i].x+pos[j].x)/2-8, (pos[i].y+pos[j].y)/2); }
  ctx.lineWidth=1;
  ctx.fillStyle='#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
  ctx.fillText(users+'个用户需'+count+'把密钥(n(n-1)/2)', 10, cv.height-25);
  ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
  ctx.fillText('密钥数量随用户数急剧增长→分发、更新、泄露风险高', 10, cv.height-8);
}

export function animPubkey(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('Bob(接收方)', 20, 25); ctx.fillStyle='#ffc107';
    ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('🔑私钥(保密)', 20, 42);
    ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('Alice(发送方)', cv.width-110, 25); ctx.fillStyle='#ffc107';
    ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('🔓公钥(公开)', cv.width-110, 42);
    ctx.font=`${Math.floor(cv.height*0.25)}px Arial`;
    if(phase===0){ ctx.fillText('📦', cv.width*0.4, cv.height*0.55); ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('公钥传到Alice', cv.width*0.35, cv.height*0.75); }
    else if(phase===1){ ctx.fillText('🔒', cv.width*0.4, cv.height*0.55); ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('Alice用公钥加密', cv.width*0.35, cv.height*0.75); }
    else { ctx.fillText('📦', cv.width*0.4, cv.height*0.55); ctx.fillStyle='#4cd964'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('Bob用私钥解锁', cv.width*0.35, cv.height*0.75); }
    ctx.strokeStyle='rgba(255,255,255,0.3)'; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(cv.width*0.15,cv.height*0.5); ctx.lineTo(cv.width*0.7,cv.height*0.5); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    ctx.fillText('密文被拦截也无法解密', cv.width*0.3, cv.height-12);
  }
  draw(); _st(()=>{ phase=1; draw(); }, 1600); _st(()=>{ phase=2; draw(); }, 3200);
}

export function animRsaKey(cv) {
  const ctx=cv.getContext('2d'); const steps=['①N=p×q','②L=lcm(p-1,q-1)','③选E(gcd(E,L)=1)','④求D(E×D mod L=1)'];
  let step=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    for(let i=0;i<4;i++){ const y=cv.height*0.15+i*cv.height*0.15;
      ctx.fillStyle=i===step?'rgba(241,7,163,0.25)':'rgba(255,255,255,0.05)';
      ctx.strokeStyle=i===step?'#f107a3':'#445';
      ctx.fillRect(10,y,cv.width-20,cv.height*0.12); ctx.strokeRect(10,y,cv.width-20,cv.height*0.12);
      ctx.fillStyle=i===step?'#fff':'#888'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
      ctx.fillText(steps[i], 20, y+cv.height*0.08); }
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
    ctx.fillText('公钥{E,N}    私钥{D,N}', 10, cv.height*0.9);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>4) clearInterval(t); }, 1000);
}

export function animEcc(cv) {
  const ctx=cv.getContext('2d'); let step=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.strokeStyle='rgba(255,255,255,0.2)';
    ctx.beginPath(); ctx.moveTo(cv.width/2,0); ctx.lineTo(cv.width/2,cv.height);
    ctx.moveTo(0,cv.height/2); ctx.lineTo(cv.width,cv.height/2); ctx.stroke();
    ctx.strokeStyle='#00d4ff'; ctx.lineWidth=2; ctx.beginPath();
    for(let x=-3;x<=3;x+=0.02){ const v=x*x*x-2*x+4; if(v>=0){ const y=Math.sqrt(v);
      const px=cv.width/2+x*(cv.width*0.09), py=cv.height/2-y*(cv.height*0.09);
      if(x===-3) ctx.moveTo(px,py); else ctx.lineTo(px,py); } }
    ctx.stroke(); ctx.lineWidth=1;
    const pts=[{x:-1.5,y:1.5,label:'A'},{x:1,y:1.8,label:'B'},{x:1.8,y:2.2,label:'G'}];
    ctx.fillStyle='#ffc107';
    pts.forEach(p=>{ const px=cv.width/2+p.x*(cv.width*0.09), py=cv.height/2-p.y*(cv.height*0.09);
      ctx.beginPath(); ctx.arc(px,py,6,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText(p.label,px+8,py-6);
      ctx.fillStyle='#ffc107'; });
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    const tips=['过A、B画直线，交点关于x轴翻转=A+B','过A作切线，交点翻转=2A','从基点G反复倍乘生成K=kG','ECDLP:已知G和K，求k极困难'];
    ctx.fillText(tips[Math.min(step,3)], 10, cv.height-12);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>4) clearInterval(t); }, 1300);
}

/* ---------- 项目5 哈希函数 ---------- */
export function animHashmap(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('任意长度输入', 10, 30);
    ctx.font=`${Math.floor(cv.height*0.05)}px monospace`; ctx.fillText('Hello, Cryptography!', 10, 50);
    ctx.fillStyle='rgba(123,47,247,0.3)'; ctx.fillRect(cv.width*0.4, cv.height*0.15, cv.width*0.2, cv.height*0.25);
    ctx.fillStyle='#7b2ff7'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`; ctx.fillText('Hash', cv.width*0.45, cv.height*0.35);
    ctx.fillStyle='#f107a3'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('固定长度输出', cv.width*0.65, 30);
    const out='e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
    ctx.font=`${Math.floor(cv.height*0.05)}px monospace`; ctx.fillStyle=phase===0?'#888':'#f107a3';
    ctx.fillText(out.substring(0,Math.min(phase*8,out.length)), cv.width*0.65, 50);
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('把无限多转化为固定的处理过程', 10, cv.height*0.6);
    ctx.fillStyle='#888'; ctx.fillText('不可逆：无法从哈希值反推原文', 10, cv.height*0.7);
  }
  draw(); const t=_si(()=>{ phase++; draw(); if(phase>8) clearInterval(t); }, 300);
}

export function animAvalanche(cv) {
  const ctx=cv.getContext('2d');
  function m(s){ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))>>>0; return h.toString(16).padStart(8,'0'); }
  const h1=m('Hello'), h2=m('hello');
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('输入: Hello', 10, 35);
  ctx.font=`${Math.floor(cv.height*0.06)}px monospace`; ctx.fillText(h1, 10, 55);
  ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('输入: hello(仅大小写不同)', 10, 90);
  ctx.font=`${Math.floor(cv.height*0.06)}px monospace`; ctx.fillText(h2, 10, 110);
  let diff=0; for(let i=0;i<8;i++) if(h1[i]!==h2[i]) diff++;
  ctx.fillStyle='#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.06)}px Arial`;
  ctx.fillText('哈希值 '+diff+'/8位完全不同', 10, 155);
  ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
  ctx.fillText('雪崩效应：输入微小变化→哈希值剧烈改变', 10, 185);
}

export function animMd5Pad(cv) {
  const ctx=cv.getContext('2d'); let step=0;
  const steps=['原始"Hi"(2字节)','补0x80','补0至448位','附加64位原始长度','切分为16个4字节子块'];
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText(steps[Math.min(step,4)], 10, 18);
    const items=step===0?['Hi']:step===1?['Hi','80']:step===2?['Hi','80','00','00','00','00','00','00']:step===3?['Hi','80','00×5','10 00 00 00 00 00 00 00']:['块1','块2','块3','块4','块5','块6','块7','块8','块9','块10','块11','块12','块13','块14','块15','块16'];
    ctx.font=`bold ${Math.floor(cv.height*0.05)}px monospace`;
    items.forEach((it,i)=>{ const x=10+(i%8)*(cv.width*0.11), y=cv.height*0.25+Math.floor(i/8)*(cv.height*0.18);
      ctx.fillStyle='rgba(0,212,255,0.2)'; ctx.strokeStyle='#00d4ff';
      ctx.fillRect(x,y,cv.width*0.1,cv.height*0.12); ctx.strokeRect(x,y,cv.width*0.1,cv.height*0.12);
      ctx.fillStyle='#fff'; ctx.textAlign='center'; ctx.fillText(it, x+cv.width*0.05, y+cv.height*0.08); ctx.textAlign='left'; });
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
    ctx.fillText('小端序附加原始比特长度(2×8=16=0x10)', 10, cv.height-12);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>5) clearInterval(t); }, 900);
}

export function animBlockchain(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    const blocks=['区块1','区块2','区块3','区块4'];
    for(let i=0;i<blocks.length;i++){ const x=10+i*(cv.width/4-10), y=cv.height*0.3;
      const tampered=(i===2&&phase===1);
      ctx.fillStyle=tampered?'rgba(241,7,163,0.3)':'rgba(0,212,255,0.2)';
      ctx.strokeStyle=tampered?'#f107a3':'#00d4ff';
      ctx.fillRect(x,y,cv.width/4-20,cv.height*0.2); ctx.strokeRect(x,y,cv.width/4-20,cv.height*0.2);
      ctx.fillStyle='#fff'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
      ctx.textAlign='center'; ctx.fillText(blocks[i], x+cv.width/8-10, y+cv.height*0.08); ctx.textAlign='left';
      if(i>0){ ctx.strokeStyle=tampered?'#f107a3':'rgba(255,255,255,0.4)'; ctx.setLineDash([3,3]);
        ctx.beginPath(); ctx.moveTo(x-8,y+cv.height*0.1); ctx.lineTo(x-cv.width/4+20,y+cv.height*0.1); ctx.stroke(); ctx.setLineDash([]); } }
    ctx.fillStyle=phase===0?'#fff':'#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText(phase===0?'数据链：每区块含前块哈希，防篡改':'⚠️区块2被篡改→哈希剧变→后续连锁失效', 10, cv.height-15);
  }
  draw(); _st(()=>{ phase=1; draw(); }, 1800);
}

/* ---------- 项目6 消息认证码 ---------- */
export function animMacHash(cv) {
  const ctx=cv.getContext('2d');
  ctx.clearRect(0,0,cv.width,cv.height);
  ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('哈希函数', 20, 30);
  ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('输入: 消息M', 20, 50);
  ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.05)}px monospace`; ctx.fillText('H(M)', 20, 75);
  ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('只验证完整性', 20, 95);
  ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('消息认证码MAC', cv.width*0.5, 30);
  ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('输入: 消息M + 密钥K', cv.width*0.5, 50);
  ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.05)}px monospace`; ctx.fillText('MAC(K,M)', cv.width*0.5, 75);
  ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('验证完整性+真实性', cv.width*0.5, 95);
  ctx.fillStyle='#fff'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
  ctx.fillText('核心差异：MAC多出"共享密钥"输入', 20, cv.height*0.6);
  ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
  ctx.fillText('有密钥才能生成/验证标签，防止伪造', 20, cv.height*0.7);
}

export function animMacFlow(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('发送方', 10, 25);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('消息M + 密钥K', 10, 42);
    ctx.fillStyle=phase>=0?'#f107a3':'#888'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px monospace`; ctx.fillText('Tag=MAC(K,M)', 10, 62);
    ctx.strokeStyle='rgba(255,255,255,0.4)'; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(cv.width*0.35,cv.height*0.3); ctx.lineTo(cv.width*0.65,cv.height*0.3); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle=phase>=1?'#fff':'#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('消息+Tag传输', cv.width*0.4, cv.height*0.25);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('接收方', cv.width*0.7, 25);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('用相同K,M重算MAC', cv.width*0.7, 42);
    ctx.fillStyle=phase>=2?(phase===3?'#4cd964':'#888'):'#888'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px monospace`;
    ctx.fillText(phase===3?'✅验证通过':'比对Tag', cv.width*0.7, 62);
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
    ctx.fillText(phase<2?'①发送方用密钥生成Tag':(phase===2?'②接收方重算并比对':'③一致→认证成功'), 10, cv.height*0.75);
  }
  draw(); const t=_si(()=>{ phase++; draw(); if(phase>3) clearInterval(t); }, 1100);
}

export function animHmac(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px monospace`;
    ctx.fillText('HMAC(K,M)=H((K⁺⊕opad)∥H((K⁺⊕ipad)∥M))', 10, 20);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('密钥预处理K⁺', 10, 45);
    ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('K⁺⊕ipad(0x36)', 10, 70);
    ctx.fillText('内层哈希H_inner', 10, 95);
    ctx.fillStyle='#f107a3'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('K⁺⊕opad(0x5C)', 10, 120);
    ctx.fillText('外层哈希=HMAC', 10, 145);
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    ctx.fillText('双重哈希+密钥混淆，破一层仍需破第二层', 10, cv.height*0.75);
    if(phase===0){ ctx.fillStyle='rgba(255,193,7,0.2)'; ctx.fillRect(5,38,cv.width-10,18); }
    if(phase===1){ ctx.fillStyle='rgba(0,212,255,0.2)'; ctx.fillRect(5,62,cv.width-10,48); }
    if(phase===2){ ctx.fillStyle='rgba(241,7,163,0.2)'; ctx.fillRect(5,112,cv.width-10,48); }
  }
  draw(); const t=_si(()=>{ phase=(phase+1)%3; draw(); }, 1200);
}

export function animReplay(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('攻击者', 10, 25);
    ctx.fillStyle='#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('接收方', cv.width*0.75, 25);
    const txt=phase===0?'📨合法消息(首次)':'📨重放同一消息';
    ctx.fillStyle=phase===0?'#4cd964':'#f107a3'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText(txt, 10, 55);
    ctx.strokeStyle='#fff'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(cv.width*0.25,50); ctx.lineTo(cv.width*0.65,50); ctx.stroke();
    ctx.fillStyle=phase===0?'#4cd964':'#f107a3'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    ctx.fillText(phase===0?'✅通过验证':'⚠️需校验时间戳/序列号', cv.width*0.28, 75);
    ctx.fillStyle='#fff'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`;
    ctx.fillText(phase===0?'无防御：重放被接受，有风险':'有防御：时间戳超±5分钟→拒绝重放', 10, cv.height*0.55);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    ctx.fillText('三类防御：序列号同步、时间戳校验、一次性随机数Nonce', 10, cv.height*0.7);
    ctx.lineWidth=1;
  }
  draw(); _st(()=>{ phase=1; draw(); }, 1800);
}

/* ---------- 项目7 数字签名 ---------- */
export function animSign(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('Alice(发送方)', 10, 25);
    ctx.fillStyle='#f107a3'; ctx.fillText('Bob(接收方)', cv.width*0.6, 25);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
    ctx.fillText('🔑私钥签名', 10, 42); ctx.fillText('🔓公钥验签', cv.width*0.6, 42);
    ctx.fillStyle=phase>=0?'#fff':'#888'; ctx.font=`${Math.floor(cv.height*0.045)}px monospace`; ctx.fillText('消息+签名', 10, 70);
    ctx.strokeStyle='rgba(255,255,255,0.4)'; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(cv.width*0.2,cv.height*0.35); ctx.lineTo(cv.width*0.55,cv.height*0.35); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.035)}px monospace`;
    ctx.fillText('摘要A', 10, 100); ctx.fillText('摘要B', cv.width*0.6, 100);
    ctx.fillStyle=phase>=2?'#4cd964':'#888'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText(phase>=2?'✅签名有效，未篡改、来源真实':'重算摘要并比对…', 20, cv.height*0.7);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
    ctx.fillText('不一致则亮红灯：消息被篡改', 20, cv.height*0.85);
  }
  draw(); const t=_si(()=>{ phase++; draw(); if(phase>3) clearInterval(t); }, 1100);
}

export function animHashFingerprint(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('输入任意长度消息', 10, 25);
    ctx.font=`${Math.floor(cv.height*0.045)}px monospace`; ctx.fillText('"转我五百万"', 10, 45);
    ctx.fillStyle='rgba(123,47,247,0.3)'; ctx.fillRect(cv.width*0.4, cv.height*0.15, cv.width*0.2, cv.height*0.25);
    ctx.fillStyle='#7b2ff7'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('Hash', cv.width*0.45, cv.height*0.35);
    ctx.fillStyle='#f107a3'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('固定长度摘要', cv.width*0.65, 25);
    ctx.font=`${Math.floor(cv.height*0.045)}px monospace`; ctx.fillStyle=phase===0?'#888':'#f107a3';
    ctx.fillText('d41d8cd98f00b204e9800998ecf8427e', cv.width*0.65, 45);
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
    ctx.fillText('任意长度→固定长度，单向不可逆', 10, cv.height*0.65);
    ctx.fillStyle='#888'; ctx.fillText('为电子文件生成唯一不可篡改的"指纹"', 10, cv.height*0.78);
  }
  draw(); const t=_si(()=>{ phase++; draw(); if(phase>2) clearInterval(t); }, 1200);
}

export function animX509(cv) {
  const ctx=cv.getContext('2d'); const fields=['版本','序列号','签名算法标识符','颁发者','有效期','主体','主体公钥信息'];
  let step=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`; ctx.fillText('X.509证书核心字段', 10, 18);
    for(let i=0;i<fields.length;i++){ const y=cv.height*0.12+i*cv.height*0.12;
      ctx.fillStyle=i===step?'rgba(241,7,163,0.25)':'rgba(255,255,255,0.05)';
      ctx.strokeStyle=i===step?'#f107a3':'#445';
      ctx.fillRect(10,y,cv.width-20,cv.height*0.1); ctx.strokeRect(10,y,cv.width-20,cv.height*0.1);
      ctx.fillStyle=i===step?'#fff':'#888'; ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
      ctx.fillText((i+1)+'. '+fields[i], 20, y+cv.height*0.065); }
    ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    ctx.fillText('版本3(当前)通过扩展项支持更复杂信息', 10, cv.height-10);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>7) clearInterval(t); }, 700);
}

export function animCertFlow(cv) {
  const ctx=cv.getContext('2d'); const steps=['密钥生成','证书申请','证书颁发','证书部署','证书获取','证书验证','加密通信'];
  let step=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    for(let i=0;i<7;i++){ const x=10+i*(cv.width/7-10), y=cv.height*0.4;
      const active=i<=step; ctx.fillStyle=active?'#00d4ff':'rgba(255,255,255,0.1)';
      ctx.beginPath(); ctx.arc(x+cv.width/14-5,y,15,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#000'; ctx.font=`bold ${Math.floor(cv.height*0.04)}px Arial`; ctx.textAlign='center';
      ctx.fillText(i+1, x+cv.width/14-5, y+5);
      ctx.fillStyle=active?'#fff':'#888'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
      ctx.fillText(steps[i], x+cv.width/14-5, y+32); ctx.textAlign='left';
      if(i>0){ ctx.strokeStyle=active?'#00d4ff':'#445';
        ctx.beginPath(); ctx.moveTo(x+cv.width/7,y); ctx.lineTo(x+cv.width/7-10+cv.width/14,y); ctx.stroke(); } }
    ctx.fillStyle=step>=6?'#4cd964':'#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`;
    ctx.fillText(step>=6?'✅证书流程完成，建立安全通信':'进行中: '+steps[step], 10, cv.height*0.8);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>7) clearInterval(t); }, 900);
}

/* ---------- 项目8 应用场景 ---------- */
export function animTls(cv) {
  const ctx=cv.getContext('2d'); const phases=['握手阶段','密钥交换阶段','数据传输阶段'];
  let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#ffc107'; ctx.font=`bold ${Math.floor(cv.height*0.05)}px Arial`;
    ctx.fillText('SSL/TLS '+phases[Math.min(phase,2)], 10, 18);
    const items=[['客户端发送算法列表','服务器返回数字证书','客户端验证后用公钥加密随机数'],['服务器用私钥解密随机数','双方获得共同对称密钥','完成密钥秘密交换'],['对称密钥加密传输','消息认证码确保未篡改','保障机密性+完整性']][Math.min(phase,2)];
    ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    items.forEach((it,i)=>{ const y=cv.height*0.15+i*cv.height*0.15;
      ctx.fillStyle='rgba(0,212,255,0.1)'; ctx.strokeStyle='#00d4ff';
      ctx.fillRect(10,y,cv.width-20,cv.height*0.12); ctx.strokeRect(10,y,cv.width-20,cv.height*0.12);
      ctx.fillStyle='#fff'; ctx.fillText('✓ '+it, 20, y+cv.height*0.08); });
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
    ctx.fillText('三阶段协同，实现传输机密性与完整性', 10, cv.height-10);
  }
  draw(); const t=_si(()=>{ phase++; draw(); if(phase>3) clearInterval(t); }, 1600);
}

export function animAuth(cv) {
  const ctx=cv.getContext('2d'); let layer=0;
  const layers=['用户名+密码(知识因素)','+手机OTP/令牌(持有因素)','+指纹/面部(生物识别因素)'];
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    for(let i=0;i<3;i++){ const y=cv.height*0.15+i*cv.height*0.18;
      const active=i<=layer;
      ctx.fillStyle=active?['rgba(0,212,255,0.2)','rgba(255,193,7,0.2)','rgba(76,217,100,0.2)'][i]:'rgba(255,255,255,0.04)';
      ctx.strokeStyle=active?['#00d4ff','#ffc107','#4cd964'][i]:'#445';
      ctx.fillRect(10,y,cv.width-20,cv.height*0.13); ctx.strokeRect(10,y,cv.width-20,cv.height*0.13);
      ctx.fillStyle=active?'#fff':'#666'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
      ctx.fillText(layers[i], 20, y+cv.height*0.085); }
    const strength=(layer+1)/3;
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`; ctx.fillText('安全强度', 10, cv.height*0.85);
    ctx.fillStyle='rgba(255,255,255,0.1)'; ctx.fillRect(80,cv.height*0.82,cv.width-100,10);
    ctx.fillStyle='#4cd964'; ctx.fillRect(80,cv.height*0.82,(cv.width-100)*strength,10);
  }
  draw(); const t=_si(()=>{ layer++; draw(); if(layer>3) clearInterval(t); }, 1300);
}

export function animKeyLifecycle(cv) {
  const ctx=cv.getContext('2d'); const steps=['生成','分发','存储','轮换','销毁'];
  let step=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    for(let i=0;i<5;i++){ const x=10+i*(cv.width/5-10), y=cv.height*0.35;
      const active=i<=step; ctx.fillStyle=active?'#f107a3':'rgba(255,255,255,0.1)';
      ctx.beginPath(); ctx.arc(x+cv.width/10-5,y,15,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#000'; ctx.font=`bold ${Math.floor(cv.height*0.04)}px Arial`; ctx.textAlign='center';
      ctx.fillText(steps[i], x+cv.width/10-5, y+5); ctx.textAlign='left';
      if(i>0){ ctx.strokeStyle=active?'#f107a3':'#445';
        ctx.beginPath(); ctx.moveTo(x+cv.width/5-10,y); ctx.lineTo(x+cv.width/5,y); ctx.stroke(); } }
    ctx.fillStyle='#fff'; ctx.font=`${Math.floor(cv.height*0.04)}px Arial`;
    const desc=['强随机数、确定算法参数','加密通道、仅授权接收','HSM加密、严格访问控制','定期轮换、48小时内更新','零填充、覆盖介质、记录审计'];
    ctx.fillText(desc[Math.min(step,4)], 10, cv.height*0.65);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
    ctx.fillText('全生命周期管理，保障密钥始终安全', 10, cv.height*0.85);
  }
  draw(); const t=_si(()=>{ step++; draw(); if(step>5) clearInterval(t); }, 1100);
}

export function animChallenge(cv) {
  const ctx=cv.getContext('2d'); let phase=0;
  function draw(){
    ctx.clearRect(0,0,cv.width,cv.height);
    ctx.fillStyle='#00d4ff'; ctx.font=`bold ${Math.floor(cv.height*0.045)}px Arial`; ctx.fillText('客户端', 10, 25);
    ctx.fillStyle='#f107a3'; ctx.fillText('签名验签服务器', cv.width*0.6, 25);
    const flows=['请求挑战值','返回挑战值','计算响应值并发送','验证签名','返回验签结果','登录成功'];
    ctx.fillStyle=phase<2?'#888':(phase===5?'#4cd964':'#fff'); ctx.font=`${Math.floor(cv.height*0.045)}px Arial`;
    ctx.fillText(flows[Math.min(phase,5)], 10, 70);
    ctx.strokeStyle='rgba(255,255,255,0.4)'; ctx.setLineDash([4,4]);
    ctx.beginPath(); ctx.moveTo(cv.width*0.25,cv.height*0.35); ctx.lineTo(cv.width*0.55,cv.height*0.35); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#888'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
    ctx.fillText('基于挑战/响应机制，可用SM2协同签名', 10, cv.height*0.65);
    ctx.fillStyle='#ffc107'; ctx.font=`${Math.floor(cv.height*0.035)}px Arial`;
    ctx.fillText('客户端用私钥生成签名，服务端验签确认身份', 10, cv.height*0.78);
  }
  draw(); const t=_si(()=>{ phase++; draw(); if(phase>6) clearInterval(t); }, 800);
}

/* 动画函数映射表 */
export const ANIM_MAP = {
  caesar: animCaesar, rail: animRail, checkerboard: animCheckerboard, frequency: animFrequency,
  xor: animXor, lfsr: animLfsr, stream: animStream, xorreverse: animXorReverse,
  block: animBlock, feistel: animFeistel, aesmatrix: animAesMatrix, modes: animModes,
  keydist: animKeydist, pubkey: animPubkey, rsakey: animRsaKey, ecc: animEcc,
  hashmap: animHashmap, avalanche: animAvalanche, md5pad: animMd5Pad, blockchain: animBlockchain,
  machash: animMacHash, macflow: animMacFlow, hmac: animHmac, replay: animReplay,
  sign: animSign, hashfingerprint: animHashFingerprint, x509: animX509, certflow: animCertFlow,
  tls: animTls, auth: animAuth, keylifecycle: animKeyLifecycle, challenge: animChallenge
};
