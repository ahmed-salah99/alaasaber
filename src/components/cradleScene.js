import * as THREE from 'three';

const N = 5;
const R = 0.5;
const GAP = 1.004;
const L = 3.4;
const PIVOT_Y = 4.5;
const DEPTH = 1.1;
const HALF_W = 3.15;
const MAX_ANGLE = 0.86;
const REAL_L = 0.34; // طول الخيط الحقيقي بالمتر
const G = 9.81;
const STEP = 1 / 1200;
const DAMPING = 0.045;

export const speedFromHeight = (h) => Math.sqrt(2 * G * h);

// إضاءة استوديو بسيطة: سماء فاتحة تتدرج إلى كحلي، ومصباح واحد يعطي لمعة نظيفة على الكرات
function makeEnvironment(renderer) {
  const c = document.createElement('canvas');
  c.width = 4;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.45, '#c9d3f0');
  g.addColorStop(0.62, '#7482bd');
  g.addColorStop(1, '#2c3870');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 256);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const env = new THREE.Scene();
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(30, 32, 32),
    new THREE.MeshBasicMaterial({ map, side: THREE.BackSide }),
  );
  env.add(sky);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const texture = pmrem.fromScene(env, 0.02).texture;
  pmrem.dispose();
  map.dispose();
  sky.geometry.dispose();
  sky.material.dispose();
  return texture;
}

function railCurve(z) {
  const r = 0.45;
  const path = new THREE.CurvePath();
  const p = (x, y) => new THREE.Vector3(x, y, z);
  path.add(new THREE.LineCurve3(p(-HALF_W, 0), p(-HALF_W, PIVOT_Y - r)));
  path.add(new THREE.QuadraticBezierCurve3(p(-HALF_W, PIVOT_Y - r), p(-HALF_W, PIVOT_Y), p(-HALF_W + r, PIVOT_Y)));
  path.add(new THREE.LineCurve3(p(-HALF_W + r, PIVOT_Y), p(HALF_W - r, PIVOT_Y)));
  path.add(new THREE.QuadraticBezierCurve3(p(HALF_W - r, PIVOT_Y), p(HALF_W, PIVOT_Y), p(HALF_W, PIVOT_Y - r)));
  path.add(new THREE.LineCurve3(p(HALF_W, PIVOT_Y - r), p(HALF_W, 0)));
  return path;
}

function shadowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(0,8,20,.75)');
  g.addColorStop(1, 'rgba(0,8,20,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function createCradle(canvas, { onReadout, reducedMotion }) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;

  const scene = new THREE.Scene();
  const environment = makeEnvironment(renderer);
  scene.environment = environment;
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 100);

  const lamp = new THREE.DirectionalLight('#ffffff', 2.4);
  lamp.position.set(-4, 9, 8);
  scene.add(lamp);

  // الطرفان برتقالي والوسط تركواز: يظهر بوضوح أي كرة تحركت
  const paint = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.42, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.75 });
  const orange = paint('#ec9f42');
  const teal = paint('#14bac6');
  const frame = new THREE.MeshStandardMaterial({ color: '#dfe6f7', metalness: 0.9, roughness: 0.2 });
  const thread = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  [DEPTH, -DEPTH].forEach((z) => {
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(railCurve(z), 160, 0.085, 14), frame));
    [-HALF_W, HALF_W].forEach((x) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.1, 24), frame);
      foot.position.set(x, 0.05, z);
      scene.add(foot);
    });
  });

  const ballGeometry = new THREE.SphereGeometry(R, 64, 48);
  const threadLength = Math.hypot(L - R * 1.08, DEPTH);
  const threadGeometry = new THREE.CylinderGeometry(0.016, 0.016, threadLength, 6);
  const capGeometry = new THREE.CylinderGeometry(0.075, 0.1, 0.1, 24);
  const shadowMap = shadowTexture();
  const shadowMaterial = new THREE.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false });
  const shadowGeometry = new THREE.PlaneGeometry(1.7, 1.5);

  const pivotX = Array.from({ length: N }, (_, i) => (i - (N - 1) / 2) * GAP);
  const balls = [];
  const arms = [];
  const shadows = [];
  pivotX.forEach((x, i) => {
    const arm = new THREE.Group();
    arm.position.set(x, PIVOT_Y, 0);
    const ball = new THREE.Mesh(ballGeometry, i === 0 || i === N - 1 ? orange : teal);
    ball.position.y = -L;
    ball.userData.index = i;
    arm.add(ball);
    const cap = new THREE.Mesh(capGeometry, frame);
    cap.position.y = -L + R + 0.02;
    arm.add(cap);
    [DEPTH, -DEPTH].forEach((z) => {
      const t = new THREE.Mesh(threadGeometry, thread);
      const top = new THREE.Vector3(0, 0, z);
      const end = new THREE.Vector3(0, -L + R * 1.08, 0);
      t.position.copy(top).add(end).multiplyScalar(0.5);
      t.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), top.sub(end).normalize());
      arm.add(t);
    });
    scene.add(arm);
    const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.01;
    scene.add(shadow);
    balls.push(ball);
    arms.push(arm);
    shadows.push(shadow);
  });

  const theta = new Float64Array(N);
  const omega = new Float64Array(N);
  let dragging = null;
  let held = false; // الكرات مرفوعة لحظة قبل الإفلات
  let visible = true;
  let raf = 0;
  let last = 0;
  let carry = 0;
  let timer = 0;

  const physicsStep = () => {
    for (let i = 0; i < N; i += 1) {
      omega[i] += (-(G / REAL_L) * Math.sin(theta[i]) - DAMPING * omega[i]) * STEP;
      theta[i] += omega[i] * STEP;
    }
    // كتل متساوية وتصادم مرن: الكرتان تتبادلان السرعة
    for (let pass = 0; pass < N; pass += 1) {
      for (let i = 0; i < N - 1; i += 1) {
        if (theta[i] >= theta[i + 1] && omega[i] > omega[i + 1]) {
          [omega[i], omega[i + 1]] = [omega[i + 1], omega[i]];
        }
      }
    }
    for (let i = 0; i < N - 1; i += 1) {
      if (theta[i] > theta[i + 1]) theta[i] = theta[i + 1] = (theta[i] + theta[i + 1]) / 2;
    }
  };

  const energyHeight = () => {
    // أعلى ارتفاع تصل إليه كرة واحدة، محسوبًا من أكبر طاقة في المجموعة
    let best = 0;
    for (let i = 0; i < N; i += 1) {
      const h = REAL_L * (1 - Math.cos(theta[i])) + (omega[i] * REAL_L) ** 2 / (2 * G);
      if (h > best) best = h;
    }
    return best;
  };

  const render = () => {
    for (let i = 0; i < N; i += 1) {
      arms[i].rotation.z = theta[i];
      shadows[i].position.x = pivotX[i] + L * Math.sin(theta[i]);
      const lift = 1 - 0.5 * (1 - Math.cos(theta[i]));
      shadows[i].scale.setScalar(lift);
    }
    renderer.render(scene, camera);
    onReadout(energyHeight());
  };

  const loop = (now) => {
    raf = 0;
    carry += Math.min((now - last) / 1000, 0.05);
    last = now;
    if (dragging === null && !held) {
      while (carry >= STEP) {
        physicsStep();
        carry -= STEP;
      }
    } else carry = 0;
    if (dragging === null && !held && energyHeight() < 0.00002) {
      theta.fill(0);
      omega.fill(0);
      render();
      return;
    }
    render();
    if (visible) raf = requestAnimationFrame(loop);
  };

  const wake = () => {
    if (raf || !visible) return;
    last = performance.now();
    raf = requestAnimationFrame(loop);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(5.5 / (2 * half), 10.6 / (2 * half * camera.aspect));
    camera.position.set(0, 3.5, distance + 0.6);
    // نثبّت سطح الطاولة قرب أسفل اللوحة مهما كان المقاس
    camera.lookAt(0, half * distance - 0.62, 0);
    camera.updateProjectionMatrix();
    render();
  };

  const raycaster = new THREE.Raycaster();
  const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
  const point = new THREE.Vector3();
  const locate = (event) => {
    const box = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      1 - ((event.clientY - box.top) / box.height) * 2,
    ), camera);
    return raycaster.ray.intersectPlane(plane, point);
  };
  const nearestBall = () => {
    let best = null;
    let min = R * 1.5;
    for (let i = 0; i < N; i += 1) {
      const d = Math.hypot(
        point.x - (pivotX[i] + L * Math.sin(theta[i])),
        point.y - (PIVOT_Y - L * Math.cos(theta[i])),
      );
      if (d < min) { min = d; best = i; }
    }
    return best;
  };
  const pull = () => {
    const angle = Math.atan2(point.x - pivotX[dragging], Math.max(PIVOT_Y - point.y, 0.4));
    const a = THREE.MathUtils.clamp(angle, -MAX_ANGLE, MAX_ANGLE);
    for (let i = 0; i < N; i += 1) {
      const pushed = (a > 0 && i >= dragging) || (a < 0 && i <= dragging);
      theta[i] = pushed ? a : 0;
      omega[i] = 0;
    }
  };

  const down = (event) => {
    if (!locate(event)) return;
    const hit = nearestBall();
    if (hit === null) return;
    clearTimeout(timer);
    held = false;
    dragging = hit;
    canvas.setPointerCapture(event.pointerId);
    pull();
    wake();
  };
  const move = (event) => {
    if (!locate(event)) return;
    if (dragging !== null) pull();
    else canvas.style.cursor = nearestBall() === null ? '' : 'grab';
    if (dragging !== null) canvas.style.cursor = 'grabbing';
  };
  const up = () => {
    if (dragging === null) return;
    dragging = null;
    canvas.style.cursor = '';
    wake();
  };

  canvas.addEventListener('pointerdown', down);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', up);
  canvas.addEventListener('pointercancel', up);

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  viewObserver.observe(canvas);

  const launch = (count, hold = 260) => {
    dragging = null;
    clearTimeout(timer);
    for (let i = 0; i < N; i += 1) {
      theta[i] = i >= N - count ? 0.72 : 0;
      omega[i] = 0;
    }
    held = true;
    wake();
    timer = setTimeout(() => {
      held = false;
      wake();
    }, hold);
  };

  resize();
  if (!reducedMotion) launch(1, 900);

  return {
    launch,
    dispose() {
      clearTimeout(timer);
      cancelAnimationFrame(raf);
      visible = false;
      resizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      scene.traverse((o) => o.geometry?.dispose());
      [orange, teal, frame, thread, shadowMaterial, shadowMap, environment].forEach((o) => o.dispose());
      renderer.dispose();
    },
  };
}
