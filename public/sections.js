function revealLinkedSection() {
  const target = document.getElementById(location.hash.slice(1));
  const section = target?.closest('.home-section');
  if (!section || section.open) return;

  section.open = true;
  target.scrollIntoView();
}

function resetHomeSections() {
  for (const section of document.querySelectorAll('.home-section[open]')) section.open = false;

  const target = document.getElementById(location.hash.slice(1));
  if (!target?.closest('.home-section')) return;
  if (target.matches('article.entry')) {
    revealLinkedSection();
    return;
  }

  history.replaceState(history.state, '', location.href.split('#')[0]);
  window.scrollTo(0, 0);
}

resetHomeSections();
window.addEventListener('pageshow', (event) => {
  if (event.persisted) resetHomeSections();
});
window.addEventListener('hashchange', revealLinkedSection);

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest?.('a[href^="#"]');
  if (link?.hash && link.hash === location.hash) revealLinkedSection();
});
