/* =========================================================
   VISUALISASI SINYAL (canvas di bawah hero)
   Gerakkan kursor: kiri-kanan = frekuensi, atas-bawah = amplitudo
   ========================================================= */
(function(){
  const cv = document.querySelector('#sig'), cx = cv.getContext('2d');
  let W, H, mx = .5, my = .5, t = 0;
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;

  function size(){
    const r = devicePixelRatio || 1;
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * r; cv.height = H * r;
    cx.setTransform(r, 0, 0, r, 0, 0);
  }
  addEventListener('resize', size); size();

  cv.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width;
    my = 1 - (e.clientY - r.top) / r.height;
  });

  const css = v => getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  function mix(a, b, k){
    const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
    const A = p(a), B = p(b);
    return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * k)).join(',')})`;
  }

  function frame(){
    cx.clearRect(0, 0, W, H);
    const sig = css('--sig'), heat = css('--heat'), line = css('--line');

    // grid
    cx.strokeStyle = line; cx.lineWidth = 1;
    for (let x = 0; x < W; x += 40){ cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x, H); cx.stroke(); }
    for (let y = 0; y < H; y += 40){ cx.beginPath(); cx.moveTo(0, y); cx.lineTo(W, y); cx.stroke(); }

    // gelombang
    const amp = H * (.12 + .3 * my), f = .006 + .02 * mx;
    let px = 0, py = H / 2;
    for (let x = 0; x <= W; x += 3){
      const e = Math.exp(-Math.pow((x / W - mx) * 2.2, 2));
      const y = H / 2 + Math.sin(x * f + t) * amp * (.35 + .65 * e) + Math.sin(x * f * 2.7 - t * 1.3) * amp * .25 * e;
      const k = Math.min(1, Math.abs(y - H / 2) / (H * .36));
      cx.strokeStyle = mix(sig, heat, k); cx.lineWidth = 2.2;
      cx.beginPath(); cx.moveTo(px, py); cx.lineTo(x, y); cx.stroke();
      px = x; py = y;
    }
    if (!reduced){ t += .035; requestAnimationFrame(frame); }
  }
  frame();
  if (reduced) cv.addEventListener('pointermove', frame);
})();
