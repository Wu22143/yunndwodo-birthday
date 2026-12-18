(() => {
  const C = window.BIRTHDAY_CONFIG;
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Fill in shared text ---------- */
  $$("[data-name]").forEach((el) => (el.textContent = C.name));
  $$("[data-nick]").forEach((el) => (el.textContent = C.nickname));

  const [by, bm, bd] = C.birthday.split("-").map(Number);
  // 固定用台灣時間（UTC+8）解鎖，不管在哪個時區打開都同一刻解鎖
  const birthday = new Date(`${C.birthday}T${C.unlockTime || "00:00"}:00+08:00`);

  /* ---------- Particle canvas (snow / confetti / hearts) ---------- */
  const cv = $("#fx");
  const ctx = cv.getContext("2d");
  let W, H, DPR;
  const resize = () => {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.width = innerWidth * DPR;
    H = cv.height = innerHeight * DPR;
  };
  resize();
  addEventListener("resize", resize);

  const parts = [];
  let snowOn = true;
  const COLORS = ["#ff8fb8", "#e85d93", "#b9a2ff", "#ffcf6e", "#9146ff", "#ffffff", "#8fd3ff"];
  const rand = (a, b) => a + Math.random() * (b - a);

  function addSnow() {
    parts.push({ type: "snow", x: rand(0, W), y: -10, r: rand(1.2, 3.2) * DPR, vx: rand(-0.3, 0.3) * DPR, vy: rand(0.5, 1.4) * DPR, life: Infinity });
  }
  function burst(x = W / 2, y = H / 2, n = 120) {
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), s = rand(4, 13) * DPR;
      parts.push({
        type: Math.random() < 0.2 ? "heart" : "confetti",
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 4 * DPR,
        w: rand(6, 11) * DPR, h: rand(3, 6) * DPR, rot: rand(0, 6), vr: rand(-0.3, 0.3),
        c: COLORS[(Math.random() * COLORS.length) | 0], life: rand(90, 160),
      });
    }
  }
  function rain(n = 160) {
    for (let i = 0; i < n; i++) {
      parts.push({
        type: Math.random() < 0.25 ? "heart" : "confetti",
        x: rand(0, W), y: rand(-H, 0), vx: rand(-1, 1) * DPR, vy: rand(2, 5) * DPR,
        w: rand(6, 11) * DPR, h: rand(3, 6) * DPR, rot: rand(0, 6), vr: rand(-0.2, 0.2),
        c: COLORS[(Math.random() * COLORS.length) | 0], life: 400, noGrav: true,
      });
    }
  }
  function drawHeart(x, y, s, c) {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.3);
    ctx.bezierCurveTo(x, y, x - s / 2, y, x - s / 2, y + s * 0.3);
    ctx.bezierCurveTo(x - s / 2, y + s * 0.6, x, y + s * 0.8, x, y + s);
    ctx.bezierCurveTo(x, y + s * 0.8, x + s / 2, y + s * 0.6, x + s / 2, y + s * 0.3);
    ctx.bezierCurveTo(x + s / 2, y, x, y, x, y + s * 0.3);
    ctx.fill();
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    if (snowOn && Math.random() < (innerWidth < 700 ? 0.07 : 0.12)) addSnow();
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      if (p.type === "snow") {
        p.x += p.vx + Math.sin(p.y / (40 * DPR)) * 0.3 * DPR;
        p.y += p.vy;
        ctx.fillStyle = "rgba(255,255,255,.8)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        if (p.y > H + 10) parts.splice(i, 1);
        continue;
      }
      if (!p.noGrav) { p.vy += 0.25 * DPR; p.vx *= 0.98; }
      p.x += p.vx; p.y += p.vy; p.rot += p.vr; p.life--;
      ctx.globalAlpha = Math.min(1, p.life / 40);
      if (p.type === "heart") drawHeart(p.x, p.y, p.w * 1.6, p.c);
      else {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      }
      ctx.globalAlpha = 1;
      if (p.life <= 0 || p.y > H + 40) parts.splice(i, 1);
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  /* ---------- Flow: countdown → opening → main ---------- */
  const preview = new URLSearchParams(location.search).has("preview");
  const locked = C.lockUntilBirthday && !preview && Date.now() < birthday.getTime();

  if (locked) startCountdown();
  else $("#intro").hidden = false;

  function startCountdown() {
    $("#lock").hidden = false;
    const pad = (n) => String(n).padStart(2, "0");
    const update = () => {
      let ms = birthday.getTime() - Date.now();
      if (ms <= 0) { location.reload(); return; }
      const s = Math.floor(ms / 1000);
      $("#cd-d").textContent = Math.floor(s / 86400);
      $("#cd-h").textContent = pad(Math.floor((s % 86400) / 3600));
      $("#cd-m").textContent = pad(Math.floor((s % 3600) / 60));
      $("#cd-s").textContent = pad(s % 60);
    };
    update();
    setInterval(update, 1000);
  }

  const bgm = $("#bgm");
  if (C.music) { bgm.src = C.music; $("#musicBtn").hidden = false; }
  const box = !C.music && C.musicBox ? createMusicBox() : null;
  if (box) $("#musicBtn").hidden = false;

  $("#openBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    if (C.music) bgm.play().catch(() => {});
    if (box) box.start();
    btn.disabled = true;
    // 雲朵化成霧氣慢慢散開，後面的生日畫面跟著露出來
    const intro = $("#intro");
    intro.classList.add("dissolving");
    $("#main").hidden = false;
    $("#fab").hidden = false;
    scrollTo(0, 0);
    dissolveCloud(btn, r);
    setTimeout(() => burst(cx * DPR, cy * DPR, 160), 1000);
    setTimeout(() => rain(200), 1600);
    setTimeout(() => { intro.hidden = true; intro.classList.remove("dissolving"); }, 3800);
    observeBlocks();
  });

  function dissolveCloud(btn, r) {
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    // 禮物和文字先淡出；雲本身慢慢膨脹、變模糊、變透明
    btn.querySelectorAll(".gift, .big-cloud-text").forEach((el) =>
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" })
    );
    btn.animate(
      [
        { transform: "scale(1)", filter: "blur(0px)", opacity: 1 },
        { transform: "scale(1.35)", filter: "blur(6px)", opacity: 0.8, offset: 0.35 },
        { transform: "scale(1.9)", filter: "blur(18px)", opacity: 0 },
      ],
      { duration: 2200, easing: "ease-out", fill: "forwards" }
    );
    // 同時從雲裡飄出一縷一縷柔軟的霧，往四周散開、淡掉
    const layer = document.createElement("div");
    layer.className = "cloud-scatter";
    document.body.appendChild(layer);
    const small = innerWidth < 700;
    const N = small ? 24 : 36;
    const far = Math.hypot(innerWidth, innerHeight) * 0.55;
    for (let i = 0; i < N; i++) {
      const m = document.createElement("span");
      m.className = "mist";
      const size = rand(140, 280) * (small ? 0.75 : 1);
      m.style.width = m.style.height = size + "px";
      layer.appendChild(m);
      const a = rand(0, Math.PI * 2);
      const k = Math.sqrt(Math.random());
      const x0 = cx + Math.cos(a) * r.width * 0.42 * k;
      const y0 = cy + Math.sin(a) * r.height * 0.42 * k;
      const d = far * rand(0.45, 0.9);
      const x1 = x0 + Math.cos(a) * d, y1 = y0 + Math.sin(a) * d * 0.8 - rand(0, 40);
      m.animate(
        [
          { transform: `translate(${x0}px, ${y0}px) translate(-50%, -50%) scale(.6)`, opacity: 0 },
          { transform: `translate(${x0}px, ${y0}px) translate(-50%, -50%) scale(.9)`, opacity: 0.9, offset: 0.12 },
          { transform: `translate(${x1}px, ${y1}px) translate(-50%, -50%) scale(2.4)`, opacity: 0 },
        ],
        { duration: rand(2600, 3600), delay: rand(0, 250), easing: "cubic-bezier(.2,.6,.3,1)", fill: "both" }
      );
    }
    setTimeout(() => layer.remove(), 4200);
  }

  /* ---------- Hero ---------- */
  $("#heroDate").textContent = `${by}.${String(bm).padStart(2, "0")}.${String(bd).padStart(2, "0")} ☁️ BIRTHDAY`;
  $("#heroTitle").textContent = C.heroTitle;
  $("#heroSub").textContent = C.heroSubtitle;
  if (C.heroImage) {
    $("#heroArt").hidden = false;
    $("#heroImg").src = C.heroImage;
    $("#heroImg").alt = C.name;
  }

  /* ---------- Cake ---------- */
  const candlesEl = $("#candles");
  function buildCandles() {
    candlesEl.innerHTML = "";
    for (let i = 0; i < C.candles; i++) {
      const c = document.createElement("div");
      c.className = "candle";
      c.innerHTML = '<span class="flame"></span>';
      c.addEventListener("click", () => blowOut(c));
      candlesEl.appendChild(c);
    }
  }
  function blowOut(c) {
    if (c.classList.contains("out")) return;
    c.classList.add("out");
    if (!candlesEl.querySelector(".candle:not(.out)")) allOut();
  }
  function allOut() {
    stopMic();
    $("#wishMsg").hidden = false;
    $("#relightBtn").hidden = false;
    const r = candlesEl.getBoundingClientRect();
    burst((r.left + r.width / 2) * DPR, r.top * DPR, 200);
    setTimeout(() => rain(150), 300);
  }
  $("#relightBtn").addEventListener("click", () => {
    buildCandles();
    $("#wishMsg").hidden = true;
    $("#relightBtn").hidden = true;
  });
  buildCandles();

  // Microphone blowing: blow out one candle for every short stretch of loud volume
  let micStream, micRAF;
  $("#micBtn").addEventListener("click", async () => {
    if (micStream) { stopMic(); return; }
    try {
      // 關掉降噪/回音消除：不然吹氣聲會被當成雜音濾掉
      micStream = await navigator.mediaDevices.getUserMedia({
        audio: { noiseSuppression: false, echoCancellation: false, autoGainControl: false },
      });
    } catch {
      alert("沒辦法使用麥克風，直接點蠟燭也可以吹熄喔 🕯️");
      return;
    }
    const btn = $("#micBtn");
    btn.classList.add("listening");
    btn.textContent = "🎤 對著麥克風吹氣…";
    const ac = new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === "suspended") ac.resume();
    const an = ac.createAnalyser();
    an.fftSize = 1024;
    ac.createMediaStreamSource(micStream).connect(an);
    const buf = new Float32Array(an.fftSize);
    // 前 0.5 秒先量環境音，門檻 = 環境音的幾倍，安靜的房間輕輕吹就會熄
    let frames = 0, noise = 0, loud = 0, lean = 0;
    const loop = () => {
      an.getFloatTimeDomainData(buf);
      let sum = 0;
      for (const v of buf) sum += v * v;
      const rms = Math.sqrt(sum / buf.length);
      frames++;
      if (frames <= 30) {
        noise += rms / 30;
        micRAF = requestAnimationFrame(loop);
        return;
      }
      const threshold = Math.max(noise * 3, 0.02);
      // 火焰跟著吹氣往旁邊倒：吹得越大力倒得越斜（0 ~ 1），放開就慢慢站回來
      const target = Math.min(1, Math.max(0, (rms - noise * 1.5) / (threshold - noise * 1.5)));
      lean += (target - lean) * (target > lean ? 0.5 : 0.15);
      candlesEl.style.setProperty("--lean", lean.toFixed(3));
      loud = rms > threshold ? loud + 1 : Math.max(0, loud - 1);
      if (loud >= 4) {
        const lit = candlesEl.querySelector(".candle:not(.out)");
        if (lit) blowOut(lit);
        loud = 0;
      }
      micRAF = requestAnimationFrame(loop);
    };
    loop();
    micStream._ac = ac;
  });
  function stopMic() {
    if (!micStream) return;
    cancelAnimationFrame(micRAF);
    candlesEl.style.removeProperty("--lean");
    micStream.getTracks().forEach((t) => t.stop());
    micStream._ac && micStream._ac.close();
    micStream = null;
    const btn = $("#micBtn");
    btn.classList.remove("listening");
    btn.textContent = "🎤 用麥克風吹";
  }

  /* ---------- Timeline ---------- */
  $("#timelineList").innerHTML = C.timeline
    .map((t) => `<li><span class="t-node" aria-hidden="true"></span><div class="t-card"><div class="t-date">${esc(t.date)}</div><div class="t-title">${esc(t.title)}</div><div class="t-text">${esc(t.text)}</div></div></li>`)
    .join("");

  /* ---------- Blessing with 奶凍捲 ---------- */
  const B = C.blessing;
  if (B && B.photo) {
    $("#blessing").hidden = false;
    $("#blessingTitle").textContent = B.title;
    $("#blessingImg").src = B.photo;
    $("#blessingImg").alt = B.photoCaption || "";
    $("#blessingCaption").textContent = B.photoCaption || "";
    $("#blessingMsg").textContent = B.message || "";
    $("#blessingMsg").hidden = !B.message;
  }

  /* ---------- Gallery ---------- */
  if (C.gallery && C.gallery.length) {
    $("#gallery").hidden = false;
    if (C.galleryTitle) $("#galleryTitle").textContent = C.galleryTitle;
    $("#galleryGrid").innerHTML = C.gallery
      .map((g, i) => `<figure data-i="${i}"><img src="${esc(g.src)}" alt="${esc(g.caption || "")}" loading="lazy" /><figcaption>${esc(g.caption || "")}${g.author ? " · " + esc(g.author) : ""}</figcaption></figure>`)
      .join("");
    const lb = $("#lightbox");
    $("#galleryGrid").addEventListener("click", (e) => {
      const f = e.target.closest("figure");
      if (!f) return;
      const g = C.gallery[f.dataset.i];
      lb.querySelector("img").src = g.src;
      lb.querySelector("p").textContent = [g.caption, g.author].filter(Boolean).join(" · ");
      lb.hidden = false;
    });
    lb.addEventListener("click", () => (lb.hidden = true));
  }

  /* ---------- Letter ---------- */
  $("#letterTitle").textContent = "💌 " + C.letterTitle;
  $("#paper").innerHTML = `<p style="color:var(--pink-600)">${esc(C.letter[0] || "")}</p><p>${esc((C.letter[1] || "").slice(0, 40))}…</p>`;
  const env = $("#envelope");
  const openEnv = () => {
    if (env.classList.contains("open")) return;
    env.classList.add("open");
    $("#envHint").hidden = true;
    setTimeout(() => {
      const full = document.createElement("div");
      full.className = "letter-full";
      const paras = [...C.letter, `By ${C.fromName}`];
      full.innerHTML = paras.map((p, i) => `<p${i === paras.length - 1 ? ' class="sign"' : ""}></p>`).join("") +
        '<small class="skip-hint">點信紙可以直接看完</small>';
      env.after(full);
      full.scrollIntoView({ behavior: "smooth", block: "start" });
      typeLetter(full, paras);
    }, 1300);
  };

  // 打字效果：一個字一個字寫出來。還沒打到的字先用透明文字佔位，信紙高度不會一直跳
  function typeLetter(full, paras) {
    const ps = [...full.querySelectorAll("p")];
    const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter("zh", { granularity: "grapheme" }) : null;
    const chars = paras.map((t) => (seg ? [...seg.segment(t)].map((x) => x.segment) : Array.from(t)));
    ps.forEach((p, i) => (p.innerHTML = `<span class="typed"></span><span class="rest">${esc(paras[i])}</span>`));
    let pi = 0, ci = 0, timer, done = false;
    const finish = () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      ps.forEach((p, i) => (p.innerHTML = `<span class="typed">${esc(paras[i])}</span>`));
      full.classList.add("typed-all");
      rain(120);
    };
    const step = () => {
      if (pi >= ps.length) return finish();
      const list = chars[pi];
      ci++;
      const typed = list.slice(0, ci).join("");
      ps.forEach((p) => p.classList.remove("writing"));
      ps[pi].classList.add("writing");
      ps[pi].firstChild.textContent = typed;
      ps[pi].lastChild.textContent = list.slice(ci).join("");
      const ch = list[ci - 1];
      let wait = 70;
      if ("，、".includes(ch)) wait = 260;
      else if ("。！？!?：:…".includes(ch)) wait = 420;
      else if (ch === "\n") wait = 300;
      if (ci >= list.length) { pi++; ci = 0; wait = 650; }
      timer = setTimeout(step, wait);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finish();
    full.addEventListener("click", finish);
    timer = setTimeout(step, 500);
  }
  env.addEventListener("click", openEnv);
  env.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && openEnv());

  /* ---------- Footer ---------- */
  $("#links").innerHTML = C.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("");
  $("#footerText").textContent = C.footerText;

  /* ---------- 最底部的珍珠奶茶：滑到底時奶茶漲上來，珍珠在裡面漂 ---------- */
  const pearls = $("#pearls");
  const nPearls = innerWidth < 700 ? 18 : 34;
  for (let k = 0; k < nPearls; k++) {
    const p = document.createElement("span");
    const size = rand(15, 22);
    p.className = "pearl";
    // 珍珠沉在杯底：大多在下半部，偶爾幾顆浮高一點
    p.style.cssText = `width:${size}px;height:${size}px;left:${rand(1, 98)}%;bottom:${(Math.random() ** 2 * 40 + 2).toFixed(1)}%;` +
      `--d:${rand(2.5, 4.5).toFixed(2)}s;--delay:-${rand(0, 5).toFixed(2)}s;--sx:${rand(-4, 4).toFixed(1)}px`;
    pearls.appendChild(p);
  }
  for (let k = 0; k < (innerWidth < 700 ? 5 : 9); k++) {
    const b = document.createElement("span");
    const size = rand(5, 10);
    b.className = "bubble-up";
    b.style.cssText = `width:${size}px;height:${size}px;left:${rand(3, 96)}%;bottom:${rand(10, 30)}%;` +
      `--d:${rand(3.5, 6).toFixed(2)}s;--delay:-${rand(0, 6).toFixed(2)}s`;
    pearls.appendChild(b);
  }
  const bobaIO = new IntersectionObserver((es) => es.forEach((e) => $("#boba").classList.toggle("fill", e.isIntersecting)), { threshold: 0.4 });
  bobaIO.observe($(".footer"));

  /* ---------- Fade in on scroll ---------- */
  function observeBlocks() {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("show"), io.unobserve(e.target))),
      { threshold: 0.12 }
    );
    $$(".block").forEach((b) => io.observe(b));
  }

  /* ---------- Floating buttons ---------- */
  $("#snowBtn").addEventListener("click", (e) => {
    snowOn = !snowOn;
    e.currentTarget.classList.toggle("off", !snowOn);
  });
  $("#musicBtn").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (box) { btn.classList.toggle("off", !box.toggle()); return; }
    if (bgm.paused) { bgm.play().catch(() => {}); btn.classList.remove("off"); }
    else { bgm.pause(); btn.classList.add("off"); }
  });

  /* ---------- 音樂盒〈生日快樂歌〉：Web Audio 即時合成，不需要音樂檔 ---------- */
  function createMusicBox() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    const BEAT = 0.46; // 一拍幾秒
    const GAP = 3; // 每輪之間停幾秒
    const C3 = [48, 52, 55], G3 = [43, 47, 50, 53], F3 = [41, 45, 48];
    // [旋律音高(MIDI), 拍數, 伴奏和弦]
    const SONG = [
      [67, .75], [67, .25],
      [69, 1, C3], [67, 1], [72, 1],
      [71, 2, G3], [67, .75], [67, .25],
      [69, 1, G3], [67, 1], [74, 1],
      [72, 2, C3], [67, .75], [67, .25],
      [79, 1, C3], [76, 1], [72, 1],
      [71, 1, F3], [69, 1.6], [77, .75], [77, .25],
      [76, 1, C3], [72, 1], [74, 1, G3],
      [72, 3, C3],
    ];

    // 編曲：前奏 → 第一段（音樂盒）→ 第二段（低一個八度、放慢），一輪大約 30 秒
    // 每個音記成 { at: 第幾秒, m: 音高, v: 音量, len: 餘音長度 }
    const EV = [];
    let t = 0;
    const add = (m, v, len, at = t) => EV.push({ at, m, v, len });
    function arpeggio(bars, step) {
      bars.forEach((notes) => notes.forEach((m) => { add(m, 0.1, 1.4); t += step; }));
    }
    function verse(oct, beat, style, vol) {
      for (const [m, beats, chord] of SONG) {
        add(m + oct, vol, 1.8);
        if (chord && style === "block") chord.forEach((c, k) => add(c + 12, 0.06, 2.4, t + k * 0.03));
        t += beats * beat;
      }
    }
    const E = BEAT / 2; // 八分音符
    arpeggio([[60, 64, 67, 72, 67, 64], [55, 59, 62, 65, 62, 59]], E);
    verse(12, BEAT, "block", 0.22);
    t += BEAT;
    verse(0, BEAT * 1.15, "block", 0.26);
    const TOTAL = t + 2.4;
    EV.sort((a, b) => a.at - b.at); // 伴奏的音可能排在下一個旋律音之後，依時間排好

    let ac, master, timer, i = 0, loopStart = 0, on = false;
    const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);

    // 一個音：基音 + 高八度泛音，快起音、慢慢衰減，像音樂盒的鐵片
    function pling(midi, t, vol, len) {
      const g = ac.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len);
      g.connect(master);
      [[1, 1], [2, 0.35], [4.01, 0.08]].forEach(([mul, amp]) => {
        const o = ac.createOscillator();
        const og = ac.createGain();
        o.type = "sine";
        o.frequency.value = hz(midi) * mul;
        og.gain.value = amp;
        o.connect(og).connect(g);
        o.start(t);
        o.stop(t + len + 0.05);
      });
    }

    function schedule() {
      while (loopStart + EV[i].at < ac.currentTime + 0.35) {
        const e = EV[i];
        pling(e.m, loopStart + e.at, e.v, e.len);
        i++;
        if (i === EV.length) { i = 0; loopStart += TOTAL + GAP; }
      }
    }

    return {
      start() {
        if (on) return;
        if (!ac) {
          ac = new AC();
          master = ac.createGain();
          master.gain.value = 0.55;
          master.connect(ac.destination);
          loopStart = ac.currentTime + 0.4;
        }
        ac.resume();
        on = true;
        timer = setInterval(schedule, 100);
        schedule();
      },
      toggle() {
        if (on) { on = false; clearInterval(timer); ac.suspend(); }
        else this.start();
        return on;
      },
    };
  }

  /* ---------- Tap anywhere for little hearts ---------- */
  const HEARTS = ["💗", "💖", "☁️", "✨", "💜"];
  document.addEventListener("pointerdown", (e) => {
    if ($("#main").hidden || e.target.closest("button, a, .candle, .envelope, .polaroid")) return;
    popEmoji(e.clientX, e.clientY, HEARTS[(Math.random() * HEARTS.length) | 0]);
  });
  function popEmoji(x, y, text, dx = 0, delay = 0, cls = "") {
    const h = document.createElement("span");
    h.className = "tap-heart " + cls;
    h.textContent = text;
    h.style.left = x + "px";
    h.style.top = y + "px";
    h.style.setProperty("--dx", dx + "px");
    h.style.animationDelay = delay + "ms";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1200 + delay);
  }

  /* ---------- 摸摸奶凍捲：冒出貓掌和愛心 ---------- */
  const polaroid = $(".polaroid");
  let pets = 0;
  polaroid.addEventListener("pointerdown", (e) => {
    pets++;
    const PAWS = ["🐾", "💗", "🐾", "💖", "🐾"];
    PAWS.forEach((p, i) => popEmoji(e.clientX, e.clientY, p, (i - 2) * 26, i * 60));
    if (pets % 3 === 0) popEmoji(e.clientX, e.clientY - 30, "喵～", 0, 0, "meow");
    polaroid.classList.remove("wiggle");
    void polaroid.offsetWidth;
    polaroid.classList.add("wiggle");
  });
})();

/* 精修層：進度條 + 時間軸隨捲動 */
(() => {
  const bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);

  const tick = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - innerHeight;
    bar.style.setProperty("--p", max > 0 ? Math.min(1, scrollY / max) : 0);

    const tl = document.getElementById("timelineList");
    if (tl && tl.offsetParent) {
      const r = tl.getBoundingClientRect();
      const mark = innerHeight * 0.75;
      tl.style.setProperty("--tl", Math.max(0, Math.min(1, (mark - r.top) / r.height)));
      tl.querySelectorAll("li").forEach((li) => {
        if (li.getBoundingClientRect().top < mark) li.classList.add("lit");
      });
    }
  };
  addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
  addEventListener("resize", tick);
  setInterval(tick, 500); // 開場後主內容才出現，定期補算一次
})();

/* 奧林匹斯背景層 */
(() => {
  const NS = "http://www.w3.org/2000/svg";
  const gold = "#eec46a";

  // 共用的大理石漸層與圖形
  const defs = `
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <linearGradient id="olStone" x1="0" x2="1"><stop offset="0" stop-color="#e6dcfb"/><stop offset=".4" stop-color="#fff"/><stop offset="1" stop-color="#dccff7"/></linearGradient>
    <symbol id="olTemple" viewBox="0 0 220 170">
      <path d="M14 44 110 8 206 44Z" fill="url(#olStone)"/>
      <path d="M38 38 110 15 182 38Z" fill="none" stroke="#c9b6ee" stroke-opacity=".6" stroke-width="1.5"/>
      <circle cx="110" cy="8" r="4" fill="${gold}"/><circle cx="14" cy="44" r="3" fill="${gold}"/><circle cx="206" cy="44" r="3" fill="${gold}"/>
      <rect x="16" y="44" width="188" height="7" fill="url(#olStone)"/>
      <rect x="16" y="51" width="188" height="2.5" fill="${gold}"/>
      <rect x="20" y="53.5" width="180" height="6" fill="url(#olStone)"/>
      ${[30, 58, 86, 120, 148, 176].map((x) => `
        <rect x="${x - 2}" y="59.5" width="18" height="4" rx="1" fill="url(#olStone)"/>
        <rect x="${x}" y="63" width="14" height="54" fill="url(#olStone)"/>
        <path d="M${x + 4.5} 64V116M${x + 9.5} 64V116" stroke="#c9b6ee" stroke-opacity=".55" stroke-width="1.2"/>`).join("")}
      <rect x="14" y="117" width="192" height="6" fill="url(#olStone)"/>
      <rect x="8" y="123" width="204" height="7" fill="url(#olStone)"/>
      <path d="M0 170a22 22 0 0 1 20-34a30 30 0 0 1 50-14a34 34 0 0 1 58 2a28 28 0 0 1 50 4a24 24 0 0 1 42 22a14 14 0 0 1 0 20Z" fill="#fff"/>
    </symbol>
  </defs></svg>`;

  const layer = document.createElement("div");
  layer.className = "olympus";
  layer.setAttribute("aria-hidden", "true");
  layer.innerHTML = defs;
  const sky = document.querySelector(".sky");
  document.body.insertBefore(layer, sky || document.body.firstChild);

  const use = (id, vb) => `<svg viewBox="${vb}"><use href="#${id}"/></svg>`;
  const add = (cls, html, vars) => {
    const el = document.createElement("div");
    el.className = cls;
    el.innerHTML = html;
    el.style.cssText = vars;
    layer.appendChild(el);
    return el;
  };

  const small = innerWidth < 600;

  // 遠近不同的三座神殿：越遠越小、越淡、越慢
  [
    { top: 14, w: 230, o: .55, b: 0, d: 150, delay: -40 },
    { top: 46, w: 150, o: .4, b: .8, d: 210, delay: -150 },
    { top: 72, w: 190, o: .5, b: .3, d: 180, delay: -95 },
  ].slice(0, small ? 2 : 3).forEach((t) => {
    add("ol-temple", use("olTemple", "0 0 220 170"),
      `top:${t.top}%;--w:${t.w}px;--o:${t.o};--b:${t.b}px;--d:${t.d}s;--delay:${t.delay}s`);
  });


})();
