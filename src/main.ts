import { buildUI } from './ui';
import { profile, experience, projects, skills, education } from './data';
import './style.css';

const screen = document.getElementById('screen') as HTMLElement;
buildUI(screen);

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ----------------------------------------------------------- code rain */
const canvas = document.getElementById('rain') as HTMLCanvasElement;
const ctx = canvas.getContext('2d')!;
const GLYPHS = '01{}<>[]();=+-*/&|!#$_.?:ABCDEF0123456789$>npm run devgit push'.split('');
let cols: number[] = [];
let fontSize = 16;

function sizeRain() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  fontSize = Math.max(13, Math.round(window.innerWidth / 90));
  const n = Math.floor(canvas.width / fontSize);
  cols = Array.from({ length: n }, () => Math.random() * -50);
}
sizeRain();
window.addEventListener('resize', sizeRain);

function drawRain() {
  ctx.fillStyle = 'rgba(6, 10, 8, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
  for (let i = 0; i < cols.length; i++) {
    const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
    const x = i * fontSize;
    const y = cols[i] * fontSize;
    ctx.fillStyle = Math.random() > 0.975 ? 'rgba(180,255,220,0.9)' : 'rgba(39,255,153,0.28)';
    ctx.fillText(ch, x, y);
    if (y > canvas.height && Math.random() > 0.975) cols[i] = 0;
    cols[i] += 0.5;
  }
  requestAnimationFrame(drawRain);
}
if (reduce) {
  // one static dim pass
  ctx.fillStyle = 'rgba(6,10,8,1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
} else {
  drawRain();
}

/* ------------------------------------------------- typewriter helper */
function typeInto(el: HTMLElement, text: string, speed = 32): Promise<void> {
  return new Promise((resolve) => {
    if (reduce) {
      el.textContent = text;
      resolve();
      return;
    }
    let i = 0;
    const tick = () => {
      el.textContent = text.slice(0, i);
      if (i++ <= text.length) setTimeout(tick, speed + Math.random() * 25);
      else resolve();
    };
    tick();
  });
}

/* ------------------------- type each section's command when it scrolls in */
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const sec = en.target as HTMLElement;
      io.unobserve(sec);
      const cmdEl = sec.querySelector<HTMLElement>('.cmd');
      const caret = sec.querySelector<HTMLElement>('.run-caret');
      const out = sec.querySelector<HTMLElement>('.out');
      const cmd = sec.dataset.cmd || '';
      if (out) out.classList.remove('reveal');
      typeInto(cmdEl!, cmd).then(() => {
        if (caret) caret.style.display = 'none';
        if (out) out.classList.add('reveal');
      });
    });
  },
  // A fixed share of a tall section may never fit on a phone screen, so start
  // as soon as its top edge is a little way into view.
  { threshold: 0, rootMargin: '0px 0px -15% 0px' },
);
document.querySelectorAll('.block').forEach((b) => io.observe(b));

/* ------------------------- reveal all (for printing to PDF) */
function revealAll() {
  document.querySelectorAll<HTMLElement>('.block').forEach((sec) => {
    const cmdEl = sec.querySelector<HTMLElement>('.cmd');
    if (cmdEl && !cmdEl.textContent) cmdEl.textContent = sec.dataset.cmd || '';
    sec.querySelector('.out')?.classList.add('reveal');
    const caret = sec.querySelector<HTMLElement>('.run-caret');
    if (caret) caret.style.display = 'none';
  });
}
window.addEventListener('beforeprint', revealAll);
function downloadResume() {
  const a = document.createElement('a');
  a.href = '/resume.pdf';
  a.download = 'Anand_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ---------------------------------------------- interactive shell */
const input = document.getElementById('input') as HTMLElement;
const liveOut = document.getElementById('live-out') as HTMLElement;
let buf = '';
const history: string[] = [];
let hIdx = 0;

const render = () => (input.textContent = buf);

function print(html: string) {
  const div = document.createElement('div');
  div.className = 'live-block';
  div.innerHTML = html;
  liveOut.appendChild(div);
}

const linkList = (arr: { label: string; href: string }[]) =>
  arr.map((a) => `<a href="${a.href}" target="_blank" rel="noopener">${a.label}</a>`).join('  ·  ');

const COMMANDS: Record<string, () => string> = {
  help: () =>
    `available: <b>help about experience education projects skills contact resume clear banner sudo</b><br>tip: ↑/↓ for history · <code>resume</code> saves a PDF · or just scroll.`,
  about: () => `${profile.name} — ${profile.title}<br>${profile.blurb}`,
  whoami: () => COMMANDS.about(),
  experience: () =>
    experience.map((e) => `• <b>${e.role}</b> @ ${e.company} <span class="dim">(${e.period})</span>`).join('<br>'),
  work: () => COMMANDS.experience(),
  projects: () =>
    projects
      .map((p) => `• <b>${p.name}</b> — ${p.tech.join(', ')}<br>&nbsp;&nbsp;<a href="${p.repo}" target="_blank" rel="noopener">${p.repo}</a>`)
      .join('<br>'),
  ls: () => projects.map((p) => p.name).join('   '),
  skills: () => skills.map((g) => `<b>${g.group}:</b> ${g.items.join(', ')}`).join('<br>'),
  education: () => education.map((e) => `<b>${e.degree}</b> — ${e.school} <span class="dim">(${e.period})</span>`).join('<br>'),
  resume: () => { downloadResume(); return `<span class="dim">downloading Anand_Resume.pdf (one page)…</span>`; },
  download: () => COMMANDS.resume(),
  cv: () => COMMANDS.resume(),
  contact: () =>
    linkList([
      { label: profile.links.email, href: `mailto:${profile.links.email}` },
      { label: 'LinkedIn', href: profile.links.linkedin },
      { label: 'GitHub', href: profile.links.github },
    ]),
  social: () => COMMANDS.contact(),
  banner: () =>
    `<pre class="mini">  _ _  hi, i'm anand\n ( | ) full-stack · devops · appsec</pre>`,
  sudo: () => `<span class="warn">user is not in the sudoers file. This incident will be reported. 😏</span>`,
  clear: () => {
    liveOut.innerHTML = '';
    return '';
  },
};

function runCommand(raw: string) {
  const cmd = raw.trim();
  print(`<div class="echo"><span class="u">anand</span><span class="at">@</span><span class="h">portfolio</span><span class="p">:~$</span> ${cmd.replace(/</g, '&lt;')}</div>`);
  if (!cmd) return;
  const key = cmd.split(/\s+/)[0].toLowerCase();
  const fn = COMMANDS[key];
  if (key === 'clear') {
    COMMANDS.clear();
    return;
  }
  print(fn ? fn() : `<span class="warn">command not found: ${key.replace(/</g, '&lt;')}</span> — try <b>help</b>`);
  liveOut.lastElementChild?.scrollIntoView({ block: 'nearest' });
}

window.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const target = e.target as HTMLElement;
  if (target && (target.tagName === 'A')) return;

  if (e.key === 'Enter') {
    if (buf.trim()) {
      history.push(buf);
      hIdx = history.length;
    }
    runCommand(buf);
    buf = '';
    render();
    document.querySelector('.live')?.scrollIntoView({ block: 'end', behavior: 'smooth' });
    e.preventDefault();
  } else if (e.key === 'Backspace') {
    buf = buf.slice(0, -1);
    render();
    e.preventDefault();
  } else if (e.key === 'ArrowUp') {
    if (history.length) { hIdx = Math.max(0, hIdx - 1); buf = history[hIdx] || ''; render(); }
    e.preventDefault();
  } else if (e.key === 'ArrowDown') {
    if (history.length) { hIdx = Math.min(history.length, hIdx + 1); buf = history[hIdx] || ''; render(); }
    e.preventDefault();
  } else if (e.key.length === 1) {
    buf += e.key;
    render();
  }
});

document.querySelector('.live')?.addEventListener('click', () => {
  document.querySelector('.live')?.scrollIntoView({ block: 'center', behavior: 'smooth' });
});
