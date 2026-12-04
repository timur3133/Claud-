(function () {
  "use strict";

  /* ---------- Reveal on scroll + counters ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      const num = e.target.querySelector("[data-count]");
      if (num) countUp(num);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    io.observe(el);
  });

  function countUp(el) {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "", start = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - start) / 1600), v = Math.round(target * (1 - Math.pow(1 - p, 3)));
      el.textContent = v + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    })(start);
  }

  document.getElementById("year").textContent = new Date().getFullYear();

  /* ---------- Lead form -> mailto ---------- */
  document.getElementById("lead-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const t = window.i18n.t;
    const body = `${t("Имя")}: ${f.get("name")}\n${t("Контакт")}: ${f.get("contact")}\n${t("Город")}: ${f.get("city")}\n${t("Объём")}: ${f.get("volume")}\n\n${f.get("msg")}`;
    location.href = "mailto:info@example.com?subject=" + encodeURIComponent(t("Заявка на опт")) + "&body=" + encodeURIComponent(body);
  });

  /* ---------- Globe ---------- */
  const canvas = document.getElementById("globe-canvas");
  const tip = document.getElementById("globe-tip");
  const ctx = canvas.getContext("2d");
  const d3 = window.d3;

  const SEOUL = { name: "Сеул", c: [126.978, 37.566] };
  const CITIES = [
    { name: "Москва", c: [37.618, 55.751] },
    { name: "Алматы", c: [76.886, 43.238] },
    { name: "Ташкент", c: [69.24, 41.311] },
    { name: "Дубай", c: [55.27, 25.204] },
    { name: "Стамбул", c: [28.978, 41.008] },
    { name: "Берлин", c: [13.405, 52.52] },
    { name: "Нью-Йорк", c: [-74.006, 40.713] },
    { name: "Лос-Анджелес", c: [-118.244, 34.052] },
    { name: "Сан-Паулу", c: [-46.633, -23.55] },
    { name: "Сидней", c: [151.209, -33.868] },
    { name: "Бангкок", c: [100.502, 13.756] },
    { name: "Владивосток", c: [131.886, 43.115] },
    { name: "Лагос", c: [3.379, 6.524] },
  ];
  CITIES.forEach((city, i) => {
    city.interp = d3.geoInterpolate(SEOUL.c, city.c);
    city.offset = i * 0.37;
  });

  const tr = (s) => window.i18n.t(s);
  const routesEl = document.getElementById("routes");
  CITIES.forEach((city) => {
    const li = document.createElement("li");
    li.textContent = tr(city.name);
    li.addEventListener("click", () => focusOn(city, li));
    routesEl.appendChild(li);
    city.li = li;
  });
  document.addEventListener("langchange", () => {
    CITIES.forEach((city) => { city.li.textContent = tr(city.name); });
    tip.style.opacity = 0;
  });

  const world = window.WORLD;
  const land = topojson.feature(world, world.objects.land);
  const borders = topojson.mesh(world, world.objects.countries, (a, b) => a !== b);
  const graticule = d3.geoGraticule10();

  const projection = d3.geoOrthographic().clipAngle(90).precision(0.4);
  const path = d3.geoPath(projection, ctx);

  let rotation = [-SEOUL.c[0] + 30, -SEOUL.c[1] + 10, 0];
  let velocity = [0.12, 0];
  let zoom = 1, size = 0, dpr = 1;
  let hovered = null;
  let dragging = false, last = null, lastMoveT = 0, target = null, highlighted = null;

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    size = r.width;
    canvas.width = r.width * dpr;
    canvas.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  const visible = (c) => d3.geoDistance(c, [-rotation[0], -rotation[1]]) < Math.PI / 2 - 0.02;

  function draw(time) {
    const t = time / 1000;
    const R = (size / 2) * 0.86 * zoom;
    projection.translate([size / 2, size / 2]).scale(R).rotate(rotation);
    ctx.clearRect(0, 0, size, size);

    // atmosphere glow
    const glow = ctx.createRadialGradient(size / 2, size / 2, R * 0.9, size / 2, size / 2, R * 1.18);
    glow.addColorStop(0, "rgba(232,185,58,0.35)");
    glow.addColorStop(1, "rgba(232,185,58,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(size / 2, size / 2, R * 1.18, 0, Math.PI * 2); ctx.fill();

    // ocean
    const ocean = ctx.createRadialGradient(size / 2 - R * 0.35, size / 2 - R * 0.4, R * 0.1, size / 2, size / 2, R);
    ocean.addColorStop(0, "#2b2516");
    ocean.addColorStop(1, "#0f0d08");
    ctx.beginPath(); path({ type: "Sphere" }); ctx.fillStyle = ocean; ctx.fill();

    // graticule
    ctx.beginPath(); path(graticule); ctx.strokeStyle = "rgba(232,185,58,0.10)"; ctx.lineWidth = 0.6; ctx.stroke();

    // land
    ctx.beginPath(); path(land);
    ctx.fillStyle = "#f3ede0"; ctx.fill();
    ctx.beginPath(); path(borders); ctx.strokeStyle = "rgba(20,20,20,0.25)"; ctx.lineWidth = 0.5; ctx.stroke();

    // routes
    CITIES.forEach((city) => {
      const isHi = highlighted === city;
      ctx.beginPath();
      path({ type: "LineString", coordinates: [SEOUL.c, city.c] });
      ctx.strokeStyle = isHi ? "rgba(232,185,58,0.95)" : "rgba(201,151,31,0.55)";
      ctx.lineWidth = isHi ? 2.4 : 1.3;
      ctx.setLineDash([4, 4]); ctx.lineDashOffset = -t * 18; ctx.stroke(); ctx.setLineDash([]);

      // moving parcel
      const p = ((t * 0.18 + city.offset) % 1);
      const pt = city.interp(p);
      if (visible(pt)) {
        const [x, y] = projection(pt);
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#ffd76a"; ctx.shadowColor = "#ffd76a"; ctx.shadowBlur = 12; ctx.fill(); ctx.shadowBlur = 0;
      }
      drawMarker(city, t, isHi ? 5 : 3.5, "#e8b93a");
    });
    drawMarker(SEOUL, t, 6, "#ffffff", true);

    // sphere rim
    ctx.beginPath(); path({ type: "Sphere" }); ctx.strokeStyle = "rgba(232,185,58,0.6)"; ctx.lineWidth = 1.2; ctx.stroke();
  }

  function drawMarker(city, t, r, color, isHome) {
    if (!visible(city.c)) return;
    const [x, y] = projection(city.c);
    const pulse = (t * 0.8 + (city.offset || 0)) % 1;
    ctx.beginPath(); ctx.arc(x, y, r + pulse * 14, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(232,185,58,${0.8 * (1 - pulse)})`; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = "#c9971f"; ctx.stroke();
    if (isHome || city === highlighted) {
      ctx.font = `600 ${isHome ? 13 : 12}px Inter, system-ui, sans-serif`;
      ctx.fillStyle = "#fff"; ctx.textAlign = "left";
      ctx.fillText(isHome ? tr("Сеул · склад") : tr(city.name), x + r + 6, y + 4);
    }
  }

  function focusOn(city, li) {
    highlighted = city;
    target = [-city.c[0] + 0, -city.c[1] + 0];
    // aim halfway between Seoul and the city so the whole route is visible
    const mid = city.interp(0.5);
    target = [-mid[0], -mid[1]];
    routesEl.querySelectorAll("li").forEach((x) => x.classList.toggle("active", x === li));
  }

  function loop(time) {
    if (target && !dragging) {
      const dx = ((target[0] - rotation[0] + 540) % 360) - 180;
      const dy = target[1] - rotation[1];
      rotation[0] += dx * 0.06; rotation[1] += dy * 0.06;
      if (Math.abs(dx) < 0.2 && Math.abs(dy) < 0.2) { target = null; velocity = [0.04, 0]; }
    } else if (!dragging) {
      rotation[0] += velocity[0];
      rotation[1] = Math.max(-60, Math.min(60, rotation[1] + velocity[1]));
      velocity[0] = velocity[0] * 0.96 + 0.12 * 0.04; // ease back to idle spin
      velocity[1] *= 0.92;
    }
    draw(time);
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // Drag to rotate
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true; target = null; last = [e.clientX, e.clientY]; lastMoveT = performance.now();
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (dragging) {
      const k = 0.35 / zoom;
      const dx = (e.clientX - last[0]) * k, dy = (e.clientY - last[1]) * k;
      rotation[0] += dx;
      rotation[1] = Math.max(-60, Math.min(60, rotation[1] - dy));
      velocity = [dx, -dy];
      last = [e.clientX, e.clientY]; lastMoveT = performance.now();
      tip.style.opacity = 0;
      return;
    }
    hover(e);
  });
  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (performance.now() - lastMoveT > 80) velocity = [0, 0];
  };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", () => { tip.style.opacity = 0; });

  // Wheel zoom
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom = Math.max(0.7, Math.min(2.2, zoom * (e.deltaY > 0 ? 0.92 : 1.08)));
  }, { passive: false });

  function hover(e) {
    const r = canvas.getBoundingClientRect();
    const mx = e.clientX - r.left, my = e.clientY - r.top;
    let found = null; hovered = null;
    [SEOUL, ...CITIES].forEach((c) => {
      if (!visible(c.c)) return;
      const [x, y] = projection(c.c);
      if (Math.hypot(x - mx, y - my) < 10) found = c;
    });
    if (found) {
      const [x, y] = projection(found.c);
      hovered = found;
      tip.textContent = found === SEOUL ? tr("Сеул — наш склад") : tr("Сеул") + " → " + tr(found.name);
      tip.style.left = x + "px"; tip.style.top = y + "px"; tip.style.opacity = 1;
      canvas.style.cursor = "pointer";
    } else {
      tip.style.opacity = 0; canvas.style.cursor = "";
    }
  }
  canvas.addEventListener("click", (e) => {
    if (hovered && hovered !== SEOUL) focusOn(hovered, hovered.li);
  });
})();
