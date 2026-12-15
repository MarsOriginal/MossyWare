// An uneven, porous edge of light. The dense grain is drawn once. Only the
// scattered highlights and small pools of light need to change between frames.
(() => {
  const field = document.querySelector('.light-field');
  const base = document.getElementById('grains');
  const live = document.getElementById('spores');
  const button = document.querySelector('.pause');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const ctx = base.getContext('2d');
  const glow = live.getContext('2d');
  if (!ctx || !glow) return;

  // A fixed seed keeps the folds and their points registered across resizes.
  let seed = 18529;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const noise = Float32Array.from({ length: 65536 }, () => random() - 0.5);
  function fieldNoise(x, y) {
    const i = Math.floor(x), j = Math.floor(y);
    const k = (i + 256 * j) & 65535;
    x -= i;
    y -= j;
    x *= x * (3 - 2 * x);
    y *= y * (3 - 2 * y);
    const a = noise[k] * (1 - x) + noise[(k + 1) & 65535] * x;
    const b = noise[(k + 256) & 65535] * (1 - x) + noise[(k + 257) & 65535] * x;
    return a + (b - a) * y;
  }

  const width = 1000, height = 820;
  const scale = innerWidth < 640 ? 1 : 1.6;
  base.width = width * scale;
  base.height = height * scale;
  ctx.scale(scale, scale);
  live.width = width;
  live.height = height;
  const lights = [];
  const colours = ['#428e56', '#6dbd79', '#4beb75', '#7bfa9d', '#acffad'];
  const tau = Math.PI * 2;
  const count = scale === 1 ? 129000 : 235000;
  function scatter(start, end) {
    for (let i = start; i < end; i++) {
      const a = random() * tau;
      const z = (random() + random() + random() - 1.5) * 2;
      const grain = random() ** 3;
      // Several folds share a contour but diverge and break up at their edges.
      const u = Math.cos(a), v = Math.sin(a);
      const roll = 0.1 * Math.sin(3*a + 0.9 + z*0.9) + 0.065 * Math.sin(5*a - 0.6*z)
        + 0.03 * Math.sin(8*a + z) + 0.025 * Math.cos(12*a - z*1.4);
      const r = 1 + roll + (0.16 + 0.075*Math.sin(2*a - 1))*z + (random() - 0.5)*grain*0.6;
      const dx = 338 * u * r;
      const dy = 217 * v * r + z * 23 * Math.cos(a*3);
      let x = 510 + dx*0.895 + dy*0.446;
      let y = 405 - dx*0.446 + dy*0.895;
      x += 42*fieldNoise(6+x/111, y/111) + 14*fieldNoise(x/49, y/49);
      y += 48*fieldNoise(x/125, y/125) + 12*fieldNoise(x/44, y/44);
      const f = fieldNoise(x/129, y/129) + 0.6*fieldNoise(x/52, y/52)
        + 0.38*fieldNoise(x/21,y/21) + 0.28*fieldNoise(x/9,y/9);
      const rim = 0.5 + 0.5*Math.cos(2*a - 0.58);
      const strength = Math.max(0.025, 0.46 + f + 0.24*Math.sin(a*3)) * (0.45 + rim*0.75);
      const radius = 0.32 + random()**3 * 1.15;
      const light = Math.min(1, random()**2 * strength * (1.12 - grain*0.6));
      if (light < 0.015) continue;
      ctx.fillStyle = colours[Math.min(4, Math.floor((light*0.6 + random()*0.4)*5))];
      ctx.globalAlpha = light;
      ctx.fillRect(x, y, radius, radius);
      if (random() < 0.024) {
        lights.push({ x, y, a, light, speed: 0.55 + random()*1.3, phase: random()*tau,
          size: random()**5, float: grain > 0.65 });
      }
    }
  }

  function brush(stops) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 96;
    const p = canvas.getContext('2d');
    const gradient = p.createRadialGradient(48, 48, 0, 48, 48, 48);
    for (const [offset, color] of stops) gradient.addColorStop(offset, color);
    p.fillStyle = gradient;
    p.fillRect(0, 0, 96, 96);
    return canvas;
  }
  const haze = brush([[0,'#32cb5c'],[0.4,'#17964c80'],[1,'#07613c00']]);
  const speck = brush([[0,'#f8ffdc'],[0.1,'#a6ffab'],[0.22,'#65fc86aa'],[0.45,'#43eb611d'],[1,'#3efa5300']]);

  function bloom() {
    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.filter = 'blur(7px)';
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(base,0,0,width,height);
    ctx.globalAlpha = 0.65;
    ctx.filter = 'blur(34px)';
    ctx.drawImage(base,0,0,width,height);
    ctx.restore();
  }

  let target = null, px = -500, py = -500, energy = 0;
  let visible = false, ready = false, request = 0, elapsed = 0, last = 0;
  function paint(t) {
    glow.clearRect(0,0,width,height);
    glow.globalCompositeOperation = 'lighter';
    energy += ((target ? 1 : 0) - energy) * 0.085;
    if (target) {
      px += (target.x - px)*0.18;
      py += (target.y - py)*0.18;
    }
    const breath = 0.5 + 0.5 * Math.sin(t*1.04 + 0.4*Math.cos(t*1.42));
    base.style.opacity = (0.69 + 0.27*breath).toFixed(3);
    for (const p of lights) {
      const pulse = Math.max(0, Math.sin(t*p.speed + p.phase + 0.48*Math.sin(t*1.2 + p.a)));
      const cluster = 0.58 + 0.42*Math.sin(1.45*t + 5*p.a + Math.sin(t*0.6 + 3*p.a));
      const dist = (p.x-px)**2 + (p.y-py)**2;
      const near = dist < 18000 ? (1-dist/18000)**2 * energy : 0;
      const alpha = (p.light*0.8+0.2) * ((0.36+cluster)*pulse**3 + near);
      if (alpha < 0.04) continue;
      const size = 3.4 + p.size*10 + near*4;
      const x = p.float ? p.x + 7*Math.sin(t*0.47+p.phase) : p.x;
      const y = p.float ? p.y - 13*Math.cos(t*0.35+p.phase) : p.y;
      if (p.size > 0.9) {
        glow.globalAlpha = Math.min(0.24,alpha*0.22);
        glow.drawImage(haze,x-54,y-54,108,108);
      }
      glow.globalAlpha = Math.min(1,alpha);
      glow.drawImage(speck,x-size/2,y-size/2,size,size);
    }
  }

  function frame(now) {
    request = requestAnimationFrame(frame);
    if (now-last < 1000/30 - 1) return;
    elapsed += Math.min((now-last)/1000,0.08);
    last = now;
    paint(elapsed);
  }
  function sync() {
    cancelAnimationFrame(request);
    button.hidden = still.matches || !ready;
    if (ready && !still.matches && !root.hasAttribute('data-paused') && visible && !document.hidden) {
      last = performance.now();
      request = requestAnimationFrame(frame);
    }
  }
  button.addEventListener('click', () => {
    const paused = root.toggleAttribute('data-paused');
    button.title = paused ? button.dataset.play : button.dataset.pause;
    button.setAttribute('aria-label', button.title);
    sync();
  });
  field.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || still.matches) return;
    const rect = live.getBoundingClientRect();
    target = { x:(e.clientX-rect.left)*width/rect.width, y:(e.clientY-rect.top)*height/rect.height };
    if (energy < 0.01) { px=target.x; py=target.y; }
  }, { passive:true });
  field.addEventListener('pointerleave', () => { target = null; });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(field);
  document.addEventListener('visibilitychange',sync);
  still.addEventListener('change',sync);

  // Build the static texture in slices during the headline entrance.
  let drawn = 0;
  function draw() {
    const deadline = performance.now() + 7;
    do {
      const end = Math.min(count, drawn + 2400);
      scatter(drawn, end);
      drawn = end;
    } while (drawn < count && performance.now() < deadline);
    if (drawn < count) return requestAnimationFrame(draw);
    bloom();
    ready = true;
    paint(elapsed);
    sync();
  }
  draw();
})();
