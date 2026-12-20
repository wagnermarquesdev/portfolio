// Fundo animado em pixel art: continua o céu noturno do perfil (img/horizonte.svg).
// Estrelas quadradas piscando em degraus, cintilações em cruz, uma estrela cadente
// de vez em quando e a silhueta de pinheiros no pé da tela.
// Para desligar, apague a linha <script src="fundo.js"> do index.html.
(function () {
  var P = 3; // tamanho de um "pixel" da arte, em pixels da tela
  var STAR_COLORS = ["#edddff", "#e392df", "#ffe2df"];
  var TREE_FAR = "#27184c", TREE_NEAR = "#17122d";
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  var canvas = document.createElement("canvas");
  canvas.className = "ceu";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);
  var ctx = canvas.getContext("2d");
  var base = document.createElement("canvas"); // camada fixa: brilho e floresta
  var bctx = base.getContext("2d");

  var W, H, stars = [], meteor = null, nextMeteor = 0, last = 0, running = true;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function snap(v) { return Math.round(v / P) * P; }

  function pines(g, color, baseY, minH, maxH, gap) {
    // desenha uma fileira de pinheiros em degraus, como no banner do perfil
    g.fillStyle = color;
    var x = -snap(rnd(0, gap));
    while (x < W) {
      var h = snap(rnd(minH, maxH)), half = snap(h * 0.28);
      for (var y = 0; y < h; y += P) {
        var w = Math.max(P, snap((y / h) * half * 2));
        g.fillRect(x + half - w / 2, baseY - h + y, w, P);
      }
      g.fillRect(x, baseY, half * 2, H - baseY);
      x += snap(rnd(gap * 0.5, gap));
    }
  }

  function buildBase() {
    base.width = W; base.height = H;
    bctx.clearRect(0, 0, W, H);
    // brilho rosado no horizonte, bem fraco
    var g = bctx.createLinearGradient(0, H * 0.55, 0, H);
    g.addColorStop(0, "rgba(129,69,206,0)");
    g.addColorStop(0.7, "rgba(129,69,206,0.10)");
    g.addColorStop(1, "rgba(254,155,197,0.10)");
    bctx.fillStyle = g;
    bctx.fillRect(0, H * 0.55, W, H * 0.45);
    // duas fileiras de pinheiros
    bctx.globalAlpha = 0.55;
    pines(bctx, TREE_FAR, H - snap(36), 36, 84, 30);
    bctx.globalAlpha = 0.8;
    pines(bctx, TREE_NEAR, H - snap(12), 24, 60, 24);
    bctx.globalAlpha = 1;
  }

  function buildStars() {
    stars = [];
    var n = Math.round((W * H) / 9000);
    for (var i = 0; i < n; i++) {
      stars.push({
        x: snap(rnd(0, W)), y: snap(rnd(0, H * 0.82)),
        c: STAR_COLORS[Math.random() < 0.75 ? 0 : (Math.random() < 0.5 ? 1 : 2)],
        cross: Math.random() < 0.06,      // cintilação em forma de cruz
        level: (Math.random() * 3) | 0,   // 0 apagada, 1 média, 2 forte
        rate: rnd(0.02, 0.08)             // chance de mudar a cada passo
      });
    }
  }

  function resize() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
    buildBase(); buildStars();
    render();
  }

  function drawStar(s) {
    var a = [0.18, 0.45, 0.8][s.level];
    ctx.globalAlpha = a;
    ctx.fillStyle = s.c;
    if (s.cross && s.level === 2) {
      ctx.fillRect(s.x - P * 2, s.y, P * 5, P);
      ctx.fillRect(s.x, s.y - P * 2, P, P * 5);
    } else {
      ctx.fillRect(s.x, s.y, P, P);
    }
  }

  function drawMeteor() {
    if (!meteor) return;
    for (var k = 0; k < 9; k++) {
      ctx.globalAlpha = 0.85 * (1 - k / 9);
      ctx.fillStyle = k < 2 ? "#fedfff" : "#e392df";
      ctx.fillRect(snap(meteor.x - k * P * 2), snap(meteor.y - k * P), P, P);
    }
    meteor.x += P * 4; meteor.y += P * 2;
    if (meteor.x > W + 60 || meteor.y > H * 0.7) meteor = null;
  }

  function render() {
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < stars.length; i++) drawStar(stars[i]);
    drawMeteor();
    ctx.globalAlpha = 1;
    ctx.drawImage(base, 0, 0);
  }

  function step(t) {
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      if (Math.random() < s.rate) s.level = (s.level + (Math.random() < 0.5 ? 1 : 2)) % 3;
    }
    if (!meteor && t > nextMeteor) {
      if (nextMeteor) meteor = { x: rnd(0, W * 0.6), y: rnd(0, H * 0.25) };
      nextMeteor = t + rnd(18000, 30000);
    }
    render();
  }

  function loop(t) {
    if (!running) return;
    if (t - last > (meteor ? 40 : 160)) { last = t; step(t); }
    requestAnimationFrame(loop);
  }

  addEventListener("resize", resize);
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden && !reduce;
    if (running) requestAnimationFrame(loop);
  });

  resize();
  if (!reduce) requestAnimationFrame(loop);
})();
