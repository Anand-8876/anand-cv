import { profile, stats, experience, projects, skills, education } from './data';

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const PROMPT = `<span class="u">anand</span><span class="at">@</span><span class="h">resume</span><span class="p">:~$</span>`;

/** A command block: an auto-typed command line + its output. */
function block(cmd: string, output: string, id: string): string {
  return `
  <section class="block" id="${id}" data-cmd="${esc(cmd)}">
    <div class="cmdline">${PROMPT} <span class="cmd"></span><span class="run-caret">▋</span></div>
    <div class="out">${output}</div>
  </section>`;
}

function heroOutput(): string {
  return `
    <p class="boot">booting résumé&nbsp;&nbsp;<span class="ok">[ ok ]</span>&nbsp;&nbsp;<span class="wave">👋</span> hi, i'm</p>
    <h1 class="bigname">${profile.name}</h1>
    <p class="role"><b>${profile.title}</b></p>
    <p class="role accent">${profile.tagline}</p>
    <p class="blurb">${profile.blurb}</p>
    <div class="stats">
      ${stats.map((s) => `<span class="stat"><b>${s.value}</b> ${s.label}</span>`).join('')}
    </div>
    <p class="hint">type <code>help</code> in the prompt below · <code>resume</code> downloads the PDF · or scroll ↓</p>`;
}

function expOutput(): string {
  return `<div class="timeline">${experience
    .map(
      (e) => `
      <article class="entry">
        <div class="entry-head">
          <span class="dot"></span>
          <b>${e.role}</b> <span class="dim">@ ${e.company}</span>
          <span class="period">${e.period}</span>
        </div>
        <ul>${e.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      </article>`,
    )
    .join('')}</div>`;
}

function projOutput(): string {
  return `<div class="projects">${projects
    .map(
      (p) => `
      <article class="proj">
        <div class="proj-top"><span class="file">${p.name}/</span></div>
        <p class="pblurb">${p.blurb}</p>
        <div class="chips">${p.tech.map((t) => `<span class="chip">${t}</span>`).join('')}</div>
        <div class="plinks">
          <a href="${p.repo}" target="_blank" rel="noopener">git clone ↗</a>
          ${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">./run ↗</a>` : ''}
        </div>
      </article>`,
    )
    .join('')}</div>`;
}

function eduOutput(): string {
  return `<div class="timeline">${education
    .map(
      (e) => `
      <div class="entry">
        <div class="entry-head"><span class="dot"></span><b>${e.degree}</b><span class="period">${e.period}</span></div>
        <p class="company">${e.school}</p>
      </div>`,
    )
    .join('')}</div>`;
}

function skillsOutput(): string {
  return `<div class="skills">${skills
    .map(
      (g) => `<div class="skill-row"><span class="key">"${g.group}"</span>: [ ${g.items
        .map((i) => `<span class="chip">${i}</span>`)
        .join('')} ]</div>`,
    )
    .join('')}</div>`;
}

function contactOutput(): string {
  const L = profile.links;
  return `
    <p class="big">Open to full-stack / SDE roles in Delhi-NCR.</p>
    <div class="links">
      <a href="mailto:${L.email}">✉ ${L.email}</a>
      <a href="tel:${L.phone.replace(/\s/g, '')}">☎ ${L.phone}</a>
      <a href="${L.linkedin}" target="_blank" rel="noopener">in/ linkedin ↗</a>
      <a href="${L.github}" target="_blank" rel="noopener">@ github ↗</a>
      <a href="${L.portfolio}" target="_blank" rel="noopener">⌂ portfolio ↗</a>
    </div>`;
}

export function buildUI(root: HTMLElement) {
  root.innerHTML = `
  <div class="term">
    <div class="titlebar">
      <span class="lights"><i class="r"></i><i class="y"></i><i class="g"></i></span>
      <span class="tt">anand@resume: ~ — zsh</span>
      <a id="dl" class="print-btn" href="/resume.pdf" download="Anand_Resume.pdf" title="Download one-page résumé (PDF)">⤓ resume.pdf</a>
    </div>
    <div class="body">
      ${block('whoami && cat intro.md', heroOutput(), 'about')}
      ${block('./experience --all', expOutput(), 'experience')}
      ${block('cat education.md', eduOutput(), 'education')}
      ${block('ls -la ~/projects', projOutput(), 'projects')}
      ${block('cat skills.json', skillsOutput(), 'skills')}
      ${block('contact --me', contactOutput(), 'contact')}
      <section class="live">
        <div class="liveline">${PROMPT} <span id="input" class="cmd input"></span><span class="run-caret live-caret">▋</span></div>
        <div id="live-out"></div>
      </section>
      <footer class="foot">// one-page résumé, as a terminal · <span>${new Date().getFullYear()}</span> · type <code>help</code> or hit <code>⤓ resume.pdf</code></footer>
    </div>
  </div>`;
}
