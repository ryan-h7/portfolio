export const projects = [
  {
    id: 'poker',
    title: 'Texas Hold\'em Poker',
    description: 'Full-featured browser poker game with AI opponents, hand evaluation, pot-sized betting presets, hand replay, and configurable table settings.',
    tags: ['JavaScript', 'Canvas-free DOM', 'Game AI'],
    link: 'poker-game/',
    status: 'live',
    accent: '#1a5c38',
  },
  {
    id: 'coming-soon',
    title: 'More Coming Soon',
    description: 'New projects are in the works. Check back for updates — or reach out if you want to build something together.',
    tags: ['In Progress'],
    link: null,
    status: 'soon',
    accent: '#2a2a32',
  },
];

function renderProjects(container) {
  container.innerHTML = projects.map((p) => {
    const isLive = p.status === 'live';
    const cardTag = isLive ? 'a' : 'article';
    const href = isLive ? ` href="${p.link}"` : '';
    const arrow = isLive
      ? `<span class="project-arrow" aria-hidden="true">→</span>`
      : `<span class="project-badge">Soon</span>`;

    return `
      <${cardTag} class="project-card${isLive ? '' : ' project-card--soon'}"${href}${isLive ? '' : ''} style="--accent: ${p.accent}">
        <div class="project-card-inner">
          <div class="project-card-top">
            <span class="project-status">${isLive ? 'Live' : 'Upcoming'}</span>
            ${arrow}
          </div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <ul class="project-tags">
            ${p.tags.map((t) => `<li>${t}</li>`).join('')}
          </ul>
        </div>
      </${cardTag}>
    `;
  }).join('');
}

function initNav() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  toggle?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  links?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
}

function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.project-card, .about-grid, .section-contact').forEach((el) => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

const grid = document.getElementById('project-grid');
const year = document.getElementById('year');

if (grid) renderProjects(grid);
if (year) year.textContent = new Date().getFullYear();

initNav();
initScrollReveal();
