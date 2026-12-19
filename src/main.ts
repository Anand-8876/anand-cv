import * as THREE from 'three';
import { buildUI } from './ui';
import { profile } from './data';
import './style.css';

const app = document.getElementById('app') as HTMLElement;
buildUI(app);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------------------------- 3D background */
const canvas = document.getElementById('bg') as HTMLCanvasElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x05060f, 0.055);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 9);

const CYAN = new THREE.Color(0x4cc9f0);
const MAGENTA = new THREE.Color(0xf72585);

/* Central core: a glowing wireframe icosahedron + an orbiting point shell */
const core = new THREE.Group();
scene.add(core);

const icoGeo = new THREE.IcosahedronGeometry(2.1, 1);
const wire = new THREE.LineSegments(
  new THREE.WireframeGeometry(icoGeo),
  new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.55 }),
);
core.add(wire);

const innerGeo = new THREE.IcosahedronGeometry(1.35, 0);
const inner = new THREE.Mesh(
  innerGeo,
  new THREE.MeshBasicMaterial({ color: MAGENTA, wireframe: true, transparent: true, opacity: 0.35 }),
);
core.add(inner);

// Point shell hugging the icosahedron vertices, scaled out a little
const shellGeo = new THREE.IcosahedronGeometry(2.6, 2);
const shell = new THREE.Points(
  shellGeo,
  new THREE.PointsMaterial({ color: 0x9bf6ff, size: 0.035, transparent: true, opacity: 0.8 }),
);
core.add(shell);

/* Starfield */
const STAR_COUNT = 1400;
const starPos = new Float32Array(STAR_COUNT * 3);
for (let i = 0; i < STAR_COUNT; i++) {
  const r = 14 + Math.random() * 26;
  const t = Math.random() * Math.PI * 2;
  const p = Math.acos(2 * Math.random() - 1);
  starPos[i * 3] = r * Math.sin(p) * Math.cos(t);
  starPos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
  starPos[i * 3 + 2] = r * Math.cos(p);
}
const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
const stars = new THREE.Points(
  starGeo,
  new THREE.PointsMaterial({ color: 0xaab4ff, size: 0.06, transparent: true, opacity: 0.7 }),
);
scene.add(stars);

/* ------------------------------------------------------------- interaction */
const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
window.addEventListener('pointermove', (e) => {
  pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
  pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
});

let scrollN = 0;
const onScroll = () => {
  const max = document.body.scrollHeight - window.innerHeight;
  scrollN = max > 0 ? window.scrollY / max : 0;
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ------------------------------------------------------------------- loop */
const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();

  pointer.x += (pointer.tx - pointer.x) * 0.05;
  pointer.y += (pointer.ty - pointer.y) * 0.05;

  if (!reduceMotion) {
    core.rotation.y = t * 0.15 + scrollN * Math.PI * 2;
    core.rotation.x = Math.sin(t * 0.3) * 0.2 + pointer.y * 0.3;
    inner.rotation.y = -t * 0.4;
    inner.rotation.z = t * 0.2;
    shell.rotation.y = -t * 0.08;
    stars.rotation.y = t * 0.01;
    const pulse = 1 + Math.sin(t * 1.5) * 0.03;
    core.scale.setScalar(pulse);
  }

  // Parallax + travel deeper as you scroll
  camera.position.x += (pointer.x * 1.2 - camera.position.x) * 0.05;
  camera.position.y += (-pointer.y * 1.2 - camera.position.y) * 0.05;
  camera.position.z = 9 - scrollN * 3.5;
  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}
animate();

/* --------------------------------------------------------- DOM animations */
// Typing effect
const typed = document.getElementById('typed');
if (typed) {
  const text = profile.title;
  if (reduceMotion) {
    typed.textContent = text;
  } else {
    let i = 0;
    const tick = () => {
      typed.textContent = text.slice(0, i);
      if (i++ <= text.length) setTimeout(tick, 55);
    };
    tick();
  }
}

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  },
  { threshold: 0.15 },
);
document.querySelectorAll('.section, .card').forEach((el) => io.observe(el));

// 3D tilt on cards
document.querySelectorAll<HTMLElement>('.tilt').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg) translateY(-4px)`;
    card.style.setProperty('--mx', `${(px + 0.5) * 100}%`);
    card.style.setProperty('--my', `${(py + 0.5) * 100}%`);
  });
  card.addEventListener('pointerleave', () => {
    card.style.transform = '';
  });
});
