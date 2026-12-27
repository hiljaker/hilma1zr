// Reveal and draw only when the element is near the viewport.
const animated = document.querySelectorAll<HTMLElement>('[data-reveal], [data-draw]');

if ('IntersectionObserver' in window && animated.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );

  for (const element of animated) observer.observe(element);
} else {
  for (const element of animated) element.classList.add('is-in');
}

// Keep the current section when readers switch language.
const langLinks = document.querySelectorAll<HTMLAnchorElement>('a[data-lang-target]');

function syncLanguageLinks(): void {
  const hash = window.location.hash;
  for (const link of langLinks) {
    const target = link.dataset.langTarget;
    if (target) link.href = `${target}${hash}`;
  }
}

syncLanguageLinks();
window.addEventListener('hashchange', syncLanguageLinks);

// Copy the email address and confirm the result in a live region.
for (const button of document.querySelectorAll<HTMLButtonElement>('[data-copy-email]')) {
  const email = button.dataset.copyEmail;
  const status = button.parentElement?.querySelector<HTMLElement>('[data-copy-status]');
  let resetTimer: number | undefined;

  button.addEventListener('click', async () => {
    if (!email) return;

    try {
      await navigator.clipboard.writeText(email);
      button.textContent = button.dataset.copiedLabel ?? button.textContent;
      button.dataset.state = 'copied';
      if (status) status.textContent = button.dataset.copiedLabel ?? '';
    } catch {
      button.dataset.state = 'error';
      if (status) status.textContent = button.dataset.copyError ?? '';
    }

    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      button.textContent = button.dataset.idleLabel ?? button.textContent;
      delete button.dataset.state;
      if (status) status.textContent = '';
    }, 3000);
  });
}
