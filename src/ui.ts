import { profile, stats, experience, projects, skills } from './data';

const h = (tag: string, cls = '', html = ''): HTMLElement => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (html) el.innerHTML = html;
  return el;
};

function navBar(): HTMLElement {
  const nav = h('nav', 'nav');
  nav.innerHTML = `
    <a class="brand" href="#top">AN<span>.</span></a>
    <div class="nav-links">
      <a href="#work">Work</a>
      <a href="#projects">Projects</a>
      <a href="#skills">Skills</a>
      <a href="#contact">Contact</a>
    </div>`;
  return nav;
}

function hero(): HTMLElement {
  const s = h('header', 'hero');
  s.id = 'top';
  s.innerHTML = `
    <p class="eyebrow">${profile.location}</p>
    <h1 class="name">${profile.name}</h1>
    <h2 class="title"><span class="type" id="typed"></span><span class="caret">▌</span></h2>
    <p class="tagline">${profile.tagline}</p>
    <p class="blurb">${profile.blurb}</p>
    <div class="cta">
      <a class="btn primary" href="#projects">View work</a>
      <a class="btn ghost" href="${profile.links.github}" target="_blank" rel="noopener">GitHub ↗</a>
    </div>
    <div class="stats">
      ${stats.map((x) => `<div class="stat"><span class="num">${x.value}</span><span class="lbl">${x.label}</span></div>`).join('')}
    </div>
    <div class="scroll-hint">scroll<span>↓</span></div>`;
  return s;
}

function sectionTitle(idx: string, text: string): string {
  return `<div class="sec-head"><span class="idx">${idx}</span><h3>${text}</h3></div>`;
}

function work(): HTMLElement {
  const s = h('section', 'section', sectionTitle('01', 'Experience'));
  s.id = 'work';
  const list = h('div', 'timeline');
  experience.forEach((e) => {
    const card = h('article', 'card tilt');
    card.innerHTML = `
      <div class="card-glow"></div>
      <div class="row"><h4>${e.role}</h4><span class="period">${e.period}</span></div>
      <p class="company">${e.company}</p>
      <ul>${e.points.map((p) => `<li>${p}</li>`).join('')}</ul>`;
    list.appendChild(card);
  });
  s.appendChild(list);
  return s;
}

function projectGrid(): HTMLElement {
  const s = h('section', 'section', sectionTitle('02', 'Selected projects'));
  s.id = 'projects';
  const grid = h('div', 'grid');
  projects.forEach((p) => {
    const card = h('article', 'card tilt proj');
    const live = p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live ↗</a>` : '';
    card.innerHTML = `
      <div class="card-glow"></div>
      <h4>${p.name}</h4>
      <p class="pblurb">${p.blurb}</p>
      <div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
      <div class="plinks"><a href="${p.repo}" target="_blank" rel="noopener">Code ↗</a>${live}</div>`;
    grid.appendChild(card);
  });
  s.appendChild(grid);
  return s;
}

function skillWall(): HTMLElement {
  const s = h('section', 'section', sectionTitle('03', 'Skills'));
  s.id = 'skills';
  const wrap = h('div', 'skills');
  skills.forEach((g) => {
    const col = h('div', 'skill-col');
    col.innerHTML = `<h5>${g.group}</h5><div class="chips">${g.items
      .map((i) => `<span class="chip">${i}</span>`)
      .join('')}</div>`;
    wrap.appendChild(col);
  });
  s.appendChild(wrap);
  return s;
}

function contact(): HTMLElement {
  const s = h('section', 'section contact', sectionTitle('04', 'Get in touch'));
  s.id = 'contact';
  const L = profile.links;
  s.innerHTML += `
    <p class="big">Open to full-stack / SDE roles in Delhi-NCR.</p>
    <div class="links">
      <a href="mailto:${L.email}">${L.email}</a>
      <a href="${L.linkedin}" target="_blank" rel="noopener">LinkedIn ↗</a>
      <a href="${L.github}" target="_blank" rel="noopener">GitHub ↗</a>
      <a href="${L.portfolio}" target="_blank" rel="noopener">Portfolio ↗</a>
    </div>
    <footer>Built with Three.js + TypeScript · <span>${new Date().getFullYear()}</span></footer>`;
  return s;
}

export function buildUI(root: HTMLElement) {
  root.append(navBar(), hero(), work(), projectGrid(), skillWall(), contact());
}
