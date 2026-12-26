const tabs = [...document.querySelectorAll('.t')];
const panels = [...document.querySelectorAll('.pn')];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const curtain = document.createElement('div');
curtain.className = 'page-curtain';
curtain.setAttribute('aria-hidden', 'true');
curtain.innerHTML = '<img class="curtain-brand" src="images/logo-syahira-loading.jpeg" alt="Syahira Car Wash & Auto Detailing"><div class="curtain-line"><span></span></div>';
document.body.appendChild(curtain);
curtain.classList.add('curtain-cover');

tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => {
    tabs.forEach((item, itemIndex) => {
      const selected = itemIndex === index;
      item.classList.toggle('on', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach((panel, panelIndex) => {
      const selected = panelIndex === index;
      panel.classList.toggle('on', selected);
      panel.hidden = !selected;
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => document.body.classList.add('page-ready'));
});

window.addEventListener('pageshow', () => {
  document.body.classList.remove('page-leaving');
  document.body.classList.add('page-ready');
});

const revealPage = () => {
  if (reducedMotion.matches) {
    curtain.classList.add('curtain-hidden');
    return;
  }

  curtain.classList.add('curtain-cover');
  window.setTimeout(() => {
    requestAnimationFrame(() => curtain.classList.add('curtain-reveal'));
  }, 360);

  window.setTimeout(() => {
    curtain.classList.add('curtain-hidden');
    curtain.classList.remove('curtain-cover', 'curtain-reveal');
  }, 1450);
};

window.addEventListener('load', revealPage, { once: true });
if (document.readyState === 'complete') revealPage();

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const url = new URL(link.href, window.location.href);
  if (url.origin !== window.location.origin || url.pathname === window.location.pathname || link.target === '_blank') return;

  event.preventDefault();
  document.body.classList.add('page-leaving');
  curtain.classList.remove('curtain-reveal', 'curtain-hidden');
  curtain.classList.add('curtain-cover');
  window.setTimeout(() => {
    window.location.href = url.href;
  }, reducedMotion.matches ? 0 : 680);
});
