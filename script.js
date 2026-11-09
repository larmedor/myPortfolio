const navToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const yearNode = document.getElementById('year');
const emailButton = document.querySelector('[data-copy-email]');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

if (emailButton) {
  emailButton.addEventListener('click', async () => {
    const email = 'olugbasaahmed@gmail.com';

    try {
      await navigator.clipboard.writeText(email);
      const previous = emailButton.textContent;
      emailButton.textContent = 'Email copied';
      setTimeout(() => {
        emailButton.textContent = previous;
      }, 1800);
    } catch (error) {
      emailButton.textContent = 'Copy failed';
      setTimeout(() => {
        emailButton.textContent = 'Copy email';
      }, 1800);
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}
